import numpy as np
from scipy.optimize import least_squares
def circ(p0,r0,p1,r1,ref):
    d=np.linalg.norm(p1-p0); a=(r0*r0-r1*r1+d*d)/(2*d); h2=r0*r0-a*a
    if h2<0: return None
    h=np.sqrt(h2); u=(p1-p0)/d; m=p0+a*u; n=np.array([-u[1],u[0]])
    s1=m+h*n; s2=m-h*n
    return s1 if np.linalg.norm(s1-ref)<np.linalg.norm(s2-ref) else s2
def inter(p1,d1,p2,d2):
    M=np.array([d1,-d2]).T
    try: t=np.linalg.solve(M,p2-p1)
    except: return None
    return p1+t[0]*d1
def rot(v,a): c,s=np.cos(a),np.sin(a); return np.array([c*v[0]-s*v[1],s*v[0]+c*v[1]])
A0=np.array([-447.1,28.0]); RW=380; WB=1257; FX=A0[0]+WB; GY=A0[1]-RW; HCG=1148
rc=12.7/(2*np.sin(np.pi/36)); rg=12.7/(2*np.sin(np.pi/21))
def chain(A):
    D=np.linalg.norm(A); ang=np.arctan2(A[1],A[0]); beta=np.arcsin((rc-rg)/D)
    nr=ang+np.pi/2-beta; nv=np.array([np.cos(nr),np.sin(nr)])
    if nv[1]<0: nr=ang-np.pi/2+beta; nv=np.array([np.cos(nr),np.sin(nr)])
    return nv*rc, A+nv*rg
def sim(p,T=170,n=18):
    P=np.array(p[0:2]); Q=np.array(p[2:4]); R0=np.array(p[4:6]); dang=p[6]; dl=p[7]; E=np.array(p[8:10])
    Lcs=np.linalg.norm(A0-P); Lss=np.linalg.norm(R0-A0); Lr=np.linalg.norm(R0-Q)
    th0=np.arctan2(*(A0-P)[::-1])
    D0=Q+rot((R0-Q)/Lr,dang)*dl
    out=[]; R=R0; dth=np.sign(-(A0-P)[0])*0.002  # rotate so axle goes up
    # find direction
    th=th0; A=A0; pts=[]
    s=1 if (P+Lcs*np.array([np.cos(th0+0.01),np.sin(th0+0.01)]))[1]>A0[1] else -1
    while A[1]-A0[1]<=T+1 and len(pts)<5000:
        A=P+Lcs*np.array([np.cos(th),np.sin(th)])
        Rn=circ(A,Lss,Q,Lr,R)
        if Rn is None: return None
        R=Rn; ang=np.arctan2(*(R-Q)[::-1])-np.arctan2(*(R0-Q)[::-1])
        D=Q+rot(D0-Q,ang)
        pts.append((A[1]-A0[1],A.copy(),R.copy(),D.copy()))
        th+=s*0.002
    wt=np.array([q[0] for q in pts]); sl=np.array([np.linalg.norm(q[3]-E) for q in pts])
    xs=np.linspace(0,T,n)
    sli=np.interp(xs,wt,sl); lr=-np.gradient(xs,sli)
    AS=[];AR=[]
    for x in xs:
        i=min(np.searchsorted(wt,x),len(pts)-1); _,A,R,D=pts[i]
        cp=np.array([A[0],A[1]-RW])
        T1,T2=chain(A); Pq=inter(T1,T2-T1,A,P-A)
        AS.append((cp[1]+(Pq[1]-cp[1])/(Pq[0]-cp[0])*(FX-cp[0])-GY)/HCG*100 if Pq is not None else np.nan)
        IC=inter(P,A-P,Q,R-Q)
        AR.append((cp[1]+(IC[1]-cp[1])/(IC[0]-cp[0])*(FX-cp[0])-GY)/HCG*100 if IC is not None else np.nan)
    return dict(xs=xs,lr=lr,sl0=sl[0],stroke=sli[0]-sli[-1],AS=np.array(AS),AR=np.array(AR))
s_=np.linspace(0,1,18)
LRt=3.2-1.51*s_+0.51*s_**2; ASt=110-62*s_**1.1; ARt=60+0*s_
def res(p):
    r=sim(p)
    if r is None or np.any(~np.isfinite(r['AS'])) or np.any(~np.isfinite(r['AR'])): return np.ones(18*3+2)*50
    return np.concatenate([(r['lr']-LRt)*60,(r['AS']-ASt)*0.5,(r['AR']-ARt)*0.8,[(r['sl0']-205)*2,(r['stroke']-65)*3]])
lb=[-80,30, -60,230, -160,240, -3.2,40, 80,120]
ub=[ 40,160, 40,380, -20,360,  3.2,160, 300,300]
best=None
rng=np.random.default_rng(1)
for k in range(120):
    p0=[rng.uniform(a,b) for a,b in zip(lb,ub)]
    if sim(p0) is None: continue
    try: s=least_squares(res,p0,bounds=(lb,ub),max_nfev=400)
    except Exception as e: continue
    if best is None or s.cost<best.cost: best=s; print(k,round(s.cost,1),np.round(s.x,1))
p=best.x; r=sim(p)
print('P Q R0 dang dl E',np.round(p,2))
print('LR',np.round(r['lr'][::3],3),'tgt',np.round(LRt[::3],3))
print('AS',np.round(r['AS'][::3],1),'tgt',np.round(ASt[::3],1))
print('AR',np.round(r['AR'][::3],1))
print('e2e',r['sl0'],'stroke',r['stroke'])
np.save('orbp.npy',p)
