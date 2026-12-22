import subprocess, pathlib, sys, tempfile
from PIL import Image, ImageOps
A=pathlib.Path('/home/claude/portfolio-axel-frise/sources/visuels/alternance')
OUT=pathlib.Path('/home/claude/v4/dist/img/alt')
F=pathlib.Path('/tmp/fix')
def pdf(p,page=1,dpi=150):
    t=tempfile.mkdtemp(); subprocess.run(['pdftoppm','-r',str(dpi),'-png','-f',str(page),'-l',str(page),str(p),t+'/x'],check=True)
    return Image.open(sorted(pathlib.Path(t).glob('x*.png'))[0])
def save(im,slug,name,mx=1600,q=80):
    im=ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((mx,mx),Image.LANCZOS)
    d=OUT/slug; d.mkdir(parents=True,exist_ok=True); im.save(d/(name+'.webp'),quality=q,method=6); return im.size
J=[]
def img(slug,name,src,page=None,dpi=150,mx=1600):
    im=pdf(src,page or 1,dpi) if str(src).endswith('.pdf') else Image.open(src)
    J.append((slug,name,save(im,slug,name,mx)))
S=A/'creil-cest-l-ete/declinaisons-axel'
img('ete','story-chaque-jour',S/'stories-programme/2-sem-18-24-juil_0-chaque-jour.jpg')
img('ete','post-chaque-jour',S/'posts-programme/1-sem-13-19-juil_1-chaque-jour.jpg')
img('ete','story-samedi',S/'stories-programme/3-sem-25juil-02aout_1-sam25.jpg')
img('ete','post-jours',S/'posts-programme/3b-sem-27juil-02aout_3-mer29-jeu30.jpg')
img('ete','story-ferme',S/'stories-programme/2-sem-18-24-juil_7-ven24-ferme.jpg')
N=A/'marche-de-noel/2026'
img('noel','ecran',N/'numerique/ecran.jpg'); img('noel','post',N/'numerique/post.jpg'); img('noel','story',N/'numerique/story.jpg')
img('noel','affiche-tombola',N/'tombola/affiche-tombola.pdf'); img('noel','affiche-lots',N/'tombola/affiche-lots.pdf')
img('noel','ticket-tombola',N/'tombola/tickets-tombola-1000.pdf',1,600,800); img('noel','numero-lot',N/'tombola/tickets-numeros-lots-100.pdf',1,400,800)
img('noel','enveloppe-musee',N/'versions-corrigees-portfolio/enveloppe-musee-galle-juillet.jpg')
img('noel','contremarque',N/'bons-tickets/contremarques-commercants.pdf',1,200)
img('noel','badge-commercants',N/'badges/badge-commercants.pdf',1,150,1000)
img('noel','badge-axel',N/'versions-corrigees-portfolio/badge-organisation-axel.png',mx=600)
img('noel','gants',N/'signaletique/affiche-gants-obligatoires.pdf',1,120,1200)
M=A/'foire-aux-marrons/2026-815e'
img('marrons','sacs',M/'photos-terrain/0Z3A6112-sacs-kraft-famille.jpg',mx=1800)
img('marrons','post',M/'numerique/post.jpg'); img('marrons','story',M/'numerique/story.jpg')
img('marrons','panneau-turquie',M/'photos-terrain/0Z3A6113-panneau-turquie-enveloppe.jpg',mx=1800)
img('marrons','sac-paris',M/'photos-terrain/0Z3A6387-sac-paris.jpg',mx=1600)
img('marrons','bandeau-facebook',M/'numerique/bandeau-facebook.jpg')
img('marrons','banderole',M/'signaletique-print/banderole-6m-x-1-2m.pdf',1,40,1800)
img('marrons','urne',M/'signaletique-print/affiches-urnes.pdf',1,100,1200)
img('marrons','post-inscription',M/'numerique/post-inscription.jpg')
for p in range(1,12):
    pass
