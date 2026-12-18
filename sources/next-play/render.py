import asyncio, re, json, pathlib
from playwright.async_api import async_playwright
c=json.load(open('canvas.json'))['boards']
size={'miniature':'T-Miniature','ouverture':'T-Ouverture','schema':'T-Schema','decryptage':'T-Decryptage','posts':'T-Posts','chaine':'T-Chaine','logo':'T-Logo','palette':'T-Palette','series':'T-Series','ecosysteme':'T-Ecosysteme','semaine':'T-Semaine','fin':'T-Fin'}
FF="""<style>
@font-face{font-family:'Mona Sans';src:url(../fonts/mona.woff2) format('woff2');font-weight:200 900;font-stretch:75% 125%}
@font-face{font-family:'Mona Sans';src:url(../fonts/mona-i.woff2) format('woff2');font-weight:200 900;font-stretch:75% 125%;font-style:italic}
@font-face{font-family:'Martian Mono';src:url(../fonts/martian.woff2) format('woff2');font-weight:100 800;font-stretch:75% 112.5%}
@font-face{font-family:'Caveat Brush';src:url(../fonts/caveatbrush.woff2) format('woff2')}
@font-face{font-family:'Instrument Serif';src:url(../fonts/instr-i.woff2) format('woff2');font-style:italic}
@font-face{font-family:'Instrument Serif';src:url(../fonts/instr-i.woff2) format('woff2');font-style:normal}
body{margin:0}
</style>"""
async def main():
  pathlib.Path('render').mkdir(exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n,key in size.items():
      s=open(f'boards/{n}.html').read()
      s=re.sub(r'<script src="./support.js"></script>','',s)
      s=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>','',s)
      s=re.sub(r'/_blob/([a-f0-9]{32})',lambda m:f'../assets/{m.group(1)}.jpg',s)
      s=s.replace('<head>','<head>'+FF,1)
      s=re.sub(r'<script type="text/x-dc".*?</script>','',s,flags=re.S)
      open(f'render/{n}.html','w').write(s)
      bd=c[key+'.dc.html'];W,H=bd['w'],bd['h']
      pg=await b.new_page(viewport={'width':W,'height':H},device_scale_factor=1.5)
      await pg.goto(f'file:///home/claude/np/render/{n}.html');await pg.wait_for_timeout(900)
      await pg.screenshot(path=f'render/{n}.png',clip={'x':0,'y':0,'width':W,'height':H})
      await pg.close();print(n,W,H)
    await b.close()
asyncio.run(main())
