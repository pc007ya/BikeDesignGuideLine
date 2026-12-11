const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL || 'http://127.0.0.1:9326/BikeDesignGuideLine/modules/market/';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});try{
for(const cfg of [{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
 const p=await b.newPage({...cfg,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://**/*',r=>r.abort());await p.goto(url);
 const act=x=>cfg.hasTouch?x.tap():x.click();
 const dlg=p.locator('#market-filter-dialog');
 const fit=async(h,r=null)=>{await act(p.locator('[data-filter-group="fit"]'));await dlg.locator('[name=height]').fill(String(h));await dlg.locator('[name=reachMin]').fill(r===null?'':String(r));await act(dlg.locator('button[type=submit]'));};
 const cards=()=>p.locator('[data-bike-card]').evaluateAll(a=>a.map(x=>x.dataset.bikeCard).sort());
 const s=p.locator('#market-search-input');
 const mx='2024-canyon-spectral-cf-7-mullet',eq='2024-canyon-spectral-cf-7-29er';
 await s.fill('2024 Canyon Spectral CF 7');
 assert.deepEqual(await cards(),[eq,mx]);
 await fit(160);assert.deepEqual(await cards(),[mx]);
 await fit(160,440);assert.deepEqual(await cards(),[]);
 await fit(195);assert.deepEqual(await cards(),[eq,mx]);
 await s.fill('2025 Canyon Neuron 5');await fit(200);assert.deepEqual(await cards(),['2025-canyon-neuron-5']);
 await s.fill('Canyon Sender');await fit(160);assert.equal((await cards()).length,4);
 await fit(200);const ids=await cards();assert.equal(ids.length,4);
 const three=ids.slice(0,3);
 for(const id of three){const card=p.locator('[data-bike-card="'+id+'"]');assert.ok(await card.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth===1200}));await act(card.locator('[data-add-compare]'));}
 await act(p.locator('#browse-go-compare'));
 assert.equal(await p.locator('.cmp-bike-meta').count(),3);
 for(const id of three) assert.equal(await p.locator('[data-geo-size="'+id+'"]').inputValue(),'XL');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]); console.log(cfg.viewport,'fit, image, and 3-bike comparison passed');await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
