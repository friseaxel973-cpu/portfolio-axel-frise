import subprocess, pathlib, tempfile
from PIL import Image, ImageOps
D=pathlib.Path('/home/claude/portfolio-axel-frise/sources/visuels/alternance/fete-de-la-rentree-2026')
OUT=pathlib.Path('/home/claude/v4/dist/img/alt/rentree'); OUT.mkdir(parents=True,exist_ok=True)
def load(p,dpi=150):
    if p.suffix=='.pdf':
        t=tempfile.mkdtemp(); subprocess.run(['pdftoppm','-r',str(dpi),'-png','-singlefile',str(p),t+'/x'],check=True); return Image.open(t+'/x.png')
    return Image.open(p)
for name,src,mx in [('affiche','print/affiche-A4.pdf',1600),('post','numerique/post.jpg',1350),('story-1','numerique/story-1-sur-2.jpg',1600),('story-2','numerique/story-2-sur-2.jpg',1600),
                    ('bandeau','numerique/bandeau-facebook.jpg',1600),('signature','numerique/signature-outlook.jpg',1250),('invitation','invitations/invitation-lancement.jpg',1600),
                    ('post-annule','annulation/post-annule.jpg',1350),('bandeau-annule','annulation/bandeau-facebook-annule.jpg',1093)]:
    im=ImageOps.exif_transpose(load(D/src)).convert('RGB'); im.thumbnail((mx,mx),Image.LANCZOS); im.save(OUT/(name+'.webp'),quality=80,method=6)
    print(name,im.size,(OUT/(name+'.webp')).stat().st_size//1024,'Ko')
