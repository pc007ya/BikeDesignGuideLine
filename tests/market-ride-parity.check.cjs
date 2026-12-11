const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const a=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL||'http://127.0.0.1:9337/BikeDesignGuideLine/modules/market/';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});try{
 const entries=[['2027-canyon-exceed-cfr','M'],['2027-canyon-exceed-cfr-gravel','M'],['2027-canyon-torque-al-7','XS'],['2027-canyon-torque-al-7','M'],['2025-amflow-pl-carbon-pro','M']];
 for(const cfg of [{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
  const results={};
  for(const [id,sz] of entries){
   const p=await b.newPage({...cfg,reducedMotion:'reduce'});const errors=[];
   p.on('pageerror',e=>errors.push(e.message));await p.route('https://**/*',r=>r.abort());
   await p.goto(url+'?bike='+id);
   await p.locator('#market-detail-size').selectOption(sz);
   const detail=p.locator('#market-detail-ride');
   const chart=el=>el.locator('.feel-track-card').evaluateAll(rows=>rows.map(r=>{
     return [r.querySelector('.feel-track-title').textContent,r.querySelector('svg circle').getAttribute('cx')];
   }));
   const points=await chart(detail);a.equal(points.length,2,id);
   if(id==='2027-canyon-exceed-cfr')a.match(await detail.innerText(),/後行程 0 mm/);
   if(id==='2027-canyon-torque-al-7')a.match(await detail.innerText(),sz==='XS'?/後行程 170 mm/:/後行程 180 mm/);
   const use=x=>cfg.hasTouch?x.tap():x.click();
   await use(p.locator('#market-detail-add'));await use(p.locator('#dock-enter-compare'));
   a.equal(await p.locator('[data-geo-size="'+id+'"]').inputValue(),sz);
   a.deepEqual(await chart(p.locator('#app-content')),points);
   results[id+' '+sz]=points.map(x=>+x[1]);
   a.deepEqual(errors,[]);
   a.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.close();
  }
  a.notEqual(results['2027-canyon-torque-al-7 XS'][1],results['2027-canyon-torque-al-7 M'][1]);
  a.ok(Math.abs(results['2027-canyon-exceed-cfr M'][1]-212.9)<.2);
  console.log(cfg.viewport,'same foreground markers in Detail and Compare',results);
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
