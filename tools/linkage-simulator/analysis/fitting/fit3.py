import numpy as np,sys
sys.path.insert(0,'.')
src=open('fit2.py').read().split('p0=')[0]
exec(src)
def th_for(g,e2e):
    ST=np.array(g['st']);S=np.array(g['se'])
    def f(th):
        a=th-np.radians(g['ang']);F=ST+g['tlf']*np.array([np.cos(a),np.sin(a)]);return np.linalg.norm(F-S)-e2e
    ths=np.linspace(1.8,3.6,200); v=[f(t) for t in ths]
    for i in range(199):
        if v[i]*v[i+1]<0: return brentq(f,ths[i],ths[i+1])
    raise ValueError
def mk(base,p):
    g=dict(base); g.update(u=p[0],v=p[1],rw=375,fx=p[3],cog=p[4],cr=36,cog_t=21,se=(p[5],p[6]))
    g['th0']=th_for(g,p[2])
    A0=pose(g,g['th0'],np.array(g['lf'])+np.array([-g['ll'],0]))['A']
    g['bbh']=-(A0[1]-g['rw'])
    return g
def res(p):
    try:
        rj=sweep(mk(james,p)); rf=sweep(mk(fedde,p))
        if abs(rj['A'][0][0]+452)>40: raise ValueError
    except Exception as e:
        return np.ones(64)*30
    return np.concatenate([(rj['lr'][x]-LRj)*100,(rf['lr'][x]-LRf)*100,(rj['as'][x]-ASj),(rj['ar'][x]-ARj)])
best=None
for sx,sy in [(36,80),(40,40),(20,60),(60,100),(30,20)]:
  for v in [370,400]:
      e=np.linalg.norm(np.array([38,268])-np.array([sx,sy]))
      try: s=least_squares(res,[8,v,e,1400,1500,sx,sy],x_scale=[10,10,2,50,50,10,10])
      except Exception as ex: print(ex); continue
      print(sx,sy,v,s.cost,np.round(s.x,1))
      if best is None or s.cost<best.cost: best=s
p=best.x; print(p,best.cost)
for nm,b in [('james',james),('fedde',fedde),('v9',v9)]:
    g=mk(b,p); r=sweep(g)
    print(nm,'LR',np.round(r['lr'][x],3)); print(nm,'AS',np.round(r['as'][x],1)); print(nm,'AR',np.round(r['ar'][x],1))
    print(nm,'stroke',r['sl'][0]-r['sl'][-1],'A0',r['A'][0],'bbh',g['bbh'])
np.save('p3.npy',p)
