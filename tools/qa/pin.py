import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':800},is_mobile=True);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/fonts.g*',lambda r:r.abort())
        await pg.goto('file:///tmp/t/test4.html');await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{const X=window.__X;Object.assign(X.S,{name:'하윤',band:'k',seen:true});X.save();X.go('parent')}")
        async def keys(s):
            for c in s:
                await pg.click(f'button[data-act=pinKey][data-k="{c}"]');await pg.wait_for_timeout(40)
        async def txt():return (await pg.inner_text('#view'))[:90].replace('\n',' ')
        print('1',await txt())
        await keys('1234');print('2',await txt())
        await keys('1235');print('3 mismatch',await txt())
        await keys('1234');await keys('1234');print('4',await txt())
        rc=await pg.inner_text('.big');print('rc',rc)
        await pg.screenshot(path='/tmp/t/pin_rc.png')
        await pg.click('button[data-act=pinSaved]');print('5',await pg.evaluate("()=>window.__X.PAROK"))
        await pg.evaluate("()=>{window.__X.ACT.lockParent();window.__X.go('parent')}");await pg.wait_for_timeout(200)
        await keys('0000');print('6 wrong',await txt())
        for i in range(4):await keys('1111')
        print('7 locked',await txt());await pg.screenshot(path='/tmp/t/pin_lock.png')
        print('disabled',await pg.evaluate("()=>document.querySelector('.pinpad .opt').disabled"))
        print('S.pin saved',await pg.evaluate("()=>!!window.__X.S.pin"))
        # 복구
        await pg.evaluate("()=>{window.__X.S.pinFail={n:0,until:0};window.__X.ACT.pinBack&&0;}")
        await pg.evaluate("()=>{window.__X.ACT.pinForgot();}");await pg.wait_for_timeout(200)
        await pg.fill('#rcin','ZZZZZZZZ');await pg.click('button[data-act=pinRecover]');print('8',await txt())
        await pg.fill('#rcin',rc);await pg.click('button[data-act=pinRecover]');await pg.wait_for_timeout(200);print('9',await txt())
        await keys('4321');await keys('4321');await pg.click('button[data-act=pinSaved]');print('10',await pg.evaluate("()=>window.__X.PAROK"))
        await pg.evaluate("()=>window.__X.go('parent')");await pg.wait_for_timeout(200)
        print('settings has change btn',await pg.evaluate("()=>document.body.innerText.includes('비밀번호 바꾸기')"))
        print(errs[:3]);await b.close()
asyncio.run(main())