L=A/'salon-du-livre/2026-40e'
img('livre40','maquette',L/'goodies/maquette-carnet-stylo-40e.jpg',mx=1800)
img('livre40','logo',L/'logo-axel/logo-40-ans.pdf',1,300,1400)
img('livre40','carnet',L/'goodies/carnet-maquette-logo-corrige.jpg',mx=1200)
C=A/'carnet-coloriage/carnet-coloriage-creil.pdf'
for i,n in [(1,'couverture'),(3,'hotel-de-ville'),(4,'chateau'),(7,'page-7')]: img('coloriage',n,C,i,120,1400)
R=A/'affiches-retro'
img('retro','paysage',R/'affiches/paysage-creil.pdf',1,150); img('retro','sport',R/'affiches/sport.pdf',1,150)
img('retro','culture',R/'affiches/culture.pdf',1,150); img('retro','triptyque',R/'affiches/triptyque.pdf',1,150)
img('retro','badges',R/'badges.pdf',1,110,1800); img('retro','carte-chateau-eau',R/'cartes-postales.pdf',1,120,1600); img('retro','carte-passerelle',R/'cartes-postales.pdf',3,120,1600)
CO=A/'collecte-incendies-sauveteurs-oise'
img('collecte','affiche',F/'aff-fix.png'); img('collecte','post',F/'post-fix.png'); img('collecte','story-1',CO/'story-1.jpg'); img('collecte','story-2',F/'story2-fix.png'); img('collecte','story-3',CO/'story-3.jpg')
img('jea','affiche',A/'journees-archeologie-2026/affiche.pdf',1,150); img('jea','grille',A/'journees-archeologie-2026/grille.pdf',1,150,1400)
P=A/'journees-patrimoine-2026'
img('jep','panneau-8m2',P/'panneau-8m2.pdf',1,90,1800); img('jep','mupi',P/'mupi.pdf',1,180); img('jep','programme',P/'programme-4-pages.pdf',1,150); img('jep','bache',P/'bache-musee.pdf',1,90,1800)
M5=A/'foire-aux-marrons/2025-814e'
img('marrons25','enveloppe-canaries',M5/'axel-enveloppes-lots/enveloppe-sejour-canaries.pdf',1,120); img('marrons25','enveloppe-famille',M5/'axel-enveloppes-lots/enveloppe-weekend-famille.pdf',1,120)
img('marrons25','bon-piscine',M5/'axel-bons/bon-piscine.pdf',1,150); img('marrons25','bon-atelier',M5/'axel-bons/bon-atelier-pratique-artistique.pdf',1,150)
N5=A/'marche-de-noel/2025/axel'
img('noel25','ticket',N5/'tickets-tombola-fusion-de-donnees-1000.pdf',1,150,900); img('noel25','bon-atelier',N5/'bons-lots-tombola.pdf',1,150); img('noel25','bon-piscine',N5/'bons-lots-tombola.pdf',2,150)
RA=A/'repas-des-aines-2025'
img('aines','menu',RA/'menu-repas-annuel-des-aines-2025.pdf',1,150); img('aines','affiche',RA/'affiche-ccas-repas.pdf',1,150); img('aines','coffrets',RA/'affiche-distribution-coffrets.pdf',1,150)
PR=A/'protocole'
img('protocole','pupitre',PR/'bandeau-pupitre/photo-pupitre-recadree.jpg',mx=1400); img('protocole','invitation',PR/'invitation-11-novembre-2026/invitation-V2.pdf',1,150)
img('protocole','post-11-novembre',PR/'invitation-11-novembre-2026/post.pdf',1,100,1200); img('protocole','carte-recto',F/'cv-fix.png',mx=1000); img('protocole','carte-verso',F/'cv2-fix.png',mx=1000)
img('cos','badges',A/'badges-cos-arbre-de-noel/badges-arbre-de-noel-v3.pdf',1,110,1600)
import json; json.dump(J,open('/home/claude/v4/assets/alt_sizes.json','w'),indent=0)
for j in J: print(*j)
