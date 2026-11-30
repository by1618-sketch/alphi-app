import asyncio,json
from playwright.async_api import async_playwright
JS='''()=>{const T=window.__T,out={units:0,qs:0,bad:[],throws:[],dupOpts:[],ansOut:[],emptyStem:[],lens:{}};
for(const id in T.UNITS){const u=T.UNITS[id];out.units++;
 for(const tier of [-1,0,1]){let qs;try{qs=T.makeLesson(u,tier)}catch(e){out.throws.push(id+':'+tier+':'+e.message);continue}
  out.lens[id]=qs.length;
  for(let r=0;r<6;r++){try{qs=T.makeLesson(u,tier)}catch(e){out.throws.push(id+':'+e.message);break}
   for(const q of qs){out.qs++;
    if(!q||!q.t){out.bad.push(id+' noT');continue}
    if(!q.stem&&q.t!=='trace')out.emptyStem.push(id);
    if(q.t==='choice'){if(!(q.ans>=0&&q.ans<q.opts.length))out.ansOut.push(id+' '+q.stem);
      const s=new Set(q.opts.map(String));if(s.size!==q.opts.length)out.dupOpts.push(id+' | '+String(q.stem).replace(/<[^>]+>/g,'')+' | '+q.opts.join(','));}
    if(q.t==='num'&&(q.ans===undefined||q.ans===null||Number.isNaN(q.ans)))out.bad.push(id+' numNaN '+q.stem);
    if(q.t==='order'){const a=[...q.tiles].sort().join('|'),b=[...q.answer].sort().join('|');if(a!==b)out.bad.push(id+' orderMismatch '+q.stem)}
    if(!q.key)out.bad.push(id+' nokey')
 }}}}
const uniq=a=>[...new Set(a)];out.dupOpts=uniq(out.dupOpts).slice(0,15);out.bad=uniq(out.bad).slice(0,20);out.throws=uniq(out.throws).slice(0,20);out.ansOut=uniq(out.ansOut).slice(0,10);out.emptyStem=uniq(out.emptyStem).slice(0,10);
const short=Object.entries(out.lens).filter(([k,v])=>v<4).map(([k,v])=>k+':'+v);out.short=short.slice(0,15);delete out.lens;return out}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///tmp/t/test2.html');await pg.wait_for_timeout(800)
        r=await pg.evaluate(JS);print(json.dumps(r,ensure_ascii=False,indent=1));print(errs[:3])
        await b.close()
asyncio.run(main())
