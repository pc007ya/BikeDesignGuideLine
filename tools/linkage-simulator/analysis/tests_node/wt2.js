const WK=require('./wkin.js');
const r1=v=>v.map(x=>+x.toFixed(1));
const ex={
sp:{type:'sp',opts:{},pts:{P:[48.4,80.4],A:[-440,15],D:[-44.3,294.4],E:[165.1,239.2]},a:{rw:375,travel:140,wb:1230,rwf:380,hcg:1150,cr:36,cog:21}},
horst:{type:'horst',opts:{brake:'ss'},pts:{P:[-18.7,65.6],H:[-426.5,-13.3],A:[-440,15],J2:[-104.2,353.4],Q:[36,246.7],D:[85.8,333.6],E:[217.8,172.2]},a:{rw:375,travel:150,wb:1240,rwf:380,hcg:1150,cr:36,cog:21}}};
for(const k in ex){const r=WK.solve(ex[k]);const P=r.pts,n=P.length-1,at=f=>P[Math.round(f*n)];
console.log(k,r.err||'', 'e2e',r.e2e.toFixed(1),'st',r.stroke.toFixed(1),r.warn,' LR',[0,.25,.5,.75,1].map(f=>at(f).lr.toFixed(2)).join(' '),' AS',[0,.25,.5,.75,1].map(f=>at(f).as.toFixed(0)).join(' '),' AR',[0,.25,.5,.75,1].map(f=>at(f).ar.toFixed(0)).join(' '))}
