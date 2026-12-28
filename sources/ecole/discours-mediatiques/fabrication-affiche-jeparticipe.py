import numpy as np, cv2, qrcode
from PIL import Image, ImageDraw, ImageFont, ImageFilter
S=2
base=Image.open('/mnt/user-data/uploads/357bdb6c-image.jpg').convert('RGB')
W,H=base.size[0]*S, base.size[1]*S
img=base.resize((W,H),Image.LANCZOS)
NAVY=(18,44,102); NAVY2=(30,90,170); MAG=(214,30,110); WHITE=(255,255,255)
F=lambda w,s: ImageFont.truetype(f'/tmp/jp/nunito-{w}.ttf',s)
NN='\u202f'
# --- subtle top light so the headline sits on calm sky
ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
for y in range(0,1500):
    a=int(110*(1-y/1500)**1.6); d.line([(0,y),(W,y)],fill=(240,244,250,a))
img=Image.alpha_composite(img.convert('RGBA'),ov)
d=ImageDraw.Draw(img)
cx=W//2
def ctext(y,t,font,fill):
    w=d.textlength(t,font=font); d.text((cx-w/2,y),t,font=font,fill=fill)
ctext(250,"Signalez-le.",F(900,330),NAVY)
ctext(640,"On s’en occupe.",F(800,210),MAG)
# --- handle: cover old one, draw magenta handle
hx,hy,r=1590,3440,168
sh=Image.new('RGBA',(W,H),(0,0,0,0)); ds=ImageDraw.Draw(sh); ds.ellipse([hx-r,hy-r+14,hx+r,hy+r+14],fill=(0,0,0,110)); sh=sh.filter(ImageFilter.GaussianBlur(18))
img=Image.alpha_composite(img,sh); d=ImageDraw.Draw(img)
d.ellipse([hx-r,hy-r,hx+r,hy+r],fill=MAG,outline=WHITE,width=10)
t=58; g=22
d.polygon([(hx-g,hy-t),(hx-g,hy+t),(hx-g-78,hy)],fill=WHITE)
d.polygon([(hx+g,hy-t),(hx+g,hy+t),(hx+g+78,hy)],fill=WHITE)
# pills
def pill(xc,y,txt):
    f=F(800,66); w=d.textlength(txt,font=f); pw,ph=w+90,118
    x0=xc-pw/2
    d.rounded_rectangle([x0,y-ph/2,x0+pw,y+ph/2],radius=ph/2,fill=WHITE)
    d.text((x0+45,y-46),txt,font=f,fill=NAVY)
pill(hx-430,hy,"Avant"); pill(hx+430,hy,"Après")
# --- bottom band
by=3690
band=Image.new('RGBA',(W,H-by))
bd=ImageDraw.Draw(band)
for x in range(W):
    k=x/W; c=tuple(int(NAVY[i]*(1-k)+NAVY2[i]*k) for i in range(3)); bd.line([(x,0),(x,H-by)],fill=c+(255,))
shade=Image.new('RGBA',(W,140)); sd=ImageDraw.Draw(shade)
for y in range(140): sd.line([(0,y),(W,y)],fill=(10,25,60,int(90*(y/140)**2)))
img.alpha_composite(shade,(0,by-140)); img.alpha_composite(band,(0,by)); d=ImageDraw.Draw(img)
L=170
d.text((L,by+85),f"Voirie abîmée, trottoir dégradé{NN}?",font=F(900,92),fill=WHITE)
d.text((L,by+205),f"Signalez-le en ligne\u00a0: la Ville vous informe à chaque étape.",font=F(600,56),fill=(220,230,245))
# steps
sx=L; sy=by+380
for n,lab in [("1","Scannez"),("2","Photographiez"),("3","Suivez")]:
    d.ellipse([sx,sy,sx+110,sy+110],fill=MAG); f=F(900,66); w=d.textlength(n,font=f); d.text((sx+55-w/2,sy+12),n,font=f,fill=WHITE)
    f2=F(800,62); d.text((sx+140,sy+16),lab,font=f2,fill=WHITE); sx+=140+d.textlength(lab,font=f2)+110
# divider + inclusion line + logo
d.line([(L,by+580),(2160,by+580)],fill=(255,255,255,90),width=3)
logo=Image.open('/tmp/jp/logo_creil_white.png'); lh=150; logo=logo.resize((int(logo.width*lh/logo.height),lh),Image.LANCZOS)
img.alpha_composite(logo,(L-10,by+620)); d=ImageDraw.Draw(img)
tx=L+logo.width+60
d.text((tx,by+632),f"Pas à l’aise avec Internet{NN}?",font=F(800,46),fill=WHITE)
d.text((tx,by+694),f"La Maison de la Ville vous accompagne\u00a0: 03\u00a044\u00a029\u00a052\u00a038",font=F(600,46),fill=(220,230,245))
# QR tile
q=qrcode.QRCode(border=1,box_size=20,error_correction=qrcode.constants.ERROR_CORRECT_M); q.add_data('https://jeparticipe.creil.fr'); q.make()
qi=q.make_image(fill_color=NAVY,back_color='white').convert('RGBA'); qs=520; qi=qi.resize((qs,qs),Image.NEAREST)
tx0=W-170-600; ty0=by+70
d.rounded_rectangle([tx0,ty0,tx0+600,ty0+600],radius=40,fill=WHITE)
img.alpha_composite(qi,(tx0+40,ty0+40)); d=ImageDraw.Draw(img)
f=F(900,58); u="jeparticipe.creil.fr"; w=d.textlength(u,font=f); d.text((tx0+300-w/2,ty0+630),u,font=f,fill=WHITE)
out=img.convert('RGB'); out.save('/tmp/jp/affiche-jeparticipe.png'); 
p=out.copy(); p.thumbnail((1100,1100)); p.save('/tmp/jp/affiche_prev.jpg',quality=90)
out.crop((0,3200,W,H)).resize((W//2,(H-3200)//2)).save('/tmp/jp/band_prev.jpg',quality=90)
print(W,H)
