import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("Storage.prototype.setItem=function(){throw new Error('quota')}")
        await pg.goto('file:///tmp/t/test4.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{window.__X.save();window.__X.save()}");await pg.wait_for_timeout(900)
        print(await pg.evaluate("()=>document.querySelectorAll('.toast').length+' '+((document.querySelector('.toast')||{}).textContent||'')"),errs);await b.close()
asyncio.run(main())
