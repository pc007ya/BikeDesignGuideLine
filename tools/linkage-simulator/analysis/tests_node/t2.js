const K=require('./kin.js');
const V={james:{stx:-14,sty:209.8,lfx:35.6,lfy:80.2,ll:105.05,csss:180,ang:111.59,tlf:80.84,tlr:93.93},
fedde:{stx:-14,sty:209,lfx:35.6,lfy:80.2,ll:105,csss:180,ang:112,tlf:81,tlr:94}};
const ref=[3.213,3.105,3.01,2.93,2.86,2.795,2.74,2.69,2.645,2.61,2.578,2.55,2.53,2.51,2.497,2.487];
const ASr=[89.9,85.6,82,79.4,77.5,76.7,76.8,78.2,79.9,82.2,85,88.2,91.8,95.6,99.6,103.8];
for(const e2e of [185,186.5]) for (const ax of [[-442.8,12],[-455.3,13.5]]){
const a={ax:ax[0],ay:ax[1],seConc:true,e2e,travel:150,rw:357,fx:794.2,hcg:1224,cr:36,sprocket:21};
for(const k in V){const r=K.simulate(V[k],a); if(r.err){console.log(k,r.err);continue}
const s=[0,50,100,150].map(i=>r.pts[i]);
console.log(e2e,ax.join(','),k,'stroke',r.stroke.toFixed(1),'LR',s.map(p=>p.lr.toFixed(3)).join(' '),'AS',s.map(p=>p.as.toFixed(1)).join(' '),'AR',s.map(p=>p.ar.toFixed(1)).join(' '));}}
