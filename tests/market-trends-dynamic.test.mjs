import test from 'node:test';
import assert from 'node:assert/strict';
import { metrics, modelYears, summarize } from '../js/market-trends.mjs';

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
