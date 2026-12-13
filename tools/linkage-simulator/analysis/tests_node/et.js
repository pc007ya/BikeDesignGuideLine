const WK=require('./wkin.js'),EV=require('./eval.js');
const base={rw:375,travel:140,wb:1230,rwf:380,hcg:1150,cr:36,cog:21};
const sp=y=>({type:'sp',opts:{},pts:{P:[48.4,y],A:[-440,15],D:[-44.3,294.4],E:[165.1,239.2]},a:{...base}});
for(const y of [70.4,80.4,90.4]){const r=WK.solve(sp(y));console.log('P y',y,'AS@40',r.pts[40].as.toFixed(1))}
const ang=(a,b,c)=>{const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]];const t=Math.acos((u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))*180/Math.PI;return Math.min(t,180-t)};
const m={type:'dual',opts:{shockOn:'upper'},pts:{A:[-455.3,13.5],G1:[35.6,80.2],J1:[-69,70.45],G2:[-14,209.8],J2:[-99.91,247.77],D:[43.59,266.53],E:[35.6,80.2]},a:{rw:357,travel:150,wb:1237,rwf:380,hcg:1148,cr:36,cog:21}};
const r=WK.solve(m);const ta=Math.min(...r.pts.map(p=>Math.min(ang(p.J1,p.J2,m.pts.G2),ang(m.pts.G1,p.J1,p.J2))));
const sx=r.pts.findIndex(q=>r.e2e-q.sl>=r.stroke*.3);
const e=EV.evaluate({pts:r.pts,T:r.T,e2e:r.e2e,stroke:r.stroke,e2eN:185,strokeN:55,sagX:sx,type:'dual',use:'etrail',spring:'air',gear:'36/21',ta});
console.log(e.cnt);e.items.forEach(i=>console.log(i.level,i.title,i.value,'|',i.target))
for(const i of [0,50,100,150]){const p=r.pts[i];console.log(i,'J2',ang(p.J1,p.J2,m.pts.G2).toFixed(0),'J1',ang(m.pts.G1,p.J1,p.J2).toFixed(0))}
