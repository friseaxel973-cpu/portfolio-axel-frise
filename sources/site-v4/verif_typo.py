import asyncio, json, sys
from playwright.async_api import async_playwright
JS = r"""(scope) => {
  const root = scope ? document.querySelector(scope) : document.body;
  const out = {txt: [], ovf: [], hy: []};
  // 1) texte : espaces en trop, espaces avant ponctuation
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const pats = [[/[ \u00a0\u202f]{2,}/, 'double espace'], [/ [,.)\]]/, 'espace avant , . )'], [/\( /, 'espace après ('], [/[\u00a0\u202f] |\s[\u00a0\u202f]/, 'espace + insécable'], [/[^\s\u00a0\u202f][;:!?](?=[\s\u00a0]|$)/, 'pas d’espace avant ; : ! ?'], [/«[^\u00a0\u202f]/, 'pas d’insécable après «'], [/[^\u00a0\u202f]»/, 'pas d’insécable avant »']];
  let n;
  while ((n = tw.nextNode())) {
    const p = n.parentElement; if (!p || p.closest('script,style,svg,code,pre,textarea,[aria-hidden=true] iframe')) continue;
    let t = n.nodeValue; if (!t.trim()) continue;
    // on recolle avec le texte voisin pour juger les bords
    for (const [re, k] of pats) { const m = t.match(re); if (m) { if (k.startsWith('pas d’espace') && /https?:|\d:\d|\/\//.test(t)) continue; out.txt.push(k + ' | ' + t.slice(Math.max(0, m.index - 30), m.index + 30).replace(/\u00a0/g, '⍽').replace(/\u202f/g, '·')); } }
  }
  // 2) mots coupés / débordements
  for (const el of root.querySelectorAll('h1,h2,h3,h4,h5,p,li,a,button,b,span,figcaption,dt,dd,td,th,label,small,strong,em,i')) {
    const cs = getComputedStyle(el);
    if (cs.hyphens === 'auto' || cs.overflowWrap === 'anywhere' || cs.wordBreak === 'break-all' || cs.overflowWrap === 'break-word') {
      if (el.textContent.trim()) out.hy.push(el.tagName + '.' + el.className + ' ' + cs.hyphens + '/' + cs.overflowWrap + '/' + cs.wordBreak + ' | ' + el.textContent.trim().slice(0, 40));
    }
    if (!el.offsetParent && cs.position !== 'fixed') continue;
    if (el.children.length > 3 || !el.textContent.trim()) continue;
    if (cs.display === 'inline') continue;
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX !== 'auto' && cs.overflowX !== 'scroll' && cs.textOverflow !== 'ellipsis' && cs.whiteSpace !== 'nowrap') out.ovf.push(el.tagName + '.' + (el.className||'') + ' ' + el.scrollWidth + '>' + el.clientWidth + ' | ' + el.textContent.trim().slice(0, 50));
  }
  out.txt = [...new Set(out.txt)]; out.ovf = [...new Set(out.ovf)]; out.hy = [...new Set(out.hy)];
  return out;
}"""
async def main(W, H):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H})
        res = {}
        for route in ['', 'nouveaux-creillois', 'color-solidaire', 'box', 'next-play', 'making-of']:
            await pg.goto('http://localhost:8765/#' + route); await pg.wait_for_timeout(1800)
            res[route or 'home'] = await pg.evaluate(JS, None)
        # fiches des cartes et du générique
        await pg.goto('http://localhost:8765/'); await pg.wait_for_timeout(1500)
        n = await pg.evaluate("document.querySelectorAll('#cards .card, #roll .cr').length")
        for i in range(n):
            await pg.evaluate(f"document.querySelectorAll('#cards .card, #roll .cr')[{i}].click()"); await pg.wait_for_timeout(450)
            r = await pg.evaluate(JS, '#drawer')
            res[f'fiche{i}'] = r
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
        await pg.goto('http://localhost:8765/film/index.html'); await pg.wait_for_timeout(1500)
        res['film'] = await pg.evaluate(JS, None)
        await b.close()
    tot = 0
    for k, r in res.items():
        items = [('TXT', x) for x in r['txt']] + [('OVF', x) for x in r['ovf']] + [('HYPH', x) for x in r['hy']]
        if items:
            print('==', k); [print('  ', a, x) for a, x in items[:40]]; tot += len(items)
    print('TOTAL', tot)
asyncio.run(main(int(sys.argv[1]), int(sys.argv[2])))
