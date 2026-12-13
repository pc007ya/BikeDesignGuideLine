import numpy as np,sys
sys.path.insert(0,'.')
src=open('fit2.py').read().split('p0=')[0]
exec(src)
for swap in [False,True]:
    J=dict(james);Fd=dict(fedde)
    if swap:
        for d in (J,Fd): d['tlf'],d['tlr']=d['tlr'],d['tlf']
    def res(p):
        try: rj=sweep(mk(J,p)); 
        except Exception: return np.ones(48)*30
        return np.concatenate([(rj['lr'][x]-LRj)*100,(rj['as'][x]-ASj),(rj['ar'][x]-ARj)])
    best=None
    for e in [175,186,200]:
      for v in [370,400]:
        try: s=least_squares(res,[8,v,e,1400,1500],x_scale=[10,10,1,50,50])
        except Exception: continue
        if best is None or s.cost<best.cost: best=s
    p=best.x; rj=sweep(mk(J,p)); rf=sweep(mk(Fd,p))
    print(swap,best.cost,np.round(p,1),'dLR',np.round(rf['lr'][[0,75,150]]-rj['lr'][[0,75,150]],3),'dAS',np.round(rf['as'][[0,50,150]]-rj['as'][[0,50,150]],2))
