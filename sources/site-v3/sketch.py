import sys, cv2, numpy as np
rng=np.random.default_rng(3)
def sketch(src,out,w=1800,edge_k=1.0,tone_k=1.0):
    im=cv2.imread(src); h=int(im.shape[0]*w/im.shape[1]); im=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA)
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
    sm=g.copy()
    for _ in range(3): sm=cv2.bilateralFilter(sm,9,40,7)
    sm=cv2.medianBlur(sm,5)
    v=np.median(sm); lo=int(max(0,.55*v)); hi=int(min(255,1.25*v))
    e1=cv2.Canny(sm,lo*0.6,hi*0.6).astype(float)/255
    e2=cv2.Canny(cv2.GaussianBlur(sm,(0,0),2.5),lo*0.4,hi*0.4).astype(float)/255
    edges=np.maximum(e1*0.75,e2)
    edges=cv2.GaussianBlur(edges,(0,0),0.8); edges=np.clip(edges*2.2*edge_k,0,1)
    lum=cv2.GaussianBlur(sm,(0,0),3).astype(float)/255
    tooth=cv2.GaussianBlur(rng.random((h,w)),(0,0),0.8)
    n=rng.random((h,w)).astype(np.float32)
    L=31; k=np.zeros((L,L),np.float32)
    for t in range(L): k[int(L/2+(t-L/2)*0.45), t]=1
    k/=k.sum()
    st=cv2.filter2D(n,-1,k); st=(st-st.mean())/st.std()
    stroke=np.clip(0.5+st*0.45,0,1)
    q1,q9=np.percentile(lum,4),np.percentile(lum,88)
    dark=np.clip((q9-lum)/max(q9-q1,1e-3),0,1)
    pen=(dark**1.35)*0.55*stroke*tone_k
    soft=dark*0.12*tone_k
    ink=np.clip(np.maximum.reduce([edges*0.95,pen,soft])*(0.7+0.42*tooth),0,1)
    chalk=np.clip((lum-0.8)/0.18,0,1)*0.6*(0.5+0.5*tooth)*(1-np.clip(ink*3,0,1))
    a=np.maximum(ink,chalk); isink=(ink>=chalk)[...,None]
    col=np.where(isink,np.array([28,36,26.]),np.array([246,241,228.]))
    cv2.imwrite(out,np.dstack([col[...,2],col[...,1],col[...,0],np.clip(a,0,1)*255]).astype(np.uint8))
if __name__=='__main__':
    for n in sys.argv[1:]:
        sketch(f'{n}.jpg',f'sk_{n}.png'); print(n)
