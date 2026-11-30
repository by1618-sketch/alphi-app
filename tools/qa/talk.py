import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':900},is_mobile=True);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///tmp/t/test4.html');await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{const X=window.__X;Object.assign(X.S,{name:'a',band:'e34',viewBand:'e34',seen:true,seenLearn:new Proxy({},{get:()=>1})});X.save();X.startUnit('ma.e34.0',true)}")
        # 1번 틀리고 나머지 맞힘
        for i in range(40):
            r=await pg.evaluate("""(i)=>{const X=window.__X,L=X.L;if(!L||document.querySelector('.result,.rstars'))return 'done';if(X.S.__x===undefined)X.S.__x=0;
              if(L.fb){X.nextQ();return 'next'}
              const q=L.q;const ok=!(L.wrongCount===0&&L.idx===1);X.answer(ok);return 'a'}""",i)
            if r=='done':break
            await pg.wait_for_timeout(30)
        print(await pg.evaluate("()=>JSON.stringify(window.__X.S.talk)"))
        await pg.evaluate("()=>{window.__X.setPAROK(true);window.__X.go('parent')}");await pg.wait_for_timeout(400)
        print(await pg.evaluate("()=>document.body.innerHTML.includes('아이와 나눌')"));t=await pg.inner_text('#view');print(t[:60]);import re;j=t.find('나눌');print(t[j-8:j+260])
        print(errs);await b.close()
asyncio.run(main())
