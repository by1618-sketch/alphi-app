/* ===== 직접 조작 활동 화면 · 학습 목표 추천 · 성장 공간 ===== */
const qStem=q=>`<div class="qhead"><div class="qm" id="qm">${mascot(S.pet,{mood:'think',pose:L.idx%3===0?'point':'chin',hat:S.hat})}</div><div class="stem ${q.stemcls||''}">${q.stem}</div></div>`;
const sayBtn=q=>q.say?`<button class="say" data-act="say" aria-label="다시 듣기">🔊</button>`:'';
{const _q=qHTML;qHTML=function(q){
 if(q.t==='look')return `${qStem(q)}<div class="stage">${q.big}${sayBtn(q)}</div><div class="tip">👪 ${q.tip}</div><button class="btn ok" data-act="lookNext">다음</button>`;
 if(q.t==='sort'){const it=q.items[L.sI];
  return `${qStem(q)}<div class="sortprog">${q.items.map((_,i)=>`<i class="${i<L.sI?'on':''}"></i>`).join('')}</div><div class="sortstage">${it?`<div class="dragitem" data-i="${L.sI}" aria-label="끌어서 알맞은 곳에 놓아요">${it.l}</div>`:''}</div><div class="mut" style="text-align:center;margin-bottom:8px">끌어다 놓거나, 아래 칸을 눌러요</div><div class="bins">${q.bins.map((b,i)=>`<button class="bin b${i}" data-act="sortBin" data-b="${i}">${b}</button>`).join('')}</div>`}
 if(q.t==='basket'){const idx=[...Array(q.n).keys()],tray=idx.filter(i=>!L.bk.has(i)),inb=idx.filter(i=>L.bk.has(i)),it=i=>`<button class="bkit" data-act="bkTog" data-i="${i}" aria-label="물건">${emi(q.e)}</button>`;
  return `${qStem(q)}<div class="bktray">${tray.map(it).join('')||'<span class="mut">모두 옮겼어요</span>'}</div><div class="bkarrow">⬇️</div><div class="bkbox"><div class="bklab">🧺 바구니</div><div class="bkin">${inb.map(it).join('')||'<span class="mut">눌러서 옮겨요</span>'}</div></div><div style="height:12px"></div><button class="btn ok" data-act="bkOk">다 옮겼어요</button>`}
 if(q.t==='find'){const hint=L.fMiss>=3?q.cells.findIndex((c,i)=>c.t&&!L.fd.has(i)):-1;
  return `${qStem(q)}<div class="stage" style="min-height:0">${sayBtn(q)}</div><div class="fgrid">${q.cells.map((c,i)=>`<button class="fcell ${L.fd.has(i)?'on':''} ${i===hint?'hint':''}" data-act="fdTap" data-i="${i}">${c.l}</button>`).join('')}</div><div class="mut" style="text-align:center;margin-top:10px">찾은 것: ${L.fd.size}개</div>`}
 return _q(q)}}
{const _s=setQ;setQ=function(){_s();L.sI=0;L.sMiss=0;L.bk=new Set();L.fd=new Set();L.fMiss=0}}
{const _l=lessonHTML;lessonHTML=function(){const h=_l();return L.u.b==='a'?h.replace('<div class="qwrap','<div class="gnote">👪 보호자와 함께해요 · 짧게 하고 쉬어요</div><div class="qwrap'):h}}
Object.assign(ACT,{
lookNext(){if(L.fb)return;SFX.tap();answer(true)},
sortBin(d){if(L.fb)return;const q=L.q,it=q.items[L.sI];if(!it)return;const b=+d.b;
 if(it.b===b){SFX.coin();L.sI++;render();if(L.sI>=q.items.length)setTimeout(()=>answer(L.sMiss<=1),300)}
 else{L.sMiss++;SFX.no();const el=document.querySelector('.bin.b'+b);if(el){el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),450)}}},
bkTog(d){if(L.fb)return;SFX.tap();const i=+d.i;L.bk.has(i)?L.bk.delete(i):L.bk.add(i);render()},
bkOk(){if(L.fb)return;answer(L.bk.size===L.q.target)},
fdTap(d){if(L.fb)return;const q=L.q,i=+d.i;if(L.fd.has(i))return;
 if(q.cells[i].t){SFX.coin();L.fd.add(i);render();if(L.fd.size>=q.need)setTimeout(()=>answer(L.fMiss<=1),350)}
 else{L.fMiss++;SFX.no();const el=document.querySelectorAll('.fcell')[i];if(el){el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),450)}if(L.fMiss===3)render()}},
