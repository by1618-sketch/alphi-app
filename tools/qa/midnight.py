import asyncio
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page();errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)))
  await pg.route('**/fonts/**',lambda r:r.abort())
  await pg.goto('file:///tmp/t/test2.html');await pg.wait_for_timeout(600)
  r=await pg.evaluate("()=>{const X=window.__X;X.S.day={k:'2000-01-01',lessons:9,ok:9,rev:2,box:true};X.render();return [X.S.day.k===X.dkey(),X.S.day.lessons,X.S.day.box]}")
  print(r,errs);await b.close()
asyncio.run(m())
