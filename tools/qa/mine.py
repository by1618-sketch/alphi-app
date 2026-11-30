import asyncio,re
from playwright.async_api import async_playwright
async def m():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)))
  await pg.route('**/fonts/**',lambda r:r.abort())
  await pg.goto('file:///tmp/t/test2.html');await pg.wait_for_timeout(600)
  r=await pg.evaluate("""()=>{const T=window.__T,X=window.__X;X.S.mine={words:['서준','하윤','엄마','아빠','울산','초코','민']};
   const bad=[];for(const band of ['b','k','e12']){for(let i=0;i<400;i++){const q=T.GEN.k_mine({},band);if(!q)continue;
     if(q.t!=='choice'||!(q.ans>=0&&q.ans<q.opts.length))bad.push('ans '+q.stem);
     const s=new Set(q.opts.map(String));if(s.size!==q.opts.length)bad.push('dup '+q.stem+q.opts);
     if(/\\(|\\)/.test(q.stem+q.why))bad.push('josa '+q.stem+q.why);}}
   const L=T.makeLesson({id:'mine',gen:'k_mine',n:8,b:'k',review:true});
   return [bad.slice(0,8),L.length,L.slice(0,4).map(q=>q.stem.replace(/<[^>]+>/g,'')+' | '+q.opts.join('/')+' → '+q.why)]}""")
  print(r)
  # empty/too few
  await pg.evaluate("()=>{window.__X.S.mine={words:['서준']}}")
  print(await pg.evaluate("()=>{try{return window.__T.makeLesson({id:'mine',gen:'k_mine',n:8,b:'k',review:true}).length}catch(e){return 'ERR '+e.message}}"))
  print(errs);await b.close()
asyncio.run(m())
