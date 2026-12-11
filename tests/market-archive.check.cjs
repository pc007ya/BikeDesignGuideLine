const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const scope={window:{}};
vm.createContext(scope);
for(const f of ['data/market-bikes.js','data/market-bikes-archive.js','data/market-bikes-archive-r2.js','data/market-bike-specs-aventon-r3.js','data/market-bikes-gravel.js','data/market-bike-specs-cube-r4.js'])vm.runInContext(fs.readFileSync(f,'utf8'),scope);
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
assert.equal(rows.length,917);
vm.runInContext(fs.readFileSync('js/market-filters.js','utf8'),scope);
const f=scope.window.BIKE_MARKET_FILTERS;
const gravel=rows.filter(x=>x.category==='gravel');
const whitelist=['Amflow','Aventon','BH','Canyon','Cannondale','Cube','Norco','Orbea','Santa Cruz','Scott','Specialized','Trek','Unno','Yeti'];
assert.deepEqual([...new Set(rows.map(r=>r.brand))].sort(),whitelist.sort());
assert.equal(gravel.length,19);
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
assert.equal(rows.filter(x=>x.brand==='Cube'&&x.sku&&x.category!=='gravel').length,5);
assert.ok(rows.filter(b=>f.match(b,{electric:['電輔'],motorNames:['Bosch'],drive:['中置馬達']})).length>0);
assert.ok(gravel.every(b=>!f.match(b,{electric:['電輔']})));
console.log('Verified fourteen approved brands, all Gravel asset files, and seven exact CUBE products');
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
