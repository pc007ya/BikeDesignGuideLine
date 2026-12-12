const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const a=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL||'http://127.0.0.1:9332/BikeDesignGuideLine/modules/market/';
(async()=>{
 const {metrics,summarize}=await import('../js/market-trends.mjs');
 const m=id=>metrics.find(k=>k[0]===id);
 const t=[{id:'one',year:2027,geometry:{M:{headTubeAngle:64,chainstay:433,wheels:'29 / 27.5'},XS:{headTubeAngle:63,chainstay:430}}},{id:'two',year:2027,summarySpecs:{wheelSize:'29 / MX Compatible'}},{id:'three',year:2027,geometry:{L:{headTubeAngle:66,chainstay:440}}}];
 a.deepEqual(summarize(t,m('head'),'M',undefined,2027,2027).map(p=>[p.total,p.n,p.median]),[[3,1,64]]);
 a.equal(summarize(t,m('head'),'XS',undefined,2027,2027)[0].median,63);
 const motors=[
  ['emtb','DJI Avinox M1'],['emtb','Avinox M2S'],['urban-ebike','Bosch Hub Line'],
  ['urban-ebike','750W Hub Motor'],['road','Shimano EP801'],['emtb','Bosch or Shimano'],['emtb','TQ HPR60']
 ].map(([category,motor])=>({category,year:2027,summarySpecs:{motor}}));
 a.deepEqual([...summarize(motors,m('motor'),'M',undefined,2027,2027)[0].counts],[['Avinox',2],['Bosch',1],['TQ',1]]);
 const stock={year:2027,summarySpecs:{wheelSize:'29'},geometry:{M:{wheels:'29'},XS:{headTubeAngle:63}}};
 for(const size of ['S1','XS'])a.equal(summarize([stock],m('wheel'),size,undefined,2027,2027)[0].n,0);
 a.equal(summarize([stock],m('wheel'),'M',undefined,2027,2027)[0].n,1);
 a.deepEqual([...summarize(t,m('wheel'),'M',undefined,2027,2027)[0].counts],[['混輪 29 / 27.5',1]]);
 a.deepEqual([...summarize(t,m('rearCenter'),'M',undefined,2027,2027)[0].counts],[['隨尺碼變化',1]]);
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
 for(const cfg of [{...devices['iPhone 13'],viewport:{width:320,height:640}},{...devices['iPhone 13'],viewport:{width:375,height:667}},{viewport:{width:1440,height:900}}]){
  const p=await b.newPage(cfg), errs=[], requests=[];
  const use=e=>cfg.hasTouch?e.tap():e.click();
  p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>requests.push(r.url()));await p.route('https://**/*',r=>r.abort());
  await p.goto(url); const entry=p.getByRole('link',{name:/市場趨勢/}); await entry.waitFor();
  a.equal(requests.filter(u=>u.includes('market-trends.mjs')).length,0);
  await use(entry);
  await p.getByRole('heading',{name:'市售車款趨勢'}).waitFor();
  a.equal(await p.locator('.mt-filters select[name="metric"] option:not([value=overview])').count(),20);
  const catalog=await p.evaluate(()=>window.BIKE_GUIDE_DATA.marketBikes);
  a.equal(await p.locator('.mt-topic > .mt-sample').count(),metrics.length);
  for(const metric of metrics){
   const key=metric[0];
   await p.locator('select[name="metric"]').selectOption(key);
   const scope=key==='motor'?catalog.filter(b=>b.electric===true||b.electric!==false&&['emtb','urban-ebike'].includes(b.category)):catalog;
   const total=await p.locator('.mt-result > .mt-sample').getAttribute('data-total');
   a.equal(Number(total),scope.length,key);
   const rollups=await p.locator('.mt-sample[data-metric]').evaluateAll(parts=>parts.map(d=>{
    const rows=[...d.querySelectorAll('tbody tr')];
    return rows.reduce((v,r)=>v+Number(r.cells[2].textContent),0)===Number(d.dataset.total)&&
     rows.reduce((v,r)=>v+Number(r.cells[1].textContent),0)===Number(d.dataset.n);
   }));
   a.ok(rollups.length&&rollups.every(Boolean),key);
   if(key==='price'){
    const quotes=await p.evaluate(()=>window.BIKE_GUIDE_DATA.marketBikes.filter(b=>window.BIKE_MARKET_FILTERS.usdQuote(b)).length);
    a.equal(await p.locator('.mt-coverage strong').innerText(),quotes+' / '+catalog.length);
   }
  }
  await p.locator('select[name="metric"]').selectOption('frame');
  a.ok(await p.locator('.mt-series').count()>0);
  a.equal(await p.locator('.mt-chart rect:not([data-chart-index])').count(),0);
  await p.locator('select[name="metric"]').selectOption('motor');
  const headings=await p.locator('.mt-panel h4').allTextContents();
  a.deepEqual(headings.slice(0,2),['電輔登山車 E-MTB','都市電輔車 Urban E-Bike']);
  a.ok(await p.locator('.mt-legend li').getByText('Avinox',{exact:true}).count()>0);
  const coverages=await p.locator('.mt-coverage strong').innerText();
  a.match(coverages,/^\d+ \/ \d+$/);console.log('motor coverage:',coverages);
  await use(p.locator('[data-chart-index="5"]').first());
  a.match(await p.locator('.mt-tooltip:not([hidden])').innerText(),/2027/);
  await p.locator('select[name="metric"]').selectOption('wheel');
  await p.locator('select[name="category"]').selectOption('mtb');
  await p.locator('select[name="brand"]').selectOption('Canyon');
  await p.locator('select[name="metric"]').selectOption('wheel');
  await p.locator('select[name="size"]').selectOption('S1');
  a.equal(await p.locator('.mt-coverage strong').innerText(),'0 / '+catalog.filter(b=>b.category==='mtb'&&b.brand==='Canyon').length);
  await p.locator('select[name="size"]').selectOption('XS');
  console.log('Canyon MTB exact XS wheel coverage:',await p.locator('.mt-coverage strong').innerText());
  await p.locator('select[name="metric"]').selectOption('head');
  await p.locator('select[name="size"]').selectOption('M');
  await p.locator('select[name="detail-year"]').selectOption('2027');
  a.match(await p.locator('.mt-breakdown').innerText(),/平均值 .*°/);
  a.match(await p.locator('.mt-result > .mt-note').innerText(),/不是同車系的設計變化/);
  await use(p.locator('.mt-models summary'));
  await p.locator('.mt-models li a').first().waitFor();
  a.match(await p.locator('.mt-models li a').first().getAttribute('href'),/\?bike=2027-canyon-/);
  a.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(process.env.SCREEN_DIR)await p.screenshot({path:process.env.SCREEN_DIR+'/market-trends-'+cfg.viewport.width+'.png',fullPage:false});
  await p.reload();
  await p.getByRole('heading',{name:'市售車款趨勢'}).waitFor();
  a.equal(await p.locator('select[name="metric"]').inputValue(),'head');
  a.equal(await p.locator('select[name="brand"]').inputValue(),'Canyon');
  await p.locator('select[name="category"]').selectOption('urban-ebike');
  await p.locator('select[name="brand"]').selectOption('Yeti');
  await p.getByText('這組篩選沒有可用資料。', {exact:false}).waitFor();
  await use(p.getByRole('link',{name:/車款列表/}));await entry.waitFor();
  a.deepEqual(errs,[]);
  await p.close();
 }
 }finally{await b.close()}
 console.log('20 trend metrics including e-bike motor supplier, M/XS, stock vs compatible wheels, sparse data, touch 320/375, desktop 1440, deep-link filters and return verified.');
})().catch(e=>{console.error(e);process.exitCode=1});
