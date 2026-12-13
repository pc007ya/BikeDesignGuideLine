const WK=require('./wkin.js');
const base={rw:375,travel:140,wb:1230,rwf:380,hcg:1150,cr:36,cog:21};
function score(m,tgt){const r=WK.solve(m);if(r.err||r.warn.length)return 1e9;const P=r.pts,n=P.length-1;
let e=0;const lr0=P[0].lr,lre=P[n].lr;e+=(lr0-tgt.lr0)**2*50+(lre-tgt.lre)**2*50;
for(let i=1;i<=n;i++){if(P[i].lr>P[i-1].lr+1e-3)e+=5}
e+=((r.e2e-tgt.e2e)/5)**2+((r.stroke-tgt.st)/2)**2;const s=P[Math.round(n*.3)];e+=((s.as-tgt.as)/5)**2+((s.ar-tgt.ar)/8)**2;return e}
const R=(a,b)=>a+Math.random()*(b-a);
function search(mk,tgt,N){let best=[1e18];for(let i=0;i<N;i++){const m=mk();const s=score(m,tgt);if(s<best[0])best=[s,m]}return best}
// single pivot
let b=search(()=>({type:'sp',opts:{},pts:{P:[R(-30,60),R(80,160)],A:[-440,15],D:[R(-150,40),R(150,330)],E:[R(80,320),R(120,420)]},a:{...base}}),{lr0:2.8,lre:2.25,e2e:210,st:55,as:105,ar:80},150000);
console.log('sp',b[0].toFixed(2),JSON.stringify(b[1].pts));
let h=search(()=>({type:'horst',opts:{brake:'ss'},pts:{P:[R(-40,40),R(60,110)],H:[R(-430,-390),R(-20,5)],A:[-440,15],J2:[R(-120,-20),R(230,360)],Q:[R(-60,60),R(230,360)],D:[R(-40,120),R(230,400)],E:[R(120,320),R(100,300)]},a:{...base,travel:150,wb:1240}}),{lr0:2.85,lre:2.45,e2e:210,st:55,as:105,ar:65},150000);
console.log('horst',h[0].toFixed(2),JSON.stringify(h[1].pts));
