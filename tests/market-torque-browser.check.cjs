const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const a=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});try{
for(const cfg of [{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
 const p=await b.newPage({...cfg,reducedMotion:'reduce'});const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route('https://**/*',r=>r.abort());await p.goto(process.env.MARKET_TEST_URL||'http://127.0.0.1:9326/BikeDesignGuideLine/modules/market/');
 const act=x=>cfg.hasTouch?x.tap():x.click(),d=p.locator('#market-filter-dialog');
 const fit=async h=>{await act(p.locator('[data-filter-group=fit]'));await d.locator('[name=height]').fill(String(h));await act(d.locator('button[type=submit]'));};
 const cards=()=>p.locator('[data-bike-card]').evaluateAll(x=>x.map(v=>v.dataset.bikeCard).sort());
 await p.locator('#market-search-input').fill('Canyon Torque AL');
 await fit(160);const base='2027-canyon-torque-al-';a.deepEqual(await cards(),['7','8','9'].map(x=>base+x));
 await fit(200);const ids=await cards();a.deepEqual(ids,['7','8','9','dh'].map(x=>base+x));
 for(const id of ids){const c=p.locator('[data-bike-card="'+id+'"]');a.ok(await c.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth===1200}));if(id!==base+'8')await act(c.locator('[data-add-compare]'));}
 await act(p.locator('#browse-go-compare'));
 a.equal(await p.locator('.cmp-bike-meta').count(),3);
 a.equal(await p.locator('[data-geo-size="'+base+'dh"]').inputValue(),'XL');
 a.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));a.deepEqual(err,[]);
 console.log(cfg.viewport,'Torque filters, verified WebPs, 3-way compare');await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
