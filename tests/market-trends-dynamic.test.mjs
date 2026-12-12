import test from 'node:test';
import assert from 'node:assert/strict';
import { metrics, modelYears, summarize } from '../js/market-trends.mjs';
globalThis.window={};
await import("../js/market-filters.js");
const filters=window.BIKE_MARKET_FILTERS;


const sample={
  year:2027,category:'emtb',frameMaterial:'Carbon',priceUsd:5000,priceDisplay:'US$5,000',weightKg:19,
  summarySpecs:{frame:'Carbon frame, UDH',brakes:'Hydraulic disc',groupset:'SRAM GX AXS 1×12',drivetrain:'Chain / 1×12',fork:'RockShox Pike',motor:'Bosch Performance Line CX',tires:'29 × 2.4',wheelSize:'29'},
  detailedSpecs:{seatpost:'Dropper post',cassette:'12-speed',drivetrain:'Chain'},
  geometry:{M:{headTubeAngle:66,wheels:'29',chainstay:435,reach:460,stack:630},L:{headTubeAngle:66,wheels:'29',chainstay:440,reach:485,stack:645}}
};
const transmission=b=>b.detailedSpecs?.drivetrain==='Chain'?'鏈條 Chain':null;
test('all trend readers include a newly loaded eligible record',()=>{
  assert.equal(metrics.length,20);
  for(const metric of metrics){
    const [a,b]=[[],[sample]].map(rows=>summarize(rows,metric,'M',transmission).find(y=>y.year===2027));
    assert.equal(b.total,a.total+1,metric[0]);
    assert.equal(b.n,a.n+1,metric[0]);
    if(!metric[4]) assert.equal(b.counts.get(b.facts[0].value),1,metric[0]);
  }
});
test('new model years appear without editing source and unknown rows only affect coverage',()=>{
  const year=2030,m=metrics.find(m=>m[0]==='motor');
  const rows=[{...sample,year},{year,category:'emtb'}];
  assert.equal(modelYears(rows).at(-1),year);
  const record=summarize(rows,m).at(-1);
  assert.equal(record.year,year);
  assert.equal(record.n,1);
  assert.equal(record.total,2);
  assert.equal(record.counts.get('Bosch'),1);
});
function point(id,b,size='M'){
  return summarize([{year:2026,...b}],metrics.find(m=>m[0]===id),size,b=>filters.facts(b).transmission,2026,2026)[0];
}
const read=(id,s={},d={},b={})=>point(id,{summarySpecs:s,detailedSpecs:d,...b}).facts[0]?.value;

test('cassette notation, conflicts, hub gears and unknowns are distinct',()=>{
  for(const tag of ['12spd','12 sp','12-SPD','12S','12 speed','12 速','1×12']){
    assert.equal(read('speeds',{}, {cassette:'SRAM PG1230, '+tag+', 11-50t'}),'12 片');
  }
  for(const tag of ['10-52T','11/34','10/11-speed','12-speed chain','1×10-52T','32T','compatible with 12-speed','12T']){
    assert.equal(read('speeds',{drivetrain:tag}),undefined,tag);
  }
  for(const groupset of ['Singlespeed','單速','Shimano Alfine 11-speed Internal Hub','3 速內變速花鼓']){
    assert.equal(point('speeds',{summarySpecs:{groupset}}).gaps.get('已確認不適用'),1);
  }
  assert.equal(point('speeds',{summarySpecs:{drivetrain:'鏈條'}}).gaps.has('已確認不適用'),false);
  assert.equal(point('speeds',{summarySpecs:{drivetrain:'1x11'},detailedSpecs:{cassette:'12spd'}}).gaps.get('資料不一致'),1);
  assert.equal(read('speeds',{groupset:'Nexus',drivetrain:'1×5'}),undefined);
  assert.equal(read('speeds',{groupset:'Shimano XT 12sp'}),'12 片');
});
test('front counts and stock dimensions do not borrow other components or sizes',()=>{
  assert.equal(read('rings',{}, {crank:'165mm / 170mm'}),undefined);
  assert.equal(read('rings',{}, {chainring:'34T'}),'1×');
  assert.equal(read('rings',{}, {crank:'Shimano GRX 46/30T, 170mm'}),'2×');
  assert.equal(read('rings',{}, {},{gearing:{chainrings:[48,31],cassette:[11,36]}}),'2×');
  assert.equal(read('rings',{drivetrain:'1x12'}, {crank:'50/34T'}),undefined);
  assert.equal(read('tire',{}, {tires:'前：29" x 2.5"；後：27.5" x 2.4"'}),'2.5 吋');
  assert.equal(read('tire',{}, {tires:'Vittoria 50-622 (700x48C)'}),undefined);
  assert.equal(read('tire',{}, {},{stockTireWidthMm:45,maxTireClearanceMm:50}),'45 mm');
  assert.equal(read('wheel',{}, {},{geometry:{M:{wheels:'700x38C'}}}),'700C');
  assert.equal(read('wheel',{wheelSize:'29"'},{},{geometry:{S:{wheels:'27.5"'},M:{}}}),undefined);
  assert.equal(read('reach',{}, {},{geometry:{S:{reach:420}}}),undefined);
});
test('only affirmative component evidence and explicit alternatives',()=>{
  assert.equal(read('groupset',{groupset:'Shimano Nexus'}, {shifters:'Microshift TN71'}),'Shimano');
  assert.equal(read('shifting',{groupset:'SRAM AXS'}, {shifters:'AXS + OneUp Mechanical Dropper Lever'}),'電子');
  assert.equal(read('shifting',{groupset:'Shimano 105'}),undefined);
  assert.equal(read('udh',{frame:'UDH compatible'}),undefined);
  assert.equal(read('dropper',{}, {seatpost:'Aluminum 31.6'}),undefined);
  assert.equal(read('brakes',{brakes:'液壓碟煞'}),'油壓碟煞');
  assert.equal(read('brakes',{brakes:'Hydr. Disc Brake'}),'油壓碟煞');
  assert.equal(read('brakes',{brakes:'Hydraulic'}),undefined);
  assert.equal(read('fork',{fork:'Carbon'}, {},{brand:'Canyon'}),undefined);
  assert.equal(read('fork',{fork:'Canyon FK0153 Disc'}),'Canyon');
  assert.equal(read('motor',{}, {},{electric:true,category:'gravel',motorBrand:'Bosch'}),'Bosch');
});
test('all years and metrics balance and the price sample matches filters record for record',async()=>{
  const {createRequire}=await import('node:module');
  const require=createRequire(import.meta.url);
  for(const file of require('../js/market-data-files.js'))require('../'+file.split('?')[0]);
  const rows=window.BIKE_GUIDE_DATA.marketBikes;
  for(const metric of metrics){
    for(const p of summarize(rows,metric,'M',b=>filters.facts(b).transmission)){
      assert.equal(p.n+[...p.gaps.values()].reduce((a,b)=>a+b,0),p.total);
      if(!metric[4])assert.equal([...p.counts.values()].reduce((a,b)=>a+b,0),p.n);
      if(metric[0]==='price'){
        const expected=rows.filter(b=>b.year===p.year&&filters.usdQuote(b));
        assert.deepEqual(p.facts.map(f=>[f.b.id,f.value,f.status]),expected.map(b=>[b.id,filters.usdAmount(b),filters.usdQuote(b).status]));
      }
    }
  }
  const bronson=rows.find(b=>b.id==='2022-santa-cruz-bronson-r');
  assert.equal(point('speeds',{...bronson,year:2026}).facts[0].value,'12 片');
});
