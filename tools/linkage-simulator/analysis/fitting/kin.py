import numpy as np
from scipy.optimize import least_squares
def circ(p0,r0,p1,r1,ref):
    d=np.linalg.norm(p1-p0); a=(r0*r0-r1*r1+d*d)/(2*d); h=np.sqrt(max(r0*r0-a*a,0))
    m=p0+a*(p1-p0)/d; n=np.array([-(p1-p0)[1],(p1-p0)[0]])/d
    s1=m+h*n; s2=m-h*n
    return s1 if np.linalg.norm(s1-ref)<np.linalg.norm(s2-ref) else s2
def pose(g,th,Lref):
    ST=np.array(g['st']); LF=np.array(g['lf'])
    R=ST+g['tlr']*np.array([np.cos(th),np.sin(th)])
    a=th-np.radians(g['ang']); F=ST+g['tlf']*np.array([np.cos(a),np.sin(a)])
    L=circ(LF,g['ll'],R,g['csss'],Lref)
    e1=(R-L)/np.linalg.norm(R-L); e2=np.array([-e1[1],e1[0]])
    A=L+g['u']*e1+g['v']*e2
    return dict(R=R,F=F,L=L,A=A,ST=ST,LF=LF)
def inter(p1,d1,p2,d2):
    M=np.array([d1,-d2]).T; t=np.linalg.solve(M,p2-p1); return p1+t[0]*d1
def sweep(g,travel=150,n=151):
    # find theta range: wheel travel 0..travel
    th0=g['th0']; Lref=np.array(g['lf'])+np.array([-g['ll'],0])
    p=pose(g,th0,Lref); y0=p['A'][1]
    ths=[th0]; ps=[p]; th=th0; step=-0.0005*np.sign(1)
    # direction: compression rotates top link; pick sign that raises axle
    t1=pose(g,th0+0.001,p['L'])['A'][1]
    s=0.0005 if t1>y0 else -0.0005
    out=[]; cur=p
    while cur['A'][1]-y0<travel+2:
        th+=s; cur=pose(g,th,cur['L']); ps.append(cur)
    WT=np.array([q['A'][1]-y0 for q in ps])
    SL=np.array([np.linalg.norm(q['F']-q['LF']) if g.get('se') is None else np.linalg.norm(q['F']-np.array(g['se'])) for q in ps])
    xs=np.linspace(0,travel,n)
    res=dict(wt=xs)
    sl=np.interp(xs,WT,SL); res['sl']=sl
    res['lr']=-np.gradient(xs,sl)
    keys=['A','L','R','F']
    for k in keys:
        arr=np.array([q[k] for q in ps]); res[k]=np.stack([np.interp(xs,WT,arr[:,0]),np.interp(xs,WT,arr[:,1])],1)
    # anti squat / rise
    Rw=g['rw']; gy=-g['bbh']; fx=g['fx']; hc=g['cog']
    def rad(T): return 12.7/(2*np.sin(np.pi/T))
    rc=rad(g['cr']); rg=rad(g['cog_t'])
    AS=[];AR=[]
    for i in range(n):
        A=res['A'][i]; L=res['L'][i]; R=res['R'][i]
        LF=np.array(g['lf']); ST=np.array(g['st'])
        IC=inter(L,L-LF,R,R-ST)
        cp=np.array([A[0],A[1]-Rw])
        # tangent upper chain: external tangent of circles at BB(0,0) rc and A rg
        C1=np.zeros(2); C2=A; d=C2-C1; D=np.linalg.norm(d); ang=np.arctan2(d[1],d[0])
        beta=np.arcsin((rc-rg)/D)
        # upper tangent normal direction
        nrm=ang+np.pi/2-beta
        nv=np.array([np.cos(nrm),np.sin(nrm)])
        # pick upward normal
        if nv[1]<0:
            nrm=ang-np.pi/2+beta; nv=np.array([np.cos(nrm),np.sin(nrm)])
        T1=C1+rc*nv; T2=C2+rg*nv
        P=inter(T1,T2-T1,A,IC-A)
        hp=cp[1]+(P[1]-cp[1])/(P[0]-cp[0])*(fx-cp[0]) - gy
        AS.append(hp/hc*100)
        ha=cp[1]+(IC[1]-cp[1])/(IC[0]-cp[0])*(fx-cp[0]) - gy
        AR.append(ha/hc*100)
    res['as']=np.array(AS); res['ar']=np.array(AR)
    return res
