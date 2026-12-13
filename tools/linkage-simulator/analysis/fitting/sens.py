import numpy as np,sys
sys.path.insert(0,'.')
exec(open('fit2.py').read().split('p0=')[0])
p=np.load('p2.npy')
base=sweep(mk(james,p))
for k in ['st','ll','ang','tlf','tlr']:
    g=dict(james); g[k]=fedde[k]
    r=sweep(mk(g,p)); print(k, np.round(r['lr'][[0,75,150]]-base['lr'][[0,75,150]],4), np.round(r['as'][[0,50,150]]-base['as'][[0,50,150]],2))
