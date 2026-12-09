import numpy as np, cv2, json
from PIL import Image
S='src/'; O='site/img/'
# photos + sketches
names=['glentanner','roys','hooker','tongariro','mueller','clouds','milford','wharariki','road','van']
KR=(205,174,130)
for n in names:
    im=Image.open(S+n+'.jpg').convert('RGB'); w=1800 if im.width>=im.height else 1200
    im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); im.save(O+f'nz/{n}.webp',quality=78,method=4)
    sk=Image.open(S+f'sk_{n}.png').resize(im.size,Image.LANCZOS); bg=Image.new('RGBA',im.size,KR+(255,)); bg.alpha_composite(sk); bg.convert('RGB').save(O+f'nz/{n}-croquis.webp',quality=72,method=4)
    print(n,im.size)
# periodic kraft tile
T=768; rng=np.random.default_rng(5)
def pnoise(scale,seed):
    r=np.random.default_rng(seed); f=np.fft.fftfreq(T)
    fx,fy=np.meshgrid(f,f); k=np.sqrt(fx**2+fy**2)+1e-6
    amp=np.exp(-(k*T/scale)**2); ph=r.uniform(0,2*np.pi,(T,T))
    n=np.real(np.fft.ifft2(amp*np.exp(1j*ph))); return (n-n.mean())/n.std()
m=pnoise(6,1)*0.5+pnoise(30,2)*0.35+pnoise(160,3)*0.15
fib=np.zeros((T,T))
for _ in range(2600):
    y,x=rng.integers(0,T,2); L=rng.integers(8,40); a=rng.normal(0.15,0.5)
    xs=(x+np.cos(a)*np.arange(L)).astype(int)%T; ys=(y+np.sin(a)*np.arange(L)).astype(int)%T
    fib[ys,xs]+=rng.choice([-1,1])*rng.uniform(.3,1)
fib=cv2.GaussianBlur(fib,(0,0),0.6)
g=np.clip(128+m*9+fib*10+rng.standard_normal((T,T))*3,0,255).astype(np.uint8)
Image.fromarray(g,'L').save(O+'paper/kraft-grain.png',optimize=True)
# perso: head crop + full figure
p=Image.open('/home/claude/work/assets/turn0.webp'); print('perso',p.size)
bb=p.getbbox(); p=p.crop(bb); p.save(O+'perso/axel.webp',quality=88,method=6)
head=p.crop((0,0,p.width,int(p.height*0.34))); head.save(O+'perso/axel-head.webp',quality=88,method=6); print(head.size)
# NZ map
gj=json.load(open(S+'ne50.geojson'))
nz=[f for f in gj['features'] if f['properties'].get('ADMIN')=='New Zealand'][0]['geometry']
polys=nz['coordinates'] if nz['type']=='MultiPolygon' else [nz['coordinates']]
def proj(lon,lat):
    x=(lon-166)*np.cos(np.radians(41))*60; y=(-34-lat)*-1*-60
    return x, (lat*-1-34)*60
paths=[]
for poly in polys:
    ring=np.array(poly[0])
    if ring[:,0].min()<165 or ring[:,0].max()>179.5: continue
    if len(ring)<12: continue
    pts=[proj(lo,la) for lo,la in ring]
    paths.append('M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+'Z')
allx=[];ally=[]
for poly in polys:
    for lo,la in poly[0]:
        if 165<=lo<=179.5: x,y=proj(lo,la); allx.append(x); ally.append(y)
print('bbox',min(allx),max(allx),min(ally),max(ally), len(paths))
spots={'Auckland':(174.76,-36.85),'Waitomo':(175.10,-38.26),'Tongariro':(175.65,-39.15),'Wellington':(174.78,-41.29),'Wharariki':(172.57,-40.50),'Arthur’s Pass':(171.56,-42.94),'Mount Cook':(170.10,-43.73),'Wānaka':(169.13,-44.70),'Queenstown':(168.66,-45.03),'Milford Sound':(167.93,-44.67)}
json.dump({'paths':paths,'spots':{k:proj(*v) for k,v in spots.items()},'bbox':[min(allx),max(allx),min(ally),max(ally)]},open('nzmap.json','w'))
