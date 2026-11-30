import asyncio
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)))
  await pg.route('**/fonts/**',lambda r:r.abort())
  await pg.goto('file:///tmp/t/test2.html');await pg.wait_for_timeout(600)
  r=await pg.evaluate("""()=>{const X=window.__X;X.S.name='하나';X.S.band='k';X.S.viewBand='k';X.S.seen=true;X.S.mine={words:['서준','하윤','엄마','아빠']};X.startMine();
   const L=X.L;L.q._r=1;L.q.tag='우리 낱말';X.S.tags={'우리 낱말':{q:2,ok:2}};X.answer(true);
   const h=document.querySelector('#fb h3').textContent,p=document.querySelector('#fb p').textContent;return [h,p,JSON.stringify(X.L._up),X.L._re]}""")
  print(r);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/t/ach1.png')
  await pg.evaluate("()=>{const X=window.__X;X.finish()}");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/t/ach2.png');print(errs);await b.close()
asyncio.run(m())