goalPractice(d){SFX.tap();startGoal(d.id)},
growOpen(){SFX.tap();go('grow')}
});
/* 끌어서 놓기 (손가락·마우스). 아래 칸을 눌러도 되므로 끌기가 어려운 아이도 쓸 수 있음 */
let DR=null;
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('.dragitem');if(!el||!L||L.fb)return;e.preventDefault();DR={el,x:e.clientX,y:e.clientY};el.classList.add('drag')});
document.addEventListener('pointermove',e=>{if(!DR)return;DR.el.style.transform=`translate(${e.clientX-DR.x}px,${e.clientY-DR.y}px) scale(1.1)`});
const endDrag=e=>{if(!DR)return;const d=DR;DR=null;d.el.classList.remove('drag');d.el.style.transform='';
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<24)return;const bin=(document.elementsFromPoint(e.clientX,e.clientY)||[]).find(n=>n.classList&&n.classList.contains('bin'));if(bin)ACT.sortBin({b:bin.dataset.b})};
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',()=>{if(DR){DR.el.classList.remove('drag');DR.el.style.transform='';DR=null}});

/* ---------- 학습 목표 기록 · 추천 ---------- */
function goalRec(id,ok){S.goals=S.goals||{};const g=S.goals[id]=S.goals[id]||{q:0,ok:0};g.q++;if(ok)g.ok++;if(g.q>=40){g.q=Math.round(g.q/2);g.ok=Math.round(g.ok/2)}}
const goalAcc=id=>{const g=(S.goals||{})[id];return g&&g.q?g.ok/g.q:null};
const goalWeak=b=>GOALS.filter(g=>goalEntries(g,b).length>=2&&((S.goals||{})[g.id]||{q:0}).q>=6&&goalAcc(g.id)<.7).sort((x,y)=>goalAcc(x.id)-goalAcc(y.id));
const goalStrong=()=>GOALS.filter(g=>((S.goals||{})[g.id]||{q:0}).q>=10&&goalAcc(g.id)>=.85);
function startGoal(id){const g=GOALBY[id],b=S.band||'k',cap=S.set.limit||(b==='a'?5:0);if(!g)return;
 if(cap&&minToday()>=cap){toast('오늘은 여기까지! 내일 또 만나요 🌙');return}
 const es=goalEntries(g,b).filter(e=>e[0]!=='k_trace'&&e[0]!=='e_trace');if(!es.length)return;
 const u={id:'goal:'+id,t:g.n+' 다른 놀이',s:g.s,b,gen:'mix',mix:es.map(e=>{const p=Object.assign({},e[1]);if(p.max)p.max=Math.min(p.max,BCAP[b]||100);return [e[0],p]}),n:8,ic:'🎯',review:true};
 L=mkLesson(u,makeLesson(u));setQ();go('lesson')}
function recCard(){const w=goalWeak(S.band||'k')[0];if(!w)return '';
 return `<div class="card rec"><div class="row"><span style="font-size:30px">🎯</span><div style="flex:1;margin-left:10px"><h3 style="margin:0">알파이의 추천</h3><div class="mut" style="margin-top:2px">'${w.n}'을(를) 다른 놀이로 다시 만나 볼까요?</div></div></div><div style="height:10px"></div><button class="btn ok sm" style="width:100%" data-act="goalPractice" data-id="${w.id}">다른 방법으로 놀기</button></div>`}
function goalsCard(){const b=S.band||'k',st=goalStrong(),wk=goalWeak(b),seen=GOALS.filter(g=>((S.goals||{})[g.id]||{q:0}).q>0);
 const row=(g,c)=>`<div class="rowkv"><span>${g.n}</span><span class="mut" style="color:${c}">${Math.round(goalAcc(g.id)*100)}% (${S.goals[g.id].q}문제)</span></div>`;
 return `<div class="card"><h3 style="margin-bottom:2px">학습 목표별 강점과 보충</h3><p class="mut" style="font-size:13px;margin-bottom:6px">같은 목표를 여러 활동(고르기·끌어 놓기·짝 잇기·찾기 등)으로 만난 결과예요.</p>
 <div style="font-weight:700;margin:6px 0 2px">잘하는 영역</div>${st.length?st.map(g=>row(g,'#1E8E5A')).join(''):'<div class="mut">아직 충분히 모이지 않았어요. 문제를 더 풀면 보여요.</div>'}
 <div style="font-weight:700;margin:10px 0 2px">어려워하는 영역</div>${wk.length?wk.map(g=>row(g,'#C2410C')).join('')+'<div class="mut" style="font-size:12px;margin-top:6px">홈 화면의 \'알파이의 추천\'에서 다른 활동으로 이어서 연습해요.</div>':'<div class="mut">지금은 뚜렷하게 어려워하는 영역이 없어요.</div>'}
 <div class="mut" style="font-size:12px;margin-top:8px">기록된 목표 ${seen.length}/${GOALS.length}개</div></div>`}
