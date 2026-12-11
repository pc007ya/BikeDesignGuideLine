const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL || 'http://127.0.0.1:9326/BikeDesignGuideLine/modules/market/';
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});try {
for(const cfg of [{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
const ctx=await browser.newContext({...cfg,reducedMotion:'reduce'});
const act=async el=>cfg.hasTouch?el.tap():el.click();
async function run(ids,fn){
 const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://**/*',r=>r.abort());
 await p.addInitScript(ids=>sessionStorage.setItem('bdg_market_compare_v1',JSON.stringify(ids)),ids);
 await p.goto(url);
 await act(p.locator('#browse-go-compare'));
 const svg=p.locator('#cmp-geo-svg-wrap svg');
 const bike=id=>svg.locator('[data-geo-bike="'+id+'"]');
 const rad=(id,ax)=>bike(id).locator('[data-geo-wheel="'+ax+'"]').getAttribute('r').then(Number);
 const stats=(id)=>bike(id).evaluate(g=>{
   const [r,f]=[...g.querySelectorAll('[data-geo-wheel]')];
   const raw=(el,attr)=>+el.getAttribute(attr);
   const bb=g.querySelector('[stroke-width="3"]');
   return {rear:raw(r,'r'),front:raw(f,'r'),ry:raw(r,'cy'),fy:raw(f,'cy'),bb:raw(bb,'y2'),rx:raw(r,'cx'),fx:raw(f,'cx')};
 });
 const size=(id,sz)=>p.locator('[data-geo-size="'+id+'"]').selectOption(sz);
 const item=key=>act(p.locator('[data-geo-key="'+key+'"] td').first());
 const align=name=>act(p.locator('[data-geo-align="'+name+'"]'));
 await fn({p,svg,bike,rad,stats,size,item,align});
 assert.deepEqual(errors,[]);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.close();
}
const n='2025-canyon-neuron-5',g='2025-canyon-grand-canyon-al-5',s='2025-specialized-turbo-levo-sl-2-comp-alloy';
await run([n,g],async({p,svg,rad,size,item,align})=>{
 await size(n,'XS');await size(g,'XS');
 assert.equal(await rad(n,'front'),await rad(n,'rear'));
 assert.equal(await rad(g,'front'),await rad(g,'rear'));
 await size(n,'S');assert.equal(await rad(n,'front'),await rad(n,'rear'));
 await size(n,'M');assert.ok(await rad(n,'front')>await rad(g,'front'));
 await item('bbHeight');assert.equal(await svg.locator('[data-geo-highlight="bbHeight"]').count(),0);
 assert.equal(await svg.getAttribute('data-geo-alignment'),'bb');
 await align('ground');await item('standover');assert.equal(await svg.getAttribute('data-geo-alignment'),'ground');
 await align('bb');await item('standover');assert.equal(await svg.getAttribute('data-geo-alignment'),'bb');
});
const ex='2027-canyon-exceed-cfr',exg='2027-canyon-exceed-cfr-gravel';
await run([ex,exg],async({stats,svg,item,align})=>{
 await align('ground');
 const a=await stats(ex),b=await stats(exg);
 assert.equal(a.front,b.front);assert.equal(a.bb,b.bb);
 assert.ok(a.fx-a.rx>b.fx-b.rx);
 await item('bbHeight');assert.equal(await svg.locator('[data-geo-highlight="bbHeight"]').count(),0);
});
await run([s],async({p,stats,size,item,svg,align})=>{
 await size(s,'S1');await align('ground');await item('bbHeight');
 const v=await stats(s);
 const line=svg.locator('[data-geo-highlight="bbHeight"] line').first();
 const y1=+(await line.getAttribute('y1')),y2=+(await line.getAttribute('y2'));
 const calculated=(y1-y2)*354/v.rear;
 assert.ok(Math.abs(calculated-343)<1,`BB height is ${calculated}`);
 assert.match(await p.locator('#cmp-geo-delta-wrap').innerText(),/343 mm/);
 assert.match(await p.locator('[data-geo-key="bbDrop"]').innerText(),/-34 ?mm/);
});
const m='2024-canyon-spectral-cf-7-mullet',w='2024-canyon-spectral-cf-7-29er';
await run([m,w],async({p,stats,item,size,svg,align})=>{
 assert.equal(await p.locator('[data-geo-size="'+w+'"] option[value="XS"]').count(),0);
 assert.equal(await p.locator('[data-geo-size="'+m+'"] option[value="XS"]').count(),1);
 await size(m,'M');await size(w,'M');await align('ground');await item('wheelbase');
 const a=await stats(m),b=await stats(w);
 assert.ok(a.front>a.rear);assert.equal(b.front,b.rear);
 assert.ok(Math.abs((a.fx-a.rx)*372/a.front-1243)<2);
 assert.ok(Math.abs((b.fx-b.rx)*372/b.front-1251)<2);
 assert.equal(await svg.getAttribute('data-geo-alignment'),'ground');
 for (const im of await p.locator('.cmp-bike-img-wrap img').all())await im.evaluate(x=>x.decode());
});
console.log(cfg.viewport,'standalone and mixed wheels, 343 mm exact height, missing height, both alignments, and Spectral variants passed');
await ctx.close();
}}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
