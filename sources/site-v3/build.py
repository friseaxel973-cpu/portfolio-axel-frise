import json, re
T = open('template.html').read()
css = open('parts/pages.css').read()
css = '\n'.join(l for l in css.split('\n') if 'edge-paper' not in l)
css = css.replace('font-family: var(--serif); font-weight: 400;', 'font-family: var(--f2); font-weight: 800; letter-spacing: -.01em;')
css = css.replace("font-family: var(--serif); font-size: 26px;", "font-family: var(--f2); font-weight: 800; font-size: 26px;")
pages = open('parts/pages.html').read()
pages = pages.replace('<h1>Accueillir les <em>nouveaux</em> Creillois</h1>', '<span class="esc hand">escale 1, en alternance</span>\n      <h1>Accueillir les <em>nouveaux</em> Creillois</h1>')
pages = pages.replace("<h1>Color' Solidaire</h1>", '<span class="esc hand">escale 2, à l’école</span>\n      <h1>Color’ Solidaire</h1>')
pages = pages.replace('<h1>NEXT PLAY<em>', '<span class="esc hand" style="color:var(--np-amber)">escale 3, projet personnel</span>\n      <h1>NEXT PLAY<em>')
data = open('parts/js_data_cards_corpus.js').read()
jsp = open('parts/js_pages.js').read()
router = open('parts/js_router_intro.js').read()
router = router.replace("if (t) { t.scrollIntoView({ behavior: 'auto' }); onScroll(); return; }", "if (t) { layoutTrail(); scrollToEl(t, true); onScroll(); return; }")
router = router.replace("scrollTo(0, 0); onScroll();", "if (lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0); layoutTrail(); onScroll();")
router = router.replace("else { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }", "else scrollToEl(document.getElementById(id));")
router = router.replace("else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });", "else if (lenis) lenis.scrollTo(0); else scrollTo(0, 0);")
router = router.replace("'af-intro2'", "'af-intro3'").replace('"af-intro2"', '"af-intro3"')
router = router.replace("})();", "")
assert 'scrollToEl(t, true)' in router and 'lenis.scrollTo(0, { immediate' in router
# carte
m = json.load(open('nzmap.json'))
land = ''.join(f'<path class="land" d="{p}"/>' for p in m['paths'])
labels = {'Auckland': ('start', 12, 5), 'Waitomo': ('end', -12, 6), 'Wellington': ('start', 12, 8), 'Arthur’s Pass': ('end', -12, 4), 'Wānaka': ('end', -12, -4), 'Queenstown': ('end', -12, 20)}
spots = ''
for k in m['order']:
    x, y = m['spots'][k]
    lab = ''
    if k in labels:
        a, dx, dy = labels[k]
        lab = f'<text x="{x+dx:.1f}" y="{y+dy:.1f}" text-anchor="{a}">{k}</text>'
    spots += f'<g class="spot" data-x="{x}" data-y="{y}"><circle cx="{x}" cy="{y}" r="6.5"/>{lab}</g>'
T = T.replace('/*PAGES_CSS*/', css).replace('/*PAGES_HTML*/', pages).replace('/*JS_DATA*/', data).replace('/*JS_PAGES*/', jsp).replace('/*JS_ROUTER*/', router)
T = T.replace('/*MAP_LAND*/', land).replace('/*MAP_ROUTE*/', m['route']).replace('/*MAP_SPOTS*/', spots)
# position des polaroïds
T = T.replace('style="left:73%;top:27%;--rt:4deg;margin:0"', 'style="left:70%;top:14%;--rt:4deg;margin:0"')
T = T.replace('style="left:16%;top:30%;--rt:-5deg;margin:0"', 'style="left:12%;top:22%;--rt:-5deg;margin:0"')
T = T.replace('style="left:52%;top:62%;--rt:3deg;margin:0"', 'style="left:52%;top:56%;--rt:3deg;margin:0"')
T = T.replace('style="left:-6%;top:80%;--rt:-3deg;margin:0"', 'style="left:40%;top:80%;--rt:-3deg;margin:0"')
T = T.replace('style="--s:clamp(90px,10vw,160px);right:31%;top:30%;--dl:.4s"', 'style="--s:clamp(90px,10vw,160px);right:5%;top:62%;--dl:.4s"')
open('site/index.html', 'w').write(T)
print(len(T))
