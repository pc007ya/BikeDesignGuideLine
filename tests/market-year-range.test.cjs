const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');

test('public market manifest loads the 2020 and 2021 catalogue and supplies all trends', async()=>{
  const w={};
  const scope=vm.createContext({window:w,URLSearchParams});
  const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f.split('?')[0]),'utf8'),scope,{filename:f});
  for(const f of require('../js/market-data-files.js')) run(f);
  run('js/market-filters.js');
  const rows=w.BIKE_GUIDE_DATA.marketBikes;
  assert.equal(rows.length,new Set(rows.map(b=>b.id)).size);
  const {modelYears,metrics,summarize}=await import(pathToFileURL(path.join(root,'js/market-trends.mjs')));
  const early=rows.filter(b=>[2020,2021].includes(+b.year));
  assert.equal(modelYears(rows)[0],2020);
  assert(metrics.length>=20);
  for(const year of [2020,2021]){
    const cohort=early.filter(b=>+b.year===year);
    assert(cohort.length>0);
    for(const metric of metrics){
      const [p]=summarize(cohort,metric,'M',b=>w.BIKE_MARKET_FILTERS.facts(b).transmission,year,year);
      assert.equal(p.year,year);
      assert.equal(p.total,cohort.length);
      assert(p.n<=p.total);
      if(metric[0]==='speeds') assert(p.n>0);
    }
  }
});