/* ---------- 성장 공간 ---------- */
const GSTAGES=[
 [0,'씨앗','🌰',[170,222,30]],[2,'새싹','🌱',[118,212,34]],[6,'꽃밭','🌷',[236,214,30]],[12,'큰 나무','🌳',[58,196,64]],[20,'오두막','🏡',[170,178,58]],
 [32,'마을','🏘️',[276,176,52]],[46,'열기구 하늘','🎈',[104,70,40]],[64,'우주 정거장','🚀',[272,56,46]]];
const growPts=()=>totalStars()+3*goalStrong().length;
const growStage=()=>{const p=growPts();let k=0;GSTAGES.forEach((s,i)=>{if(p>=s[0])k=i});return k};
function growScene(k){const night=k>=7,dusk=k===6;const sky=night?['#1B1F4E','#3A3F8F']:dusk?['#FFD9A8','#BFE3FF']:['#BFE3FF','#E8F7FF'];
 const items=GSTAGES.map((s,i)=>{const on=i<=k,[x,y,sz]=s[3];return `<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" style="opacity:${on?1:.18};filter:${on?'none':'grayscale(1)'}">${s[2]}</text>`}).join('');
 const stars=night?Array.from({length:14},(_,i)=>`<circle cx="${(i*53+20)%330}" cy="${(i*37)%110+8}" r="1.6" fill="#fff"/>`).join(''):'';
 return `<svg viewBox="0 0 340 250" style="width:100%;display:block;border-radius:22px" role="img" aria-label="성장 공간: ${GSTAGES[k][1]}"><defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="340" height="250" fill="url(#gsk)"/>${stars}<ellipse cx="170" cy="250" rx="260" ry="52" fill="${night?'#2F3B6B':'#8FD8A0'}"/><ellipse cx="170" cy="258" rx="260" ry="40" fill="${night?'#27315C':'#6CC784'}"/>${items}</svg>`}
VIEWS.grow=function(){const k=growStage(),p=growPts(),nx=GSTAGES[k+1];
 return `${HUD()}<h2 style="margin:4px 4px 8px">내 성장 공간 🌱</h2><div class="card" style="padding:10px">${growScene(k)}<div class="row" style="margin-top:10px"><h3 style="margin:0">${GSTAGES[k][2]} ${GSTAGES[k][1]}</h3><div class="sp"></div><span class="chip">${p}점</span></div>
 <div class="mut" style="margin-top:6px;line-height:1.5">${nx?`다음 모습 '${nx[1]}'까지 ${nx[0]-p}점 남았어요.`:'우주까지 왔어요! 이제 알파이가 마음껏 탐험해요.'}</div></div>
 <div class="card"><h3 style="margin-bottom:6px">공간은 이렇게 자라요</h3><p class="mut" style="line-height:1.55;margin:0">단원에서 별을 얻으면 1점, 같은 학습 목표를 여러 방법으로 풀어 익히면 목표 하나에 3점이 쌓여요. 그냥 많이 누른다고 자라지 않고, 실제로 배운 만큼 자라요. 오늘 정한 만큼만 하면 충분해요.</p></div>
 <div class="card"><h3 style="margin-bottom:8px">성장 단계</h3>${GSTAGES.map((s,i)=>`<div class="quest ${i<=k?'done':''}"><div class="qi">${i<=k?s[2]:'🔒'}</div><div style="flex:1">${s[1]}</div><span class="mut">${s[0]}점</span></div>`).join('')}</div>`};
function growCard(){const k=growStage();return `<button class="card growbtn" data-act="growOpen" style="width:100%;text-align:left;display:flex;align-items:center;gap:12px"><span style="font-size:34px">${GSTAGES[k][2]}</span><span style="flex:1"><b style="font-weight:400;font-size:18px">성장 공간 · ${GSTAGES[k][1]}</b><br><span class="mut">배운 만큼 자라는 나의 공간 보기</span></span><span style="font-size:22px">›</span></button>`}
{const _h=VIEWS.home;VIEWS.home=function(){return _h().replace('<div class="subs">',recCard()+growCard()+'<div class="subs">')}}

/* 새 활동을 영역별 대응표에도 추가 */
AREAS.ko[0][1].push('k_look_word','k_look_sound','k_look_body');AREAS.ko[1][1].push('k_story_order','k_cause');AREAS.ko[3][1].push('k_find_jamo','k_sort_cat','k_match_pic');
AREAS.ma[0][1].push('m_look_count','m_basket','m_match_num','m_find_num','m_find_obj','m_sort_num');AREAS.ma[1][1].push('m_sort_parity');
AREAS.en[0][1].push('e_look_color','e_look_animal','e_match_pic','e_find_letter','e_vowel','e_rhyme');AREAS.en[1][1].push('e_cvc','e_sort_cat');
BLAB.a='영아~2세(보호자와 함께)';

