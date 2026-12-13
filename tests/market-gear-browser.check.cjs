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
    await r.fulfill({response:orig,body:body+'\nfor(const x of window.BIKE_GUIDE_DATA.marketBikes){if(x.id==="'+ex+'"){delete x.summarySpecs.wheelSize; for(const g of Object.values(x.geometry)) {delete g.wheels; delete g.rearTire;}}if(x.id==="'+n+'"){delete x.gearing; x.detailedSpecs.crank="CUES U6000";}}'});
  });
  await p.addInitScript(x=>sessionStorage.setItem('bdg_market_compare_v1',JSON.stringify(x)),ids);
  await p.goto(url);const c=p.locator('#browse-go-compare');await (cfg.hasTouch?c.tap():c.click());
  const row=id=>p.locator('[data-gear-bike="'+id+'"]');
  if(test==='main'){
   assert.match(await row(ex).innerText(),/38T × 10–52T/);
   assert.match(await row(ex).innerText(),/約 48 km\/h.*Ø744 mm/s);
   assert.match(await row(am).innerText(),/約 43 km\/h/);
   assert.match(await row(n).innerText(),/30T × 11–50T/);
   assert.match(await row(n).innerText(),/· M\b/);
   assert.match(await row(n).innerText(),/約 34 km\/h.*Ø744 mm/s);
   await p.locator('[data-geo-size="'+n+'"]').selectOption('XS');
   assert.match(await row(n).innerText(),/· XS\b/);
   assert.match(await row(n).innerText(),/約 33 km\/h.*Ø706 mm/s);
   await p.locator('[data-geo-size="'+n+'"]').selectOption('M');
   assert.match(await row(n).innerText(),/· M\b/);
   assert.match(await row(n).innerText(),/約 34 km\/h.*Ø744 mm/s);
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
 const detail=await b.newPage({...cfg,reducedMotion:'reduce'});
 await detail.route('https://**/*',r=>r.abort());
 for(const [id,size,diameter,speed] of [[ex,'M',744,48],[n,'XS',706,33],[n,'M',744,34]]){
  await detail.goto(url+'?bike='+id);
  await detail.locator('#market-detail-size').selectOption(size);
  const value=await detail.locator('[data-gear-bike="'+id+'"]').innerText();
  assert.ok(value.includes('Ø'+diameter+' mm')&&value.includes('約 '+speed+' km/h'),value);
 }
 await detail.close();
 const ids=['2023-cannondale-supersix-evo-4','2027-bh-gravelx-1-5','2026-cube-nuroad-race','2024-canyon-strive-on-cfr','2022-cannondale-topstone-carbon-2-l'];
 const p=await b.newPage({...cfg,reducedMotion:'reduce'}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://**/*',r=>r.abort());
 const row=id=>p.locator('[data-gear-bike="'+id+'"]');
 const cases=[['50/34T × 11–36T',481,'44',672,52],['40T × 11–45T',409,'XS',712,44],['48/31T × 11–36T',507,'XXL',712,53],['36T × 10–51T',510,'S',null,null]];
 for(const [i,id] of ids.entries()){
  await p.goto(url+'?bike='+id);
  await p.locator('#market-bike-back').waitFor();
  if(i===4){
   assert.equal(await p.locator('#market-detail-gear').count(),0);
   const text=await p.locator('body').textContent();
   assert.match(text,/48\/31.*Europe\/UK.*46\/30/);
   assert.match(text,/700x45c.*Europe\/UK.*700x38c/);
   continue;
  }
  const [teeth,ratio,size,diameter,speed]=cases[i];
  const section=p.locator('#market-detail-gear');
  assert.match(await section.innerText(),/所選尺碼.*原廠後胎名目直徑.*90 rpm/);
  for(const next of [null,size]){
   if(next)await p.locator('#market-detail-size').selectOption(next);
   const text=await row(id).innerText();
   assert.ok(text.includes(teeth)&&text.includes(ratio+'%'),text);
   if(next)assert.ok(text.includes('· '+next),text);
   if(!speed)assert.doesNotMatch(text,/km\/h/);
   else assert.ok(text.includes('Ø'+diameter+' mm') && text.includes('約 '+speed+' km/h'),text);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
 }
 await p.addInitScript(ids=>sessionStorage.setItem('bdg_market_compare_v1',JSON.stringify(ids.slice(0,3))),ids);
 await p.goto(url);
 await p.locator('#browse-go-compare').click();
 assert.equal(await p.locator('[data-gear-bike]').count(),3);
 for(const [i,id] of ids.slice(0,3).entries()){
  await p.locator('[data-geo-size="'+id+'"]').selectOption(cases[i][2]);
  const text=await row(id).innerText();
  assert.ok(text.includes(cases[i][1]+'%')&&text.includes('· '+cases[i][2]),text);
 }
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 await p.close();
 console.log(cfg.viewport,'OEM ratios, tyre evidence, ambiguous market, detail and comparison sizes passed');
 console.log(cfg.viewport,'gear wheels, fit size, unknown/ratio-only, and Strive three-way compare passed');
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});

