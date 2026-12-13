const K=require('./kin.js');
const a={ax:-455.31,ay:13.52,seConc:true,sex:0,sey:0,e2e:186.48,travel:150,rw:375,fx:803,hcg:1223.94,cr:36,sprocket:21};
const V={james:{stx:-14,sty:209.8,lfx:35.6,lfy:80.2,ll:105.05,csss:180,ang:111.59,tlf:80.84,tlr:93.93},
fedde:{stx:-14,sty:209,lfx:35.6,lfy:80.2,ll:105,csss:180,ang:112,tlf:81,tlr:94},
v9:{stx:-13,sty:209,lfx:36,lfy:80,ll:105,csss:180,ang:111,tlf:80,tlr:94}};
for(const k in V){const r=K.simulate(V[k],a); if(r.err){console.log(k,r.err);continue}
const s=[0,10,20,30,40,50,60,70,80,90,100,110,120,130,140,150].map(i=>r.pts[i]);
console.log(k,'stroke',r.stroke.toFixed(2),'e2e',r.e2e.toFixed(1),'lock',r.lock,r.pts.length);
console.log(' LR',s.map(p=>p.lr.toFixed(3)).join(' '));
console.log(' AS',s.map(p=>p.as.toFixed(1)).join(' '));
console.log(' AR',s.map(p=>p.ar.toFixed(1)).join(' '));
console.log(' CG',s.map(p=>p.growth.toFixed(1)).join(' '));}
