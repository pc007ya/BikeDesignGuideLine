const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL||'http://127.0.0.1:9331/BikeDesignGuideLine/modules/market/';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});try{
const ex='2027-canyon-exceed-cfr-gravel',am='2025-amflow-pl-carbon-pro',n='2025-canyon-neuron-5';
for(const cfg of [{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
 for(const test of ['main','unknown','strive']){
  const p=await b.newPage({...cfg,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const ids=test==='strive'?['2027-canyon-strive-on-cfr','2027-canyon-strive-on-cf-9','2027-canyon-strive-on-cf-8']:[ex,am,n];
  await p.route('https://**/*',r=>r.abort());
  if(test==='unknown')await p.route('**/data/market-bike-transmission.js',async r=>{
    const orig=await r.fetch(),body=await orig.text();
    await r.fulfill({response:orig,body:body+'\nfor(const x of window.BIKE_GUIDE_DATA.marketBikes){if(x.id==="'+ex+'"){delete x.summarySpecs.wheelSize; for(const g of Object.values(x.geometry)) delete g.wheels;}if(x.id==="'+n+'"){delete x.gearing; x.detailedSpecs.crank="CUES U6000";}}'});
  });
  await p.addInitScript(x=>sessionStorage.setItem('bdg_market_compare_v1',JSON.stringify(x)),ids);
  await p.goto(url);const c=p.locator('#browse-go-compare');await (cfg.hasTouch?c.tap():c.click());
  const row=id=>p.locator('[data-gear-bike="'+id+'"]');
  if(test==='main'){
   assert.match(await row(ex).innerText(),/約 48 km\/h/);
   assert.match(await row(am).innerText(),/約 43 km\/h/);
   assert.match(await row(n).innerText(),/30T × 11–50T/);
   assert.match(await row(n).innerText(),/約 34 km\/h/);
   await p.locator('[data-geo-size="'+n+'"]').selectOption('XS');
   assert.match(await row(n).innerText(),/約 33 km\/h/);
   await p.locator('[data-geo-size="'+n+'"]').selectOption('M');
   assert.match(await row(n).innerText(),/約 34 km\/h/);
  }else if(test==='unknown'){
   assert.match(await row(ex).innerText(),/後輪周長未核實/);
   assert.doesNotMatch(await row(ex).innerText(),/km\/h/);
   assert.match(await row(n).innerText(),/齒數未核實/);
  }else{
   assert.equal(await p.locator('.cmp-bike-meta').count(),3);
   const t=await p.locator('body').innerText();
   assert.match(t,/100 Nm/);assert.match(t,/85 Nm/);assert.match(t,/750 Wh/);
  }
  assert.deepEqual(errors,[]);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.close();
 }
 console.log(cfg.viewport,'gear wheels, fit size, unknown/ratio-only, and Strive three-way compare passed');
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
