const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const scope={window:{}};
vm.createContext(scope);
for(const f of ['data/market-bikes.js','data/market-bikes-archive.js','data/market-bikes-archive-r2.js','data/market-bike-specs-aventon-r3.js','data/market-bikes-gravel.js'])vm.runInContext(fs.readFileSync(f,'utf8'),scope);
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
assert.equal(new Set([...rows].map(r=>r.brand)).size,16);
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
assert.equal(rows.length,906);
vm.runInContext(fs.readFileSync('js/market-filters.js','utf8'),scope);
const f=scope.window.BIKE_MARKET_FILTERS;
const gravel=rows.filter(x=>x.category==='gravel');
assert.equal(gravel.length,8);
for(const b of gravel){
 assert.ok(b.geometry.M?.stack && b.geometry.M?.reach);
 assert.ok(b.fitRangesCm.M?.length===2);
 assert.match(b.sourceUrls[0],/^https:\/\//);
 const raw=fs.readFileSync(b.image);
 assert.equal(raw.toString('ascii',8,12),'WEBP');
 assert.ok(raw.length<65000);
}
assert.equal(gravel.filter(x=>f.match(x,{brand:['Giant'],priceMax:3000})).length,3);
assert.equal(gravel.filter(x=>f.match(x,{audience:['女性'],priceMin:2000})).length,1);
assert.equal(gravel.filter(x=>f.match(x,{height:178,stackMin:586,stackMax:586,reachMin:387,reachMax:387})).length,5);
assert.equal(gravel.filter(x=>f.match(x,{height:178,stackMin:586,stackMax:586,reachMin:391,reachMax:391})).length,0);
assert.ok(rows.filter(b=>f.match(b,{electric:['電輔'],motorNames:['Bosch'],drive:['中置馬達']})).length>0);
assert.ok(gravel.every(b=>!f.match(b,{electric:['電輔']})));
assert.equal(f.histogram(gravel.map(x=>x.priceUsd)).total,8);
assert.ok(!f.match({category:'gravel',brand:'X',geometry:{M:{stack:550,reach:400}}},{height:180}));
console.log('Gravel: official geometry, paired fit, price, Brand, electric and WebP validated');
