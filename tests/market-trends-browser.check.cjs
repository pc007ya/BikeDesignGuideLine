const {chromium,devices}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const a=require('node:assert/strict');
const url=process.env.MARKET_TEST_URL||'http://127.0.0.1:9332/BikeDesignGuideLine/modules/market/';
(async()=>{
 const {metrics,summarize}=await import('../js/market-trends.mjs');
 const m=id=>metrics.find(k=>k[0]===id);
 const t=[{id:'one',year:2027,geometry:{M:{headTubeAngle:64,chainstay:433,wheels:'29 / 27.5'},XS:{headTubeAngle:63,chainstay:430}}},{id:'two',year:2027,summarySpecs:{wheelSize:'29 / MX Compatible'}},{id:'three',year:2027,geometry:{L:{headTubeAngle:66,chainstay:440}}}];
 a.deepEqual(summarize(t,m('head'),'M',undefined,2027,2027).map(p=>[p.total,p.n,p.median]),[[3,1,64]]);
 a.equal(summarize(t,m('head'),'XS',undefined,2027,2027)[0].median,63);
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
  a.equal(await p.locator('.mt-filters select[name="metric"] option').count(),19);
  a.equal(await p.locator('.mt-coverage strong').innerText().then(t=>t.split(' / ')[1]),'960');
  await p.locator('select[name="category"]').selectOption('mtb');
  await p.locator('select[name="brand"]').selectOption('Canyon');
  await p.locator('select[name="metric"]').selectOption('wheel');
  await p.locator('select[name="size"]').selectOption('S1');
  a.equal(await p.locator('.mt-coverage strong').innerText(),'0 / 42');
  await p.locator('select[name="size"]').selectOption('XS');
  console.log('Canyon MTB exact XS wheel coverage:',await p.locator('.mt-coverage strong').innerText());
  await p.locator('select[name="metric"]').selectOption('head');
  await p.locator('select[name="size"]').selectOption('M');
  await use(p.locator('[data-year="2027"]'));
  a.match(await p.locator('.mt-breakdown').innerText(),/中位數 .*°/);
  a.match(await p.locator('.mt-note').innerText(),/不是同車系的設計變化/);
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
 console.log('19 trend metrics, M/XS, stock vs compatible wheels, sparse data, touch 320/375, desktop 1440, deep-link filters and return verified.');
})().catch(e=>{console.error(e);process.exitCode=1});
