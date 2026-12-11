const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const scope={window:{}};
vm.createContext(scope);
for(const f of ['data/market-bikes.js','data/market-bikes-archive.js','data/market-bikes-archive-r2.js','data/market-bike-specs-aventon-r3.js','data/market-bikes-gravel.js','data/market-bike-specs-cube-r4.js','data/market-bike-specs-repair-1211.js','data/market-bikes-canyon-r124.js','data/market-bikes-canyon-lux.js','data/market-bikes-canyon-trail.js','data/market-bikes-canyon-exceed.js','data/market-bikes-canyon-neuron.js','data/market-bikes-canyon-spectral-24.js','data/market-bikes-canyon-sender.js','data/market-bikes-canyon-torque.js','data/market-bikes-canyon-strive.js','data/market-bike-fit-canyon.js','data/market-bike-transmission.js'])vm.runInContext(fs.readFileSync(f,'utf8'),scope);
const rows=scope.window.BIKE_GUIDE_DATA.marketBikes;
const slots=new Set();
for(const r of rows){
 assert.ok(r.id && !slots.has(r.id),r.id);
 slots.add(r.id); assert.ok(r.summarySpecs && r.detailedSpecs && r.geometry);
 assert.ok(['emtb','mtb','urban-ebike','road','gravel'].includes(r.category),r.id);
 if(!r.archiveStatus)continue;
 assert.ok(r.year>=2022&&r.year<=2027);
 assert.ok(r.sourceUrls.length&&r.yearSourceUrl&&r.sourceUrls.every(u=>u.startsWith('https://')));
 assert.ok(r.image===null||/^https:\/\//.test(r.image)||/^assets\/bikes\/archive\//.test(r.image));
 assert.ok(r.specLevel===null || Number.isFinite(r.specLevel));
 if(r.defaultSize)assert.ok(r.geometry[r.defaultSize],r.id);
 if(r.yearKind==='launch')assert.ok(r.yearSourceUrl);
}
assert.deepEqual([...new Set([...rows].map(r=>r.year))].sort(),[2022,2023,2024,2025,2026,2027]);
assert.equal(rows.filter(x=>!x.archiveStatus).length,51);
assert.equal(new Set([...rows].map(r=>r.brand)).size,14);
const canyon=rows.filter(r=>r.brand==='Canyon'&&r.year===2024&&r.model.startsWith('Lux Trail'));
assert.equal(canyon.length,6);
console.log('Validated',rows.length,'catalog rows and original 51 append-only');

const norco = rows.filter(r=>r.brand==='Norco' && r.year===2024);
assert.equal(norco.length,27);
assert.ok(norco.every(x=>Object.keys(x.geometry).length>=4));
const geo = model => norco.find(x=>x.model===model).geometry.S3;
assert.equal(geo('Sight A1').wheelbase,1253);
assert.equal(geo('Sight A1 MX').wheelbase,1247);
assert.equal(geo('Sight C SE').wheels,'29"');
assert.equal(geo('Sight C SE MX').wheels,'29"/27.5"');
assert.ok(!Object.hasOwn(geo('Sight A1 MX'),'bbDrop'));
assert.equal(geo('Sight A1').bbDrop,25);
const fluids = norco.filter(r=>r.model.startsWith('Fluid VLT C2 140'));
assert.equal(fluids.length,3);
assert.equal(new Set(fluids.map(r=>r.detailedSpecs.fork)).size,3);
const adv = rows.find(r=>r.id==='2026-aventon-current-adv');
assert.match(adv.summarySpecs.motor,/Ultro X/);
assert.match(adv.summarySpecs.battery,/800Wh/);
assert.equal(adv.geometry.M.wheelbase,1225.4);
for(const b of rows.filter(r=>r.image?.startsWith('assets/bikes/archive/aventon/'))){
 const raw=fs.readFileSync(b.image);
 assert.equal(raw.toString('ascii',8,12),'WEBP',b.id);
 assert.ok(raw.length<=90000,b.id);
}
assert.equal(rows.length,960);
vm.runInContext(fs.readFileSync('js/market-filters.js','utf8'),scope);
const f=scope.window.BIKE_MARKET_FILTERS;
const gravel=rows.filter(x=>x.category==='gravel');
const whitelist=['Amflow','Aventon','BH','Canyon','Cannondale','Cube','Norco','Orbea','Santa Cruz','Scott','Specialized','Trek','Unno','Yeti'];
assert.deepEqual([...new Set(rows.map(r=>r.brand))].sort(),whitelist.sort());
assert.equal(gravel.length,23);
const cubeGravel=gravel.filter(x=>x.brand==='Cube');
const otherCube=rows.filter(x=>x.brand==='Cube'&&x.sku&&x.category!=='gravel');
for(const b of [...gravel,...otherCube]){
 assert.ok(b.image?.startsWith('assets/bikes/archive/'+b.brand.toLowerCase()+'/'),b.id);
 assert.ok(b.summarySpecs.frame && b.detailedSpecs.tires && Object.keys(b.geometry).length>=4);
 const raw=fs.readFileSync(b.image);
 assert.equal(raw.toString('ascii',0,4),'RIFF',b.id);
 assert.equal(raw.toString('ascii',8,12),'WEBP',b.id);
 assert.ok(raw.length<110000);
}
assert.deepEqual(Array.from(cubeGravel.map(x=>x.sku).sort()),['130200','130400']);
assert.ok(cubeGravel.every(b=>b.stockTireWidthMm===45 && b.maxTireClearanceMm===50));
assert.ok(cubeGravel.every(b=>!f.match(b,{height:178})));
assert.ok(cubeGravel.every(b=>f.match(b,{brand:['Cube'],stackMin:579,stackMax:579,reachMin:393,reachMax:393})));
assert.equal(otherCube.filter(x=>x.year===2026).length,5);
assert.ok(rows.filter(b=>f.match(b,{electric:['電輔'],motorNames:['Bosch'],drive:['中置馬達']})).length>0);
assert.ok(gravel.every(b=>!f.match(b,{electric:['電輔']})));
console.log('Verified fourteen approved brands, all Gravel asset files, and exact CUBE products');
const olderTrek=gravel.filter(b=>b.brand==='Trek'&&b.year<=2024);
assert.deepEqual(Array.from(olderTrek.map(b=>b.sku).sort()),['5268087','5298078','5307804']);
assert.equal(new Set(olderTrek.map(b=>b.summarySpecs.groupset)).size,3);
assert.equal(new Set(olderTrek.map(b=>b.image)).size,3);
for(const b of olderTrek){
 assert.deepEqual(Object.keys(b.geometry),['49','52','54','56','58','61']);
 assert.equal(b.geometry['56'].wheelbase,1048);
 assert.equal(b.geometry['56'].stem,90);
 assert.deepEqual(Array.from(f.matchingSizes(b,{stackMin:592,stackMax:592,reachMin:407,reachMax:407})),['56']);
 assert.equal(b.stockTireWidthMm,40);
 assert.equal(b.maxTireClearanceMm,null);
 assert.equal(b.priceUsd,null);
}
const screenshotCube=['2025-cube-litening-air-c-68x-slt','2025-cube-litening-air-c-68x-slx','2027-cube-litening-air-c-68x-slx'].map(id=>rows.find(r=>r.id===id));
assert.deepEqual(screenshotCube.map(x=>x.sku),['828400','828300','1134600']);
assert.deepEqual(screenshotCube.map(x=>x.geometry['56'].handlebar),[420,420,400]);
assert.ok(screenshotCube.every(x=>x.geometry['54'].wheelbase===984));
assert.notEqual(screenshotCube[1].detailedSpecs.crank,screenshotCube[2].detailedSpecs.crank);
assert.equal(screenshotCube[2].maxTireClearanceMm,34);
assert.equal(screenshotCube[1].geometry['54'].bbDrop,undefined);
const repairIds=['2022-trek-madone-slr-7-axs-gen-6','2022-trek-fuel-ex-7-gen-5','2022-trek-rail-9-8-gx-gen-3','2022-trek-rail-9-8-xt-gen-3','2023-trek-rail-9-8-xt-gen-4','2027-trek-charter-4s','2027-trek-charter-5s-lowstep','2027-trek-domane-al-5-gen-4','2027-trek-domane-sl-4-gen-5','2027-trek-domane-sl-5-gen-5','2027-trek-domane-sl-7-axs-1x-gen-5','2027-trek-domane-slr-7-gen-5','2027-trek-domane-slr-9-axs-1x-gen-5'];
for(const id of repairIds){
 const row=rows.find(b=>b.id===id);
 assert.ok(row && row.brand==='Trek' && row.sku);
 assert.ok(row.summarySpecs.frame && row.summarySpecs.groupset && row.detailedSpecs.tires && Object.keys(row.geometry).length>=3,id);
 assert.equal(fs.readFileSync(row.image).toString('ascii',0,4),'RIFF',id);
 assert.equal(fs.readFileSync(row.image).toString('ascii',8,12),'WEBP',id);
}
const market=fs.readFileSync('js/market-view.js','utf8');
assert.doesNotMatch(market,/market-documented-only|documentedOnly/);

// Final-drive filter is independent of motor position, gear count and hub type.
{
 const chain='鏈條 Chain',belt='皮帶 Belt',match=(r,t)=>f.match(r,{transmission:[t]});
 const sample=(s,d)=>({summarySpecs:s,detailedSpecs:d});
 assert.ok(match(sample({}, {chain:'Shimano CN-M6100'}),chain));
 assert.ok(match(sample({}, {chain:'Gates CDC 125T'}),belt));
 assert.ok(match(sample({}, {belt:'Gates CDX'}),belt));
 assert.ok(match(sample({drivetrain:'Gates Carbon Belt Drive'},{}),belt));
 for(const r of [sample({drivetrain:'1x12',motor:'Mid-drive'},{}),sample({groupset:'Enviolo CVT'},{}),sample({groupset:'Shimano Alfine'},{}),sample({drivetrain:'chain or belt'},{}),sample({}, {chain:'未公布'}),sample({}, {chain:'Shimano CN-M6100',belt:'Gates CDX'})]){
  assert.ok(!match(r,chain)&&!match(r,belt)&&f.match(r,{}));
 }
 assert.ok(match(rows.find(x=>x.id==='2027-trek-charter-5s-lowstep'),belt));
 assert.ok(match(rows.find(x=>x.id==='2026-aventon-soltera-3-adv'),belt));
 assert.ok(match(rows.find(x=>x.id==='2025-amflow-pl-carbon-pro'),chain));
 for(const [id,t] of [
  ['2027-amflow-ue-carbon',chain],['2027-amflow-ue-carbon-pro',belt],
  ['2022-canyon-precede-on-al-7',belt],['2022-canyon-precede-on-al-7-st',belt],
  ['2024-cube-editor-hybrid-slt-400x',belt]
 ]){
  const row=rows.find(x=>x.id===id);
  assert.ok(match(row,t)&&!match(row,t===chain?belt:chain),id);
 }
 assert.equal(f.counts([],{},'transmission').length,2);
 const [c,b]=[chain,belt].map(t=>rows.filter(x=>match(x,t)).length);
 assert.equal(rows.filter(x=>f.match(x,{transmission:[chain,belt]})).length,c+b);
 console.log({chain:c,belt:b,unclassified:rows.length-c-b});
}
const r124=rows.filter(b=>b.brand==='Canyon'&&b.year===2027&&['4443','4444','4445'].includes(b.sku));
assert.equal(r124.length,3);
assert.deepEqual([...r124].map(x=>x.weightKg),[11.33,10.53,10.43]);
for(const x of r124){
 assert.equal(Object.keys(x.geometry).length,7);
 assert.equal(x.geometry.M.wheelbase,1076);
 assert.ok(x.detailedSpecs.chain&&f.match(x,{transmission:['鏈條 Chain']}));
 assert.match(x.yearSourceUrl,new RegExp('2027_FULL.*'+x.sku));
 assert.equal(x.priceUsd,null);
 const data=fs.readFileSync(x.image);
 assert.equal(data.toString('ascii',8,12),'WEBP');
 assert.ok(data.length<70000);
}
const lux=rows.filter(b=>b.brand==='Canyon'&&b.year===2027&&/^44(?:06|07|08|09|10)$/.test(b.sku));
assert.deepEqual([...lux].map(x=>x.weightKg),[11.5,11.06,10.96,9.82,10.49]);
assert.deepEqual([...lux].map(x=>x.geometry.L.stack),[609,607,607,607,607]);
for(const x of lux){
 assert.equal(x.category,'mtb');
 assert.equal(f.match(x,{electric:['非電輔'],transmission:['鏈條 Chain']}),true);
 assert.equal(x.electric,false);
 assert.equal(Object.keys(x.geometry).length,5);
 assert.equal(x.geometry.M.wheelbase,1185);
 assert.equal(x.geometry.M.stack,597);
 assert.equal(x.geometry.M.reach,455);
 assert.ok(x.detailedSpecs.shock&&x.detailedSpecs.fork&&x.detailedSpecs.chain);
 assert.match(x.yearSourceUrl,new RegExp('2027_FULL.*'+x.sku));
 const data=fs.readFileSync(x.image);
 assert.equal(data.toString('ascii',8,12),'WEBP');
 assert.ok(data.length<80000);
}

for (const [ids, year, pattern, category, sizeCount, geometry] of [
  [['4158','4159','4160','4161'], 2025, /^Grand Canyon AL /, 'mtb', 5,[622,450,1181]],
  [['4402','4403','4404','4405'], 2027, /^Lux Trail CF /, 'mtb', 5,[605,450,1200]],
  [['4387','4388','4389'], 2027, /^Spectral:ON CF /, 'emtb', 4,[644,470,1259]]
]) {
  const batch = rows.filter(x => x.brand === 'Canyon' && x.year === year && pattern.test(x.model));
  assert.deepEqual(Array.from(batch.map(x => x.sku).sort()),ids);
  for (const x of batch) {
    assert.equal(x.category,category);
    assert.equal(x.electric,category === 'emtb');
    assert.equal(Object.keys(x.geometry).length,sizeCount);
    assert.deepEqual([x.geometry.M.stack,x.geometry.M.reach,x.geometry.M.wheelbase],geometry);
    assert.ok(x.weightKg > 0 && x.priceDisplay && x.detailedSpecs.fork);
    assert.ok(x.image.endsWith('.webp') && fs.statSync(x.image).size < 160000);
    if (x.sku < '4200') assert.equal(x.geometry.XS.wheels,'27.5"');
    if(x.electric) assert.equal(x.summarySpecs.motor,'Avinox M2S');
    else assert.ok(!x.summarySpecs.motor);
  }
}

const neuron = rows.filter(x=>x.brand==='Canyon'&&x.year===2025&&/^Neuron /.test(x.model));
assert.deepEqual(Array.from(neuron.map(x=>x.sku).sort()),['4003','4004','4005','4006','4007','4009']);
assert.equal(new Set(neuron.map(x=>x.image)).size,6);
for (const x of neuron) {
  assert.equal(x.category,'mtb');
  assert.equal(x.electric,false);
  assert.equal(Object.keys(x.geometry).length,5);
  assert.deepEqual([x.geometry.M.stack,x.geometry.M.reach,x.geometry.M.wheelbase],[626,455,1203]);
  assert.equal(x.geometry.XS.wheels,'27.5"');
  assert.equal(x.geometry.S.wheels,'27.5"');
  assert.equal(x.geometry.M.wheels,'29"');
  assert.ok(x.detailedSpecs.shock && x.detailedSpecs.fork && x.detailedSpecs.brakes);
  assert.ok(fs.statSync(x.image).size<110000);
}
assert.equal(neuron.find(x=>x.sku==='4007').weightKg,null);
const ex = rows.find(x=>x.sku==='4401'&&x.brand==='Canyon');
const exg = rows.find(x=>x.sku==='4583'&&x.brand==='Canyon');
assert.equal(ex.category,'mtb');
assert.equal(exg.category,'gravel');
assert.equal(ex.summarySpecs.frontTravel,'100 mm');
assert.equal(exg.summarySpecs.frontTravel,'60 mm');
assert.equal(ex.geometry.M.wheelbase,1156);
assert.equal(exg.geometry.M.wheelbase,1126);
assert.ok(!exg.geometry.XS && ex.geometry.XS);
assert.ok(ex.image!==exg.image);

const spectral24=rows.filter(x=>x.year===2024&&x.brand==='Canyon'&&x.wheelConfiguration);
assert.equal(spectral24.length,8);
assert.equal(new Set(spectral24.map(x=>x.image)).size,8);
for (const sku of ['3637','3640','3643','3770']){
  const pair=spectral24.filter(x=>x.sku===sku);
  const mx=pair.find(x=>x.wheelConfiguration==='Mullet'), w29=pair.find(x=>x.wheelConfiguration==='29er');
  assert.equal(pair.length,2);
  assert.deepEqual(Object.keys(mx.geometry),['XS','S','M','L','XL']);
  assert.deepEqual(Object.keys(w29.geometry),['S','M','L','XL']);
  assert.deepEqual([mx.geometry.M.chainstay,mx.geometry.M.wheelbase],[429,1243]);
  assert.deepEqual([w29.geometry.M.chainstay,w29.geometry.M.wheelbase],[437,1251]);
  assert.equal(mx.weightKg,null);
  assert.ok(w29.weightKg > 14 && mx.electric===false && w29.electric===false);
}

const findBike = id => rows.find(b=>b.id===id);
const validSizes = (id,facets) => Array.from(f.matchingSizes(findBike(id),facets));
const mullet = '2024-canyon-spectral-cf-7-mullet', equalWheels='2024-canyon-spectral-cf-7-29er';
assert.deepEqual(validSizes(mullet,{height:160}),['XS']);
assert.deepEqual(validSizes(equalWheels,{height:160}),[]);
assert.deepEqual(validSizes(mullet,{height:168}),['XS','S']);
assert.deepEqual(validSizes(mullet,{height:169}),['S']);
assert.deepEqual(validSizes(mullet,{height:195}),['XL']);
assert.deepEqual(validSizes(equalWheels,{height:195}),['XL']);
assert.deepEqual(validSizes(mullet,{height:160,reachMin:440}),[]);
assert.deepEqual(validSizes('2025-canyon-neuron-5',{height:200}),['XL']);
assert.deepEqual(validSizes('2027-canyon-grizl-5',{height:160}),['2XS']);
assert.deepEqual(Array.from(f.matchingSizes({fitRangesCm:{a:[null,null],b:[undefined,170],c:[160,undefined]}},{height:165})),[]);
const sender=rows.filter(b=>b.sku && ['3651','3655','4447','4448'].includes(b.sku));
assert.equal(sender.length,4);
assert.deepEqual(Array.from(sender.map(b=>b.year)),[2025,2025,2027,2027]);
assert.equal(new Set(sender.map(b=>b.detailedSpecs.fork)).size,4);
assert.equal(new Set(sender.map(b=>b.image)).size,4);
for(const b of sender){
 assert.equal(b.category,'mtb');
 assert.equal(b.geometry.M.wheelbase,1273);
 assert.deepEqual(validSizes(b.id,{height:159}),['S']);
 assert.deepEqual(validSizes(b.id,{height:201}),['XL']);
 assert.equal(fs.readFileSync(b.image).toString('ascii',8,12),'WEBP');
}
console.log('Open-ended fit ranges, same-size intersection, and exact Sender configurations passed');

const torque=rows.filter(b=>b.id.startsWith('2027-canyon-torque-al-'));
assert.equal(torque.length,4);
assert.equal(torque.find(b=>b.sku==='4322').summarySpecs.frontTravel,'190 mm');
assert.equal(torque.find(b=>b.sku==='4323').detailedSpecs.shockFit,'250X70');
for(const b of torque){
 assert.equal(b.geometry.M.wheelbase,1254);
 assert.deepEqual(validSizes(b.id,{height:200}),['XL']);
 assert.equal(fs.readFileSync(b.image).toString('ascii',8,12),'WEBP');
 if(b.sku==='4322'){
   assert.ok(!b.geometry.XS);
   assert.deepEqual(validSizes(b.id,{height:160}),[]);
 }else{
   assert.equal(b.geometry.XS.wheels,'27.5"');
   assert.deepEqual(validSizes(b.id,{height:160}),['XS']);
 }
}
console.log('Torque AL four exact trims, model year and size-specific DH/XS wheel and travel distinction passed');

const strive=rows.filter(x=>x.id.startsWith('2027-canyon-strive-on-'));
assert.equal(strive.length,3);
for(const b of strive){
 assert.equal(b.category,'emtb');
 assert.equal(b.electric,true);
 assert.equal(b.geometry.M.wheelbase,1274);
 assert.equal(b.geometry.M.wheels,'29" / 27.5"');
 assert.equal(b.summarySpecs.battery,'Bosch PowerTube 750 Wh');
 assert.match(b.summarySpecs.motor,b.sku==='4293'?/CX-R.*100 Nm/:/CX.*85 Nm/);
 assert.match(b.detailedSpecs.motorTorqueOptional,/120 Nm/);
 assert.equal(fs.readFileSync(b.image).toString('ascii',8,12),'WEBP');
}
