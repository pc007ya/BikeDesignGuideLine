import numpy as np,sys
sys.path.insert(0,'.')
src=open('fit2.py').read().split('p0=')[0]
exec(src)
for FX in [803,None]:
    def full(p): return [p[0],p[1],p[2],FX if FX else p[4],p[3]]
    def res(p):
        try: rj=sweep(mk(james,full(p)))
        except Exception: return np.ones(48)*30
        return np.concatenate([(rj['lr'][x]-LRj)*100,(rj['as'][x]-ASj),(rj['ar'][x]-ARj)])
    q0=[9,390,186,1200] + ([] if FX else [900])
    s=least_squares(res,q0,x_scale=[10,10,1,50]+([] if FX else [50]))
    p=full(s.x); r=sweep(mk(james,p)); g=mk(james,p)
    print(FX,s.cost,np.round(p,2),'bbh',g['bbh'],'A0',r['A'][0],'th0',g['th0'])
    print(' LR',np.round(r['lr'][x],3));print(' AS',np.round(r['as'][x],1));print(' AR',np.round(r['ar'][x],1))
    print(' L0',r['L'][0],'R0',r['R'][0],'F0',r['F'][0])
