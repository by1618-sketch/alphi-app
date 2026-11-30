import asyncio,re
from playwright.async_api import async_playwright
JS='''()=>{const T=window.__T;const all=new Set();const st=s=>String(s).replace(/<[^>]+>/g,' ');
const w=v=>{if(typeof v==='string')all.add(st(v));else if(Array.isArray(v))v.forEach(w);else if(v&&typeof v==='object')Object.values(v).forEach(w)};
for(const id in T.UNITS)for(let r=0;r<12;r++){try{T.makeLesson(T.UNITS[id],r%3-1).forEach(w)}catch(e){}}return [...all]}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///tmp/t/test2.html');await pg.wait_for_timeout(500)
        a=await pg.evaluate(JS);print(len(a))
        for pt in [r"5므로|\d므로",r"'[MN]'로",r"'[A-Z]'(이|으)?로 시작",r"\d 와 ",r"womanes|buss\b|haveing",r"'[^']*[가-힣]'이에요",r"를 \d+개 있어요",r"pizza\.$"]:
            m=[x for x in a if re.search(pt,x)];print(pt,len(m),m[:3])
        await b.close()
asyncio.run(main())
