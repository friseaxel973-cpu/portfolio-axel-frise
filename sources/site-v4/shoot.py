import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
W=int(sys.argv[1]) if len(sys.argv)>1 else 1440
H=900 if W>800 else 844
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':W,'height':H})
    errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file:///home/claude/v4/dist/index.html');await pg.wait_for_timeout(3200)
    await pg.screenshot(path=f'/home/claude/v4/shots/hero-{W}.png')
    await pg.evaluate("(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)})()");await pg.wait_for_timeout(5000)
    await pg.evaluate("document.querySelectorAll('.board').forEach(b=>b.classList.remove('pre'))");await pg.wait_for_timeout(2200)
    sw=await pg.evaluate('document.documentElement.scrollWidth');hh=await pg.evaluate('document.documentElement.scrollHeight')
    print('scrollWidth',sw,'height',hh)
    await pg.screenshot(path=f'/home/claude/v4/shots/full-{W}.png',full_page=True)
    for r in ['nouveaux-creillois','color-solidaire','box','next-play']:
      await pg.goto(f'file:///home/claude/v4/dist/index.html#{r}');await pg.wait_for_timeout(900)
      await pg.screenshot(path=f'/home/claude/v4/shots/{r}-{W}.png',full_page=True)
      print(r, await pg.evaluate('document.documentElement.scrollWidth'), await pg.evaluate('document.documentElement.scrollHeight'))
    print('errors',errs)
    print(await pg.evaluate("(()=>{const c=document.getElementById('contact').getBoundingClientRect();return [c.bottom+scrollY, document.documentElement.scrollHeight, [...document.body.children].map(e=>e.tagName+'#'+e.id+':'+Math.round(e.getBoundingClientRect().height)+':'+getComputedStyle(e).display).join(' ')]})()"))
    await b.close()
asyncio.run(main())
