/* ===== 움직임·연출 레이어 ===== */
const RM=()=>matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let LASTV='';
{const _render=render;render=function(){const prev=LASTV;_render();LASTV=cur.v;const view=$('#view');
  if(cur.v!==prev&&view){view.classList.remove('vin');void view.offsetWidth;view.classList.add('vin')}
  if(cur.v==='result'&&prev!=='result')resultFx()}}
// 보기 선택은 화면 전체를 다시 그리지 않고 표시만 바꿈
ACT.opt=function(d){const i=+d.i,q=L.q;if(L.fb)return;SFX.tap();L.selSub=i;if(L.u.b==='b'||L.u.b==='k'){answer(i===q.ans);return}
 L.sel=i;document.querySelectorAll('.opts .opt').forEach((b,k)=>{b.classList.toggle('sel',k===i);if(k===i){b.classList.remove('tapfx');void b.offsetWidth;b.classList.add('tapfx')}});
 const c=document.querySelector('[data-act=check]');if(c)c.removeAttribute('disabled')};
function burst(x,y,n=14,em=['✨','⭐','💛','🌟']){if(RM())return;const f=document.createElement('div');f.className='burst';f.style.left=x+'px';f.style.top=y+'px';
 f.innerHTML=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2+Math.random()*.4,r=60+Math.random()*60;return `<i style="--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r).toFixed(0)}px;font-size:${rint(14,24)}px;animation-delay:${(Math.random()*.08).toFixed(2)}s">${pick(em)}</i>`}).join('');
 document.body.appendChild(f);setTimeout(()=>f.remove(),900)}
function anchorEl(){const q=L.q;if(q.t==='choice'){const e=document.querySelector(`.opts .opt[data-i="${L.selSub}"]`);if(e)return e}
 return document.querySelector('.ans')||document.querySelector('.slots')||document.querySelector('.qwrap')}
{const _answer=answer;answer=function(ok){if(L.fb)return;const el=anchorEl(),r=el&&el.getBoundingClientRect();_answer(ok);
  const qm=$('#qm');if(qm){qm.classList.remove('hop','droop');void qm.offsetWidth;qm.classList.add(ok?'hop':'droop')}
  if(ok){if(r)burst(r.left+r.width/2,r.top+r.height/2,L.combo>=3?20:12,L.combo>=3?['🔥','✨','⭐']:undefined);
   const p=document.querySelector('.prog i');if(p){p.style.width=Math.round((L.idx+1)/L.qs.length*100)+'%';const pr=p.parentNode;pr.classList.remove('flash');void pr.offsetWidth;pr.classList.add('flash')}
   if(L.combo>=3&&!RM()){const c=document.createElement('div');c.className='combopop';c.textContent=`${L.combo} 콤보!`;document.body.appendChild(c);setTimeout(()=>c.remove(),1100)}}
  else{const w=document.querySelector('.qwrap');if(w){w.classList.remove('nope');void w.offsetWidth;w.classList.add('nope')}
   const h=$('#hearts');if(h&&L.limited){h.classList.remove('lose');void h.offsetWidth;h.classList.add('lose')}}}}
function countUp(el,to,ms=700){if(RM()){el.textContent=to;return}const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function resultFx(){const ss=document.querySelectorAll('.rstars .rs');ss.forEach((s,i)=>{if(s.classList.contains('on'))setTimeout(()=>{s.classList.add('pop');try{tone(660+i*220,.12,'triangle',.18)}catch(e){}},350+i*260)});
 document.querySelectorAll('.cnt').forEach((e,i)=>setTimeout(()=>countUp(e,+e.dataset.n),500+i*120))}
IC.fire=art('r_fire');IC.lock=art('r_lock');
