const K=require('./kin.js');
const V={James:{stx:-14,sty:209.8,lfx:35.6,lfy:80.2,ll:105.05,csss:180,ang:111.59,tlf:80.84,tlr:93.93},
Fedde:{stx:-14,sty:209,lfx:35.6,lfy:80.2,ll:105,csss:180,ang:112,tlf:81,tlr:94}};
const REF={James:{lr:[3.213,3.105,3.01,2.93,2.86,2.795,2.74,2.69,2.645,2.61,2.578,2.55,2.53,2.51,2.497,2.487],as:[89.9,85.6,82,79.4,77.5,76.7,76.8,78.2,79.9,82.2,85,88.2,91.8,95.6,99.6,103.8],ar:[70.3,69.4,68.8,68.3,68.05,67.95,68,68.2,68.5,68.9,69.4,69.9,70.4,70.9,71.4,71.85]},
Fedde:{lr:[3.147,3.045,2.955,2.875,2.805,2.745,2.69,2.64,2.6,2.565,2.535,2.51,2.49,2.473,2.46,2.45],as:[90.4,86,82.4,79.8,77.9,77,77,78.4,80.1,82.4,85.2,88.4,91.9,95.7,99.6,103.8],ar:[70.1,69.2,68.6,68.2,67.9,67.8,67.8,68,68.4,68.8,69.3,69.8,70.3,70.8,71.3,71.8]}};
const a={ax:-455.3,ay:13.5,seConc:true,e2e:186.5,travel:150,rw:357,fx:-455.3+1237,hcg:1148,cr:36,sprocket:21};
for(const k in V){const r=K.simulate(V[k],a);for(const c of ['lr','as','ar']){const d=REF[k][c].map((y,i)=>r.pts[i*10][c]-y);
const mx=d.reduce((m,x)=>Math.abs(x)>Math.abs(m)?x:m,0),rms=Math.sqrt(d.reduce((s,x)=>s+x*x,0)/d.length);
console.log(k,c,'max',mx.toFixed(3),'@',d.findIndex(x=>x===mx)*10,'rms',rms.toFixed(3),'| 0/50/100/150 sim',[0,5,10,15].map(i=>r.pts[i*10][c].toFixed(c=='lr'?3:1)).join(' '),'ref',[0,5,10,15].map(i=>REF[k][c][i]).join(' '))}
const mn=r.pts.reduce((m,p)=>p.as<m.as?p:m);console.log(k,'AS min',mn.as.toFixed(1),'@',mn.x)}
