import asyncio
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)))
  await pg.route('**/fonts/**',lambda r:r.abort())
  await pg.goto('file:///tmp/t/test2.html');await pg.wait_for_timeout(600)
  for prev,label in [(50,'up'),(100,'same100'),(None,'first')]:
   await pg.evaluate("""(prev)=>{const X=window.__X;X.S.name='하나';X.S.band='b';X.S.viewBand='b';X.S.seen=true;X.S.units={};X.S.set.limit=0;
    if(prev!==null)X.S.units['ko.b.0']={s:prev>=90?3:1,n:1,a:prev};X.startUnit('ko.b.0')}""",prev)
   
   try:
    await pg.click('text=알겠어요, 풀어 볼게요!',timeout=1500)
   except Exception: pass
   await pg.wait_for_timeout(300)
   r=await pg.evaluate("""()=>{const X=window.__X;const L=X.L;L.first=L.base;L.ok=L.base;X.finish();return [document.body.innerText.match(/📈[^\\n]*|💯[^\\n]*|⭐ 별이[^\\n]*/g),JSON.stringify(X.S.units['ko.b.0'])]}""")
   print(label,r)
  await pg.screenshot(path='/tmp/t/cmp.png');print(errs);await b.close()
asyncio.run(m())
