const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const scope={window:{}};
vm.createContext(scope);
for(const f of ['data/market-bikes.js','data/market-bikes-archive.js'])vm.runInContext(fs.readFileSync(f,'utf8'),scope);
const rows=scope.window.BIKE_GUIDE_DATA.marketBikes;
const slots=new Set();
for(const r of rows){
 assert.ok(r.id && !slots.has(r.id),r.id);
 slots.add(r.id); assert.ok(r.summarySpecs && r.detailedSpecs && r.geometry);
 assert.ok(['emtb','mtb','urban-ebike','road'].includes(r.category),r.id);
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
