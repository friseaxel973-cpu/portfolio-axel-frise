# Construit dist/old/ : les anciennes versions, jouables en aperçu dans le making-of
import shutil, re, glob, os, pathlib
D = pathlib.Path('/home/claude/v4/dist/old'); L='/tmp/mk/libs/'
if D.exists(): shutil.rmtree(D)
(D/'lib').mkdir(parents=True); (D/'fonts').mkdir()
shutil.copy(L+'gsap-3.12.5/package/dist/gsap.min.js', D/'lib')
shutil.copy(L+'gsap-3.12.5/package/dist/ScrollTrigger.min.js', D/'lib')
shutil.copy(glob.glob(L+'lenis-1.1.13/package/dist/lenis.min.js')[0], D/'lib')
shutil.copy(L+'three-0.128.0/package/build/three.min.js', D/'lib')
FAM={'Space Grotesk':'space-grotesk','Caveat':'caveat','IM Fell English':'im-fell-english','JetBrains Mono':'jetbrains-mono','Instrument Serif':'instrument-serif','Reenie Beanie':'reenie-beanie','Mrs Saint Delafield':'mrs-saint-delafield'}
css=[]
for fam,slug in FAM.items():
    for f in glob.glob(f'{L}fontsource-{slug}-*/package/files/{slug}-latin-*-*.woff2'):
        m=re.search(r'latin-(\d+)-(normal|italic)\.woff2$',f)
        if not m: continue
        if slug=='jetbrains-mono' and (m[2]=='italic' or m[1] not in ('400','500')): continue
        shutil.copy(f, D/'fonts'); css.append(f"@font-face{{font-family:'{fam}';font-weight:{m[1]};font-style:{m[2]};font-display:swap;src:url({os.path.basename(f)}) format('woff2')}}")
(D/'fonts'/'fonts.css').write_text('\n'.join(css))
# petit script commun : en aperçu, les liens ne quittent pas la page
GUARD = """<script>/*apercu-making-of*/document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(h.charAt(0)!=='#'){e.preventDefault();}},true);document.documentElement.style.scrollBehavior='auto';</script>"""
FIX = [
 (r'alternant[\s\u00a0]chef[\s\u00a0]de[\s\u00a0]projet[\s\u00a0]événementiel[\s\u00a0]à[\s\u00a0]la[\s\u00a0]Ville[\s\u00a0]de[\s\u00a0]Creil', 'en alternance au service communication de la mairie de Creil'),
 (r'et[\s\u00a0]chef[\s\u00a0]de[\s\u00a0]projet[\s\u00a0]événementiel[\s\u00a0]à[\s\u00a0]la[\s\u00a0]Ville[\s\u00a0]de[\s\u00a0]Creil', 'et en alternance au service communication de la mairie de Creil'),
 (r'Chef[\s\u00a0]de[\s\u00a0]projet[\s\u00a0]événementiel,[\s\u00a0]Ville[\s\u00a0]de[\s\u00a0]Creil', 'Service communication de la mairie de Creil'),
 (r'Chef[\s\u00a0]de[\s\u00a0]projet[\s\u00a0]événementiel[\s\u00a0]au[\s\u00a0]service[\s\u00a0]communication', 'En alternance au service communication'),
]
def patch(html, depth):
    up='../'*depth
    html=re.sub(r'https://cdnjs\.cloudflare\.com/ajax/libs/gsap/3\.12\.5/(gsap|ScrollTrigger)\.min\.js', lambda m: up+'lib/'+m[1]+'.min.js', html)
    html=html.replace('https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js', up+'lib/lenis.min.js')
    html=html.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', up+'lib/three.min.js')
    html=re.sub(r'<link[^>]+fonts\.googleapis\.com/css2[^>]*>', f'<link rel="stylesheet" href="{up}fonts/fonts.css">', html)
    html=re.sub(r'<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>', '', html)
    for a,b in FIX: html=re.sub(a,b,html)
    assert not re.search(r'chef[\s\u00a0]de[\s\u00a0]projet', html, re.I)
    if 'charset' not in html[:2000].lower(): html=re.sub(r'<head([^>]*)>', r'<head\1><meta charset="utf-8">', html, count=1)
    html=html.replace('</head>', GUARD+'</head>',1)
    return html
PROTO={'cinema':'cinema','maison':'maison','ouverture':'ouverture','capfrise':'capfrise','montage':'montage'}
for name in PROTO:
    (D/name).mkdir(); (D/name/'index.html').write_text(patch(open(f'/tmp/mk/hist/proto/{name}.html').read(),1))
