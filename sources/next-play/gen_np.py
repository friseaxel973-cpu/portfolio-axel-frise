import re, json
from PIL import Image
B='boards/'
def inner(name):
    s=open(B+name+'.html').read()
    s=s[s.index('</helmet>')+9:s.index('</x-dc>')].strip()
    return s
def balanced(s,start):
    # s[start] is '<div'
    i=start;depth=0
    for m in re.finditer(r'<div\b|</div>',s[start:]):
        if m.group(0)=='<div': depth+=1
        else:
            depth-=1
            if depth==0: return s[start:start+m.end()]
    raise ValueError
used=set()
def fix(html,pref):
    def blob(m):
        used.add(m.group(1)); return f'img/np/ph/{m.group(1)[:8]}.webp'
    html=re.sub(r'/_blob/([a-f0-9]{32})',blob,html)
    ids=set(re.findall(r'id="([^"]+)"',html))
    for i in ids:
        html=html.replace(f'id="{i}"',f'id="{pref}-{i}"').replace(f'url(#{i})',f'url(#{pref}-{i})')
    return html
out={}
for n,(w,h) in {'miniature':(1280,720),'ouverture':(1280,720),'decryptage':(1280,720),'schema':(720,1280)}.items():
    body=fix(inner(n),n)
    out[n]=f'<div class="npx" style="--w:{w};--h:{h}"><div class="npx-stage">{body}</div></div>'
# posts : 3 cartes 352x440
p=inner('posts')
starts=[m.start() for m in re.finditer(r'<div style="position: relative; overflow: hidden; width: 352px; height: 440px',p)]
out['posts']=[f'<div class="npx" style="--w:352;--h:440">'+'<div class="npx-stage">'+fix(balanced(p,s0),f'post{k}')+'</div></div>' for k,s0 in enumerate(starts)]
# tuile logo sur image (4e tuile de la planche logo)
l=inner('logo')
k=l.index('<div style="position: relative; overflow: hidden; border-radius: 8px; background: #121A14">')
tile=balanced(l,k)
out['logophoto']=fix(tile,'lgph')
json.dump(out,open('np_components.json','w'),ensure_ascii=False)
for b in used:
    im=Image.open(f'assets/{b}.jpg').convert('RGB');im.thumbnail((1600,1600));im.save(f'/home/claude/v4/img/np/ph/{b[:8]}.webp',quality=80)
print(len(out['posts']),sorted(used))
print(out['logophoto'][:1500])
