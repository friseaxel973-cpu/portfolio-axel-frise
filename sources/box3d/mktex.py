from PIL import Image, ImageFilter, ImageDraw, ImageOps
import numpy as np, cv2, os
T='src/tex/'; O='/home/claude/v4/dist/img/box3d/'
ext=Image.open('/home/claude/v4/dist/img/box/exterieur.webp').convert('RGB')
BR=(146,82,42)
def cut(box,rot=0):
    c=ext.crop(box).convert('RGBA'); a=np.array(c).astype(int)
    d=np.abs(a[...,:3]-np.array(BR)).sum(2); m=(d>55).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(m); i=1+np.argmax(st[1:,4]); m=((lab==i)*255).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    c.putalpha(Image.fromarray(m).filter(ImageFilter.GaussianBlur(.7))); c=c.crop(c.getbbox())
    return c.rotate(rot,expand=True,resample=Image.BICUBIC)
paris=cut((180,795,275,885),180); land=cut((475,800,595,885),180)
stk={i:Image.open(f'{T}stk{i:02d}.png') for i in range(15)}
hav=stk[14].rotate(180,expand=True)
def grain(w,h,base,seed=1):
    rng=np.random.default_rng(seed)
    fine=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),.8)
    mid=cv2.resize(rng.normal(0,1,(h//24+1,w//24+1)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
    low=cv2.resize(rng.normal(0,1,(4,6)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
    v=fine*1.6+mid*3.2+low*4
    a=np.clip(np.array(base,np.float32)[None,None,:]*(1+v[...,None]/120),0,255).astype(np.uint8)
    return Image.fromarray(a,'RGB')
PX=48
def face(wcm,hcm,items,seed):
    im=grain(int(wcm*PX),int(hcm*PX),BR,seed).convert('RGBA')
    for st,(cx,cy,s,r) in items:
        st2=st.rotate(r,expand=True,resample=Image.BICUBIC); k=s*PX/max(st.size); st2=st2.resize((int(st2.width*k),int(st2.height*k)),Image.LANCZOS)
        sh=Image.new('RGBA',st2.size,(0,0,0,0)); sh.putalpha(st2.getchannel('A').point(lambda v:int(v*.22)).filter(ImageFilter.GaussianBlur(2)))
        x=int(cx*PX-st2.width/2); y=int(cy*PX-st2.height/2)
        im.alpha_composite(sh,(x+2,y+3)); im.alpha_composite(st2,(x,y))
    return im.convert('RGB')
W,D,H=32,22,14
face(W,H,[(land,(6,7.5,6.5,4)),(hav,(16.5,8,9.5,0)),(paris,(27,7,5.5,-6))],1).save(O+'front.webp',quality=86)
face(W,H,[(stk[3],(24,7,4.2,10))],2).save(O+'back.webp',quality=86)
face(D,H,[(stk[8],(7,6.5,5.5,8)),(stk[9],(15.5,8,4.5,0))],3).save(O+'left.webp',quality=86)
face(D,H,[(stk[10],(7,7,4.5,0)),(stk[4],(15,6,4.5,-12))],4).save(O+'right.webp',quality=86)
face(W,D,[(stk[0],(5.5,5,6.5,182)),(stk[1],(26.5,5.5,5.5,170)),(stk[2],(17,9.5,5,180)),(stk[3],(9,12,5,180)),(stk[4],(25,14,5,180)),(stk[5],(14,16.5,5.5,180)),(stk[11],(23,18,4.2,180))],5).save(O+'lid.webp',quality=86)
am=Image.new('L',(W*PX//4,D*PX//4),255); dr=ImageDraw.Draw(am); s=PX/4
dr.rounded_rectangle([int((W/2-4)*s),int((D-2.7)*s),int((W/2+4)*s),int((D-1.7)*s)],radius=int(.5*s),fill=0); am.save(O+'lid-alpha.png')
face(W,4,[],6).save(O+'lip.webp',quality=86)
face(8,8,[],7).save(O+'flap.webp',quality=86)
it=Image.open('/home/claude/v4/dist/img/box/interieur.webp').convert('RGB')
col=it.crop((215,0,595,900))
def icrop(box,wcm,hcm,flip=False):
    c=col.crop(box)
    if flip: c=ImageOps.mirror(c)
    return c.resize((int(wcm*PX*.55),int(hcm*PX*.55)),Image.LANCZOS)
icrop((0,470,380,730),W,D).save(O+'in-bottom.webp',quality=84)
icrop((0,720,380,890),W,H).save(O+'in-front.webp',quality=84)
icrop((0,520,380,690),W,H,True).save(O+'in-back.webp',quality=84)
icrop((0,560,380,840),W,D).rotate(180).save(O+'in-lid.webp',quality=84)
icrop((60,560,320,740),D,H).save(O+'in-left.webp',quality=84)
icrop((40,720,300,898),D,H,True).save(O+'in-right.webp',quality=84)