SITES={'v1':'acae9ca','v2':'6cd2661','v3':'43b5a78','v4':'5b7fb57'}
for k,c in SITES.items():
    src=pathlib.Path('/tmp/mk/git/'+c); (D/k).mkdir()
    for sub in ['img','fonts','js','logo']:
        if (src/sub).exists(): shutil.copytree(src/sub, D/k/sub)
    (D/k/'index.html').write_text(patch((src/'index.html').read_text(),1))
for p in D.rglob('*.html'):
    s=p.read_text(); ext=set(re.findall(r'(?:src|href)="(https?://[^"]+)"', s))
    ext={e for e in ext if 'claude.ai' not in e and 'w3.org' not in e}
    if ext: print(p.relative_to(D), 'EXTERNE', list(ext)[:4])
shutil.copy('/home/claude/v4/dist/img/box/cdv.webp', D/'v4'/'img'/'box'/'cdv.webp')
# --- dédoublonnage : un fichier identique déjà servi ailleurs n'est pas recopié
import hashlib
def h(p): return hashlib.md5(open(p,'rb').read()).hexdigest()
DIST=pathlib.Path('/home/claude/v4/dist')
known={}
for p in DIST.rglob('*'):
    if p.is_file() and 'old' not in p.relative_to(DIST).parts[:1] and p.suffix in ('.webp','.png','.jpg','.svg','.woff2','.js'):
        known.setdefault(h(p), p.relative_to(DIST).as_posix())
removed=0
for k in ['v1','v2','v3','v4']:
    idx=D/k/'index.html'; html=idx.read_text()
    for p in sorted((D/k).rglob('*')):
        if not p.is_file() or p.name=='index.html': continue
        rel=p.relative_to(D/k).as_posix(); hh=h(p)
        if hh in known: target='../../'+known[hh]
        else:
            known[hh]='old/'+k+'/'+rel; continue
        pat=re.compile(r'(?<![\w/.-])'+re.escape(rel)+r'(?![\w/-])')
        if 'tape' in p.name or not pat.search(html):
            continue  # fichier non cité directement : on le garde
        html=pat.sub(target, html); p.unlink(); removed+=1
    idx.write_text(html)
for p in sorted(D.rglob('*'), reverse=True):
    if p.is_dir() and not any(p.iterdir()): p.rmdir()
print('dédoublonnés', removed, 'fichiers restants', sum(1 for p in D.rglob('*') if p.is_file()))

# --- regroupement : les petits fichiers cités tels quels passent dans la page (data URI), pour économiser des fichiers
import base64, mimetypes
MT={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'}
def datauri(p): return 'data:'+MT[p.suffix]+';base64,'+base64.b64encode(p.read_bytes()).decode()
packed=0
ALL={q: q.read_text() for q in D.rglob('*.html')}
for k in ['v1','v2','v3','v4']:
    idx=D/k/'index.html'; html=idx.read_text()
    for p in sorted((D/k).rglob('*')):
        if not p.is_file() or p.name=='index.html' or p.suffix not in MT or 'tape' in p.name: continue
        rel=p.relative_to(D/k).as_posix()
        pat=re.compile(r'(?<![\w/.-])'+re.escape(rel)+r'(?![\w/-])')
        if not pat.search(html): continue
        # un chemin construit en JavaScript ('img/perso/turn' + i) ne serait pas trouvé : on ne touche qu'aux chemins écrits en entier
        stem=re.escape(rel.rsplit('.',1)[0].rstrip('0123456789'))
        if re.search(r"['\"]"+stem+r"['\"]\s*\+", html): continue
        if any(('old/'+k+'/'+rel) in txt for q,txt in ALL.items() if q!=idx): continue  # une autre version s'en sert aussi
        html=pat.sub(lambda m: datauri(p), html); p.unlink(); packed+=1
    idx.write_text(html)
css=(D/'fonts'/'fonts.css').read_text()
for f in sorted((D/'fonts').glob('*.woff2')):
    css=css.replace('url('+f.name+')','url('+datauri(f)+')'); f.unlink(); packed+=1
(D/'fonts'/'fonts.css').write_text(css)
for p in sorted(D.rglob('*'), reverse=True):
    if p.is_dir() and not any(p.iterdir()): p.rmdir()
print('regroupés', packed, 'fichiers restants', sum(1 for p in D.rglob('*') if p.is_file()))
os.system(f'du -sh {D}')
