import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':1440,'height':900})
    for v in 'AD':
      await pg.goto(f'file:///home/claude/mock/index.html#{v}');await pg.reload();await pg.wait_for_timeout(700);await pg.evaluate('window.scrollTo(0,0)');await pg.wait_for_timeout(200)
      await pg.screenshot(path=f'{v}-hero.png')
      await pg.evaluate("document.querySelector('.proj').scrollIntoView()" if v=='A' else "window.scrollTo(0,900)")
      await pg.wait_for_timeout(300);await pg.screenshot(path=f'{v}-2.png')
    await b.close()
asyncio.run(main())
