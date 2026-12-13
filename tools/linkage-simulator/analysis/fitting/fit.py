import numpy as np,sys
sys.path.insert(0,'/home/claude/work')
from kin import *
x=np.arange(0,151,10)
LRj=np.array([3.213,3.105,3.01,2.93,2.86,2.795,2.74,2.69,2.645,2.61,2.578,2.55,2.53,2.51,2.497,2.487])
ASj=np.array([89.9,85.6,82,79.4,77.5,76.7,76.8,78.2,79.9,82.2,85,88.2,91.8,95.6,99.6,103.8])
ARj=np.array([70.3,69.4,68.8,68.3,68.05,67.95,68.0,68.2,68.5,68.9,69.4,69.9,70.4,70.9,71.4,71.85])
james=dict(st=(-14,209.8),lf=(35.6,80.2),ll=105.05,csss=180,ang=111.59,tlf=80.84,tlr=93.93)
fedde=dict(st=(-14,209),lf=(35.6,80.2),ll=105,csss=180,ang=112,tlf=81,tlr=94)
v9=dict(st=(-13,209),lf=(36,80),ll=105,csss=180,ang=111,tlf=80,tlr=94)
def mk(base,p):
    g=dict(base); g.update(u=p[0],v=p[1],th0=p[2],rw=375,bbh=p[3],fx=p[4],cog=p[5],cr=36,cog_t=21); return g
def res(p):
    try:
        r=sweep(mk(james,p),n=151)
    except Exception as e:
        return np.ones(48)*10
    i=x
    return np.concatenate([(r['lr'][i]-LRj)*100,(r['as'][i]-ASj),(r['ar'][i]-ARj)])
# initial: L approx (-68,65), R approx (-94,256); axle ~(-452,5)
g0=dict(james); 
# guess theta: R-ST direction
th=np.arctan2(256-209.8,-94+14)
L=np.array([-68,65.]);R=np.array([-94,256.]);e1=(R-L)/np.linalg.norm(R-L);e2=np.array([-e1[1],e1[0]])
A=np.array([-452,5.]);u=(A-L)@e1;v=(A-L)@e2
p0=[u,v,th,340,780,1100]
print('p0',p0)
best=None
for dth in np.linspace(-0.3,0.3,7):
  for ay in [-20,0,20]:
    A=np.array([-452,ay]);u=(A-L)@e1;v=(A-L)@e2
    q=[u,v,th+dth,340,780,1100]
    try:
      s=least_squares(res,q,x_scale=[10,10,0.05,20,50,50])
    except Exception as e: continue
    if best is None or s.cost<best.cost: best=s
print(best.x,best.cost)
p=best.x
for nm,b in [('james',james),('fedde',fedde),('v9',v9)]:
    r=sweep(mk(b,p),n=151)
    print(nm,'LR',np.round(r['lr'][x],3))
    print(nm,'AS',np.round(r['as'][x],1))
    print(nm,'AR',np.round(r['ar'][x],1))
    print(nm,'stroke',r['sl'][0]-r['sl'][-1],'e2e',r['sl'][0],'A0',r['A'][0])
np.save('/home/claude/work/p.npy',p)
