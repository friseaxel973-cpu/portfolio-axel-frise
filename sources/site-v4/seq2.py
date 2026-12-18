import asyncio,sys
from playwright.async_api import async_playwright
W=int(sys.argv[1]);H=900 if W>800 else 844
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':W,'height':H})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file:///home/claude/v4/dist/index.html');await pg.wait_for_timeout(2800)
    async def at(sel,off,name):
      y=await pg.evaluate(f"document.querySelector('{sel}').getBoundingClientRect().top+scrollY+{off}")
      await pg.evaluate(f"scrollTo(0,{y})");await pg.wait_for_timeout(1300);await pg.screenshot(path=f'shots/{name}-{W}.png')
    await at('#creil',0,'a1'); await at('#creil',H*0.9,'a2')
    await at('#perso',0,'a3'); await at('.perso-more',-120,'a4')
    for i,f in enumerate([0.05,0.3,0.55,0.8,0.98]):
      y=await pg.evaluate(f"(()=>{{const s=document.getElementById('suite');return s.offsetTop+(s.offsetHeight-innerHeight)*{f}}})()")
      await pg.evaluate(f"scrollTo(0,{y})");await pg.wait_for_timeout(1300);await pg.screenshot(path=f'shots/su{i}-{W}.png')
    await at('#realisations',0,'a5')
    await pg.click('.card >> nth=0');await pg.wait_for_timeout(800);await pg.screenshot(path=f'shots/a6-{W}.png')
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(600)
    await at('#corpus',300,'a7')
    await pg.click('.cr >> nth=2');await pg.wait_for_timeout(800);await pg.screenshot(path=f'shots/a8-{W}.png')
    await pg.keyboard.press('Escape')
    print('sw',await pg.evaluate('document.documentElement.scrollWidth'),'errs',errs)
    await b.close()
asyncio.run(main())
