const K=require('./kin.js');
const J={stx:-14,sty:209.8,lfx:35.6,lfy:80.2,ll:105.05,csss:180,ang:111.59,tlf:80.84,tlr:93.93};
const ASr=[89.9,85.6,82,79.4,77.5,76.7,76.8,78.2,79.9,82.2,85,88.2,91.8,95.6,99.6,103.8],ARr=[70.3,69.4,68.8,68.3,68.05,67.95,68,68.2,68.5,68.9,69.4,69.9,70.4,70.9,71.4,71.85];
let best=[1e9];
for(const ax of [[-455.3,13.5],[-442.8,12]])for(const e2e of [185,186.5]){best=[1e9];
for(let h=900;h<=1500;h+=4){const a={ax:ax[0],ay:ax[1],seConc:true,e2e,travel:150,rw:357,fx:ax[0]+1237,hcg:h,cr:36,sprocket:21};
const r=K.simulate(J,a);let e=0;for(let i=0;i<16;i++){const p=r.pts[i*10];e+=(p.as-ASr[i])**2+(p.ar-ARr[i])**2}
if(e<best[0])best=[e,h,[0,50,100,150].map(i=>r.pts[i].as.toFixed(1)+'/'+r.pts[i].ar.toFixed(1)).join(' '),r.gy]}
console.log(ax,e2e,best)}
