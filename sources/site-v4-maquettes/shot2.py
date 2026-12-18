import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':1440,'height':900})
    for v in ['P1','P2']:
      await pg.goto(f'file:///home/claude/mock/projets.html#{v}');await pg.reload();await pg.wait_for_timeout(800)
      await pg.screenshot(path=f'{v}.png',full_page=True)
    await b.close()
asyncio.run(main())
