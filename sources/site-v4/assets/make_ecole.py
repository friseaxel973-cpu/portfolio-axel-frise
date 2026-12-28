import subprocess, pathlib, tempfile
from PIL import Image
U=pathlib.Path('/mnt/user-data/uploads'); E=pathlib.Path('/home/claude/portfolio-axel-frise/sources/ecole')
O=pathlib.Path('/home/claude/v4/dist/img/ecole')
def save(im,rel,mx=1600):
    p=O/rel; p.parent.mkdir(parents=True,exist_ok=True); im=im.convert('RGB'); im.thumbnail((mx,mx),Image.LANCZOS); im.save(p,quality=80,method=6); print(rel,im.size,p.stat().st_size//1024,'Ko')
def pdfpage(pdf,n,dpi):
    t=tempfile.mkdtemp(); subprocess.run(['pdftoppm','-r',str(dpi),'-f',str(n),'-l',str(n),'-png','-singlefile',str(pdf),t+'/x'],check=True); return Image.open(t+'/x.png')
# Jules x Peaky Blinders
J=E/'jules-peaky-blinders'
save(Image.open(J/'planche-documents.jpg'),'jules/planche.webp')
for n,name in [(10,'sac'),(11,'kit'),(7,'montre'),(18,'cle'),(16,'chantilly'),(12,'manege'),(6,'salon'),(14,'galerie')]:
    save(Image.open(J/f'visuels-ia/visuel-{n:02d}.jpg'),f'jules/{name}.webp',1400)
# Affiches discours
D=E/'discours-mediatiques'
save(pdfpage(D/'affiche-red-bull-argumentatif.pdf',1,150),'affiches/red-bull.webp')
save(Image.open(D/'affiche-jeparticipe.png'),'affiches/jeparticipe.webp')
# Journal
pages=[Image.open(f'/tmp/ec/jall-{i}.png').convert('RGB') for i in range(1,8)]
save(pages[0],'journal/couverture.webp')
for a,b,name in [(1,2,'p2-3'),(3,4,'p4-5'),(5,6,'p6-7')]:
    w,h=pages[a].size; s=Image.new('RGB',(w*2,h),'white'); s.paste(pages[a],(0,0)); s.paste(pages[b],(w,0)); save(s,f'journal/{name}.webp',1800)
# Compiègne
V=E/'campagne-metro-compiegne'/'tous-les-visuels-et-tests.pdf'
for n,name in [(3,'versailles'),(6,'echappee-verte'),(9,'depart'),(10,'selfie-royal'),(12,'jungle'),(11,'fast-curious'),(14,'offre')]:
    save(pdfpage(V,n,110),f'compiegne/{name}.webp')
