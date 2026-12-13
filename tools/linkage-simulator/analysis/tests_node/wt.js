const WK=require('./wkin.js');
const rot=(v,t)=>[v[0]*Math.cos(t)-v[1]*Math.sin(t),v[0]*Math.sin(t)+v[1]*Math.cos(t)];
const Q=[40,243.3],R0=[-43.7,271];const u=[R0[0]-Q[0],R0[1]-Q[1]],l=Math.hypot(...u);const d=rot([u[0]/l,u[1]/l],-1.13);const D0=[Q[0]+d[0]*69.7,Q[1]+d[1]*69.7];
console.log('orbD',D0.map(v=>v.toFixed(1)));
const base={rw:357,travel:150,wb:1237,rwf:380,hcg:1148,cr:36,cog:21};
const M={
dual:{type:'dual',opts:{shockOn:'upper'},pts:{G1:[35.6,80.2],J1:[-69,70.45],G2:[-14,209.8],J2:[-99.91,247.77],A:[-455.3,13.5],D:[43.59,266.53],E:[35.6,80.2]},a:{...base}},
lsp:{type:'lsp',opts:{concentric:true,brake:'ss'},pts:{P:[-27.5,72.7],A:[-447.1,28],J1:[-447.1,28],J2:[-43.7,271],Q:[40,243.3],D:D0,E:[192.6,185.7]},a:{...base,rw:380,travel:170,wb:1257}},
sp:{type:'sp',opts:{},pts:{P:[40,190],A:[-440,15],D:[-40,260],E:[230,330]},a:{...base,rw:375,travel:140,wb:1230}},
horst:{type:'horst',opts:{brake:'ss'},pts:{P:[-25,85],H:[-410,0],A:[-440,15],J2:[-70,330],Q:[-20,330],D:[10,380],E:[220,220]},a:{...base,rw:375,travel:150,wb:1240}},
};
for(const k in M){const r=WK.solve(M[k]); if(r.err){console.log(k,r.err);continue}
const P=r.pts,n=P.length-1,at=i=>P[Math.min(n,i)];
console.log(k,'T',r.T,'e2e',r.e2e.toFixed(1),'stroke',r.stroke.toFixed(1),'warn',r.warn.join('|'));
console.log(' LR',[0,.25,.5,.75,1].map(f=>at(Math.round(f*n)).lr.toFixed(2)).join(' '),' AS',[0,.25,.5,.75,1].map(f=>at(Math.round(f*n)).as.toFixed(0)).join(' '),' AR',[0,.25,.5,.75,1].map(f=>at(Math.round(f*n)).ar.toFixed(0)).join(' '));}
