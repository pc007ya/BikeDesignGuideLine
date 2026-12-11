const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const a=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL||'http://127.0.0.1:9335/BikeDesignGuideLine/modules/market/';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
try{
for(const cf of [{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
 const p=await b.newPage({...cf,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://**/*',r=>r.abort());
 const use=x=>cf.hasTouch?x.tap():x.click();const open=id=>p.goto(url+'?bike='+id);
 await open('2024-canyon-spectral-cf-7-mullet');
 a.equal(await p.locator('[data-detail-ride-size]').getAttribute('data-detail-ride-size'),'M');
 a.match(await p.locator('#market-detail-ride').innerText(),/Stack \/ Reach 1\.33/);
 await use(p.locator('[data-bike-jump="geometry"]'));
 await use(p.locator('[data-detail-geo-size="XS"]'));
 a.match(await p.locator('#market-detail-ride').innerText(),/Stack \/ Reach 1\.44/);
 a.match(await p.locator('#market-detail-ride').innerText(),/1184 mm/);
 a.match(await p.locator('#market-detail-ride').innerText(),/不是實騎舒適度分數/);
 a.match(await p.locator('#bike-detail-heatmap').innerText(),/本車尚未評級/);
 a.equal(await p.locator('[data-detail-spec-point]').count(),0);
 const related=p.locator('[data-detail-related]').first();const relatedId=await related.getAttribute('data-detail-related');await use(related);
 a.equal(await p.locator('[data-market-detail]').getAttribute('data-market-detail'),relatedId);
 a.equal(await p.locator('#market-detail-add').getAttribute('aria-pressed'),'false');
 await p.goBack();a.equal(await p.locator('[data-market-detail]').getAttribute('data-market-detail'),'2024-canyon-spectral-cf-7-mullet');
 await open('2025-amflow-pl-carbon-pro');
 const chart=p.locator('[data-detail-heatmap="USD"]');
 a.ok(Number(await chart.getAttribute('data-detail-market-count'))>4);
 a.equal(await chart.locator('[data-detail-spec-point]').count(),1);
 a.match(await chart.locator('.bdg-detail-plot-key').innerText(),/USD 10,199/);
 const heatBox=await chart.locator('.heatmap-stage svg').getAttribute('viewBox');
 const heatGradient=await chart.locator('#spec-heat-grad stop').evaluateAll(els=>els.map(e=>[e.getAttribute('offset'),e.getAttribute('stop-color')]));
 const position=await p.locator('#market-detail-ride .feel-track-card svg').first().getAttribute('viewBox');
 const mainColor=await chart.locator('[data-detail-spec-point] circle').last().getAttribute('fill');
 await use(p.locator('#market-detail-add'));
 await use(p.locator('#dock-enter-compare'));
 a.equal(await p.locator('.heatmap-stage svg').getAttribute('viewBox'),heatBox);
 a.deepEqual(await p.locator('#spec-heat-grad stop').evaluateAll(els=>els.map(e=>[e.getAttribute('offset'),e.getAttribute('stop-color')])),heatGradient);
 a.equal(await p.locator('.feel-track-card svg').first().getAttribute('viewBox'),position);
 a.equal(await p.locator('.hm-dot-fg circle').last().getAttribute('fill'),mainColor);

 await open('2025-canyon-endurace-allroad');
 a.match(await p.locator('#market-detail-ride').innerText(),/不推估騎姿/);
 a.equal(await p.locator('#market-detail-ride svg').count(),0);
 a.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 a.deepEqual(errors,[]);console.log(cf.viewport,'size-linked ride, single-currency heatmap, unrated no pin, related navigation passed');await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
