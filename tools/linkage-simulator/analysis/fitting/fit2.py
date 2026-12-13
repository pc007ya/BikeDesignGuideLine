import numpy as np,sys
sys.path.insert(0,'/home/claude/work')
import kin
from kin import *
from scipy.optimize import brentq
x=np.arange(0,151,10)
LRj=np.array([3.213,3.105,3.01,2.93,2.86,2.795,2.74,2.69,2.645,2.61,2.578,2.55,2.53,2.51,2.497,2.487])
LRf=np.array([3.147,3.045,2.955,2.875,2.805,2.745,2.69,2.64,2.6,2.565,2.535,2.51,2.49,2.473,2.46,2.45])
ASj=np.array([89.9,85.6,82,79.4,77.5,76.7,76.8,78.2,79.9,82.2,85,88.2,91.8,95.6,99.6,103.8])
ARj=np.array([70.3,69.4,68.8,68.3,68.05,67.95,68.0,68.2,68.5,68.9,69.4,69.9,70.4,70.9,71.4,71.85])
james=dict(st=(-14,209.8),lf=(35.6,80.2),ll=105.05,csss=180,ang=111.59,tlf=80.84,tlr=93.93)
fedde=dict(st=(-14,209),lf=(35.6,80.2),ll=105,csss=180,ang=112,tlf=81,tlr=94)
v9=dict(st=(-13,209),lf=(36,80),ll=105,csss=180,ang=111,tlf=80,tlr=94)
def th_for(g,e2e):
    ST=np.array(g['st']);LF=np.array(g['lf'])
    def f(th):
        a=th-np.radians(g['ang']);F=ST+g['tlf']*np.array([np.cos(a),np.sin(a)]);return np.linalg.norm(F-LF)-e2e
    # F above LF: search near
    return brentq(f,2.2,3.3)
def mk(base,p):
    g=dict(base); g.update(u=p[0],v=p[1],rw=375,fx=p[3],cog=p[4],cr=36,cog_t=21)
    g['th0']=th_for(g,p[2])
    A0=pose(g,g['th0'],np.array(g['lf'])+np.array([-g['ll'],0]))['A']
    g['bbh']=-(A0[1]-g['rw'])
    return g
def res(p,wf=1):
    try:
        rj=sweep(mk(james,p)); rf=sweep(mk(fedde,p))
    except Exception as e:
        return np.ones(64)*10
    return np.concatenate([(rj['lr'][x]-LRj)*100,(rf['lr'][x]-LRf)*100,(rj['as'][x]-ASj),(rj['ar'][x]-ARj)])
p0=[6,390,186.5,1300,1200]
best=None
for e in [184,186,188]:
  for v in [370,390,410]:
    for u in [-20,6,30]:
      try: s=least_squares(res,[u,v,e,1300,1200],x_scale=[10,10,1,50,50])
      except Exception as ex: continue
      if best is None or s.cost<best.cost: best=s
p=best.x; print(p,best.cost)
for nm,b in [('james',james),('fedde',fedde),('v9',v9)]:
    g=mk(b,p); r=sweep(g)
    print(nm,'LR',np.round(r['lr'][x],3)); print(nm,'AS',np.round(r['as'][x],1)); print(nm,'AR',np.round(r['ar'][x],1))
    print(nm,'stroke',r['sl'][0]-r['sl'][-1],'A0',r['A'][0],'bbh',g['bbh'],'th0',g['th0'])
np.save('p2.npy',p)
