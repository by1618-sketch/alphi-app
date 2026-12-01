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
 [32,'마을','🏘️',[276,176,52]],[46,'열기구 하늘','🎈',[104,70,40]],[64,'우주 탐험','🚀',[272,56,46]]];
const growPts=()=>totalStars()+3*goalStrong().length;
const growStage=()=>{const p=growPts();let k=0;GSTAGES.forEach((s,i)=>{if(p>=s[0])k=i});return k};
const OL='stroke="#23264F" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
const GART=[
 /*0 씨앗*/ ()=>`<g><ellipse cx="170" cy="214" rx="26" ry="9" fill="#9A6B43" ${OL}/><ellipse cx="170" cy="204" rx="11" ry="14" fill="#C98A4B" ${OL}/><path d="M166 198q3-6 6-2" fill="none" stroke="#FFE2B8" stroke-width="3" stroke-linecap="round"/></g>`,
 /*1 새싹*/ ()=>`<g><path d="M170 214V190" fill="none" ${OL}/><path d="M170 194q-22-2-24-20 20-2 24 20z" fill="#5DD28A" ${OL}/><path d="M170 190q22-2 24-20-20-2-24 20z" fill="#3DCB8B" ${OL}/></g>`,
 /*2 꽃밭*/ ()=>[[204,206,'#FF8FC0'],[228,212,'#FFD23F'],[252,205,'#FF6B6B']].map(([x,y,c])=>`<g><path d="M${x} ${y+10}V${y-8}" fill="none" ${OL}/><path d="M${x} ${y+2}q10-8 14-2" fill="#5DD28A" ${OL}/><g fill="${c}" ${OL}>${[0,72,144,216,288].map(a=>`<circle cx="${x+9*Math.cos(a*Math.PI/180)}" cy="${y-10+9*Math.sin(a*Math.PI/180)}" r="6"/>`).join('')}</g><circle cx="${x}" cy="${y-10}" r="5" fill="#FFF3A6" ${OL}/></g>`).join(''),
 /*3 큰 나무*/ ()=>`<g><path d="M308 214l-4-62h18l-4 62z" fill="#A0693F" ${OL}/><circle cx="292" cy="140" r="26" fill="#43C581" ${OL}/><circle cx="330" cy="138" r="24" fill="#3DCB8B" ${OL}/><circle cx="312" cy="112" r="28" fill="#5DD28A" ${OL}/><circle cx="304" cy="106" r="3" fill="#FF6B6B" ${OL}/><circle cx="326" cy="128" r="3" fill="#FF6B6B" ${OL}/></g>`,
 /*4 오두막*/ ()=>`<g><rect x="196" y="140" width="62" height="48" rx="4" fill="#FFF3D6" ${OL}/><path d="M188 142L227 108L266 142z" fill="#FF6B6B" ${OL}/><rect x="216" y="160" width="20" height="28" rx="3" fill="#8A5A3C" ${OL}/><rect x="203" y="150" width="11" height="11" rx="2" fill="#8EC9FF" ${OL}/><rect x="241" y="150" width="11" height="11" rx="2" fill="#8EC9FF" ${OL}/><rect x="240" y="110" width="9" height="18" fill="#C98A4B" ${OL}/></g>`,
 /*5 마을*/ ()=>`<g><rect x="14" y="160" width="36" height="30" rx="3" fill="#E1D4FF" ${OL}/><path d="M9 162L32 140L55 162z" fill="#7B58F2" ${OL}/><rect x="26" y="172" width="12" height="18" rx="2" fill="#8A5A3C" ${OL}/><rect x="56" y="168" width="30" height="24" rx="3" fill="#FFE0A8" ${OL}/><path d="M52 170L71 152L90 170z" fill="#3D8BFF" ${OL}/><rect x="66" y="178" width="10" height="14" rx="2" fill="#8A5A3C" ${OL}/><path d="M100 216q30-12 80-10" fill="none" stroke="#F5D58A" stroke-width="9" ${OL}/></g>`,
 /*6 열기구*/ ()=>`<g><path d="M130 84q-34-6-34-40a34 34 0 0 1 68 0q0 34-34 40z" fill="#FF6B6B" ${OL}/><path d="M130 84q-12-16-12-40a12 34 0 0 1 24 0q0 24-12 40z" fill="#FFD23F" ${OL}/><path d="M118 86l-4 12M142 86l4 12" fill="none" ${OL}/><rect x="114" y="98" width="32" height="18" rx="4" fill="#C98A4B" ${OL}/></g>`,
 /*7 우주*/ ()=>`<g><g transform="rotate(35 292 66)"><path d="M292 22q20 22 14 62h-28q-6-40 14-62z" fill="#fff" ${OL}/><path d="M278 84l-16 14 16-2zM306 84l16 14-16-2z" fill="#FF6B6B" ${OL}/><circle cx="292" cy="54" r="8" fill="#8EC9FF" ${OL}/><path d="M292 22q8 10 11 22h-22q3-12 11-22z" fill="#FF6B6B" ${OL}/><path d="M284 90q8 22 8 22t8-22z" fill="#FFD23F" ${OL}/></g><circle cx="52" cy="52" r="22" fill="#A58BFF" ${OL}/><ellipse cx="52" cy="52" rx="38" ry="9" fill="none" stroke="#23264F" stroke-width="3.5" transform="rotate(-18 52 52)"/></g>`];
function growScene(k){const night=k>=7,warm=k===6;
 const sky=night?['#232B6B','#6068BD']:warm?['#FFC9A0','#BFE3FF']:['#8EC9FF','#EAF6FF'];
 const stars=night?[[30,24],[80,92],[120,30],[170,70],[215,28],[250,100],[330,50],[345,110],[190,120],[60,130]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.8:2.6}" fill="#fff" opacity=".9"/>`).join(''):'';
 const sun=night?'':`<circle cx="318" cy="38" r="16" fill="#FFE27A" ${OL}/>`;
 const cloud=night?'':`<g fill="#fff" ${OL}><path d="M40 56q2-14 18-12 6-10 18-4 14 0 14 12-2 8-16 6-8 4-18 0-12 2-16-2z"/></g>`;
 const els=GART.map((f,i)=>{const on=i<=k;
  if(i===0&&k>=1)return '';if(i===1&&k>=2)return `<g>${f()}</g>`;
  return on?`<g>${f()}</g>`:`<g opacity=".22" style="filter:grayscale(1)">${f()}</g>`}).join('');
 const pet=mascot(S.pet,{mood:k>=3?'joy':'happy',stage:stageOf(),hat:S.hat,bob:true,at:'x="48" y="150" width="96" height="104"'});
 return `<svg viewBox="0 0 360 250" style="width:100%;display:block;border-radius:22px" role="img" aria-label="성장 공간: ${GSTAGES[k][1]}"><defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="ggr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?'#5A7AD6':'#8FE6A8'}"/><stop offset="1" stop-color="${night?'#3C57B0':'#4FC27E'}"/></linearGradient></defs><rect width="360" height="250" fill="url(#gsk)"/>${stars}${sun}${cloud}<path d="M-10 214Q90 168 180 176Q280 168 370 208V260H-10Z" fill="url(#ggr)" ${OL}/>${els}${pet}</svg>`}
VIEWS.grow=function(){const k=growStage(),p=growPts(),nx=GSTAGES[k+1];
 return `${HUD()}<h2 style="margin:4px 4px 8px">내 성장 공간 🌱</h2><div class="card" style="padding:10px">${growScene(k)}<div class="row" style="margin-top:10px"><h3 style="margin:0">${GSTAGES[k][2]} ${GSTAGES[k][1]}</h3><div class="sp"></div><span class="chip">${p}점</span></div>
 <div class="mut" style="margin-top:6px;line-height:1.5">${nx?`다음 모습 '${nx[1]}'까지 ${nx[0]-p}점 남았어요.`:'우주까지 왔어요! 이제 알파이가 마음껏 탐험해요.'}</div></div>
 <div class="card"><h3 style="margin-bottom:6px">공간은 이렇게 자라요</h3><p class="mut" style="line-height:1.55;margin:0">단원에서 별을 얻으면 1점, 같은 학습 목표를 여러 방법으로 풀어 익히면 목표 하나에 3점이 쌓여요. 그냥 많이 누른다고 자라지 않고, 실제로 배운 만큼 자라요. 오늘 정한 만큼만 하면 충분해요.</p></div>
 <div class="card"><h3 style="margin-bottom:8px">성장 단계</h3>${GSTAGES.map((s,i)=>`<div class="quest ${i<=k?'done':''}"><div class="qi">${i<=k?s[2]:'🔒'}</div><div style="flex:1">${s[1]}</div><span class="mut">${s[0]}점</span></div>`).join('')}</div>`};
function growCard(){const k=growStage();return `<button class="card growbtn" data-act="growOpen" style="width:100%;text-align:left;display:flex;align-items:center;gap:12px"><span style="font-size:34px">${GSTAGES[k][2]}</span><span style="flex:1"><b style="font-weight:400;font-size:18px">성장 공간 · ${GSTAGES[k][1]}</b><br><span class="mut">배운 만큼 자라는 나의 공간 보기</span></span><span style="font-size:22px">›</span></button>`}
VIEWS.home=function(){const st=lightStage(),nm=S.name,hr=new Date().getHours(),night=hr>=21||hr<6,done=S.day.lessons>0;
 const it=planItems(),nx=it.find(x=>!x.done),dn=it.filter(x=>x.done).length,all=!nx;
 const msg=night&&!done?`음냐… 졸려. ${josa(nm,'아','야')}, 짧게 하나만 하고 잘까?`:effStreak()>=3&&!done?`${effStreak()}일 연속이야! 오늘도 이어 가자!`:done?`${josa(nm,'아','야')}, 오늘도 해냈구나!`:`${josa(nm,'아','야')}, 같이 조각 모으러 갈까?`;
 const q=[S.day.lessons>=2,S.day.ok>=15,S.day.rev>=1],qall=q.every(Boolean),u=freeUnit(S.lastSubj,curBand())||['ko','ma','en'].map(x=>freeUnit(x,curBand())).find(Boolean);
 const cta=nx?(nx.rev?`<button class="btn yl cta" data-act="review"><span class="ci">🔁</span><span class="ct"><b>틀린 문제 다시 보기</b><small>${nx.due}문제 · 약 3분</small></span></button>`
  :`<button class="btn yl cta" data-act="start" data-id="${nx.id}"><span class="ci">${emi(nx.u.ic)}</span><span class="ct"><b>${nx.u.t}</b><small>${SUBJ[nx.u.s].n} · 약 ${nx.u.boss?6:4}분</small></span></button>`)
  :`<div class="card" style="text-align:center"><div style="font-size:40px">🌙</div><h3 style="margin:4px 0">오늘 학습을 모두 끝냈어요!</h3><div class="mut">내일 새 계획이 열려요. 더 하고 싶으면 아래에서 골라요.</div>${u?`<div style="height:10px"></div><button class="btn ok sm" style="width:100%" data-act="start" data-id="${u.id}">${emi(u.ic)} 이어서 · ${u.t}</button>`:''}</div>`;
 const sc=['ko','ma','en'].map(s=>{const l=unitList(s,curBand()),d=l.filter(x=>starsOf(x.id)>=1).length;return `<button class="sub s-${s}" data-act="goPath" data-s="${s}"><b>${SUBJ[s].e}</b><span>${SUBJ[s].n}</span><small>${d}/${l.length}</small></button>`}).join('');
 const quests=[['레슨 2개 하기','📚',q[0],`${Math.min(2,S.day.lessons)}/2`],['정답 15개 맞히기','🎯',q[1],`${Math.min(15,S.day.ok)}/15`],['복습 1번 하기','🔁',q[2],`${Math.min(1,S.day.rev)}/1`]];
 return `${HUD()}<div class="scene">${scene(st,{pet:S.pet,hat:S.hat,stage:stageOf(),mood:night&&!done?'sleepy':done?'love':'wave',pose:'wave',friend:S.own.pets.find(p=>p!==S.pet)})}<div class="hello">${msg}</div></div><div style="height:14px"></div>
 <div class="todayrow"><b>오늘의 학습</b><span class="dots3">${it.map(x=>`<i class="${x.done?'on':''}"></i>`).join('')}</span><span class="mut">${dn}/${it.length}</span></div>${cta}
 ${recCard()}<div class="subs">${sc}</div>${growCard()}
 ${qall&&!S.day.box?`<button class="btn ok sm" style="width:100%;margin-bottom:14px" data-act="box">🎁 오늘의 상자 열기</button>`:''}
 <details class="more"><summary>더 보기 · 오늘 할 일 전체, 퀘스트, 이번 주</summary>${planCard()}
 <div class="card"><div class="row"><h3>오늘의 퀘스트</h3><div class="sp"></div><span class="chip">${q.filter(Boolean).length}/3</span></div><div style="height:6px"></div>${quests.map(x=>`<div class="quest ${x[2]?'done':''}"><div class="qi">${x[2]?'✅':x[1]}</div><div style="flex:1">${x[0]}</div><span class="mut">${x[3]}</span></div>`).join('')}</div>
 <div class="card"><div class="row"><h3>이번 주</h3><div class="sp"></div><span class="mut">${effStreak()}일 연속</span></div><div style="height:8px"></div>${weekStrip()}${S.ticket?`<div class="mut" style="margin-top:8px">🎟️ 스트릭 보호권 ${S.ticket}장</div>`:''}</div>
 <div class="card"><div class="row"><span class="mut">Lv.${lvOf(S.xp)} → Lv.${lvOf(S.xp)+1}</span><div class="sp"></div><span class="mut">${S.xp}/${lvNeed(lvOf(S.xp))} XP</span></div><div class="bar b" style="margin-top:8px"><i style="width:${Math.min(100,Math.round((S.xp-lvNeed(lvOf(S.xp)-1))/(lvNeed(lvOf(S.xp))-lvNeed(lvOf(S.xp)-1))*100))}%"></i></div></div></details>`};

/* 배우기 카드: 새 활동 유형의 풀이 예시 */
{const _e=exampleHTML;exampleHTML=function(q){const wrap=(a,why)=>`<div class="lstem">${q.stem}</div><div class="lans"><span class="lk">이렇게</span><div class="lav">${a}</div></div>${why?`<div class="lwhy">💡 ${why}</div>`:''}`;
 if(q.t==='sort')return wrap(q.bins.map((b,i)=>`<b>${b}</b>: ${q.items.filter(x=>x.b===i).map(x=>x.l).join(' ')}`).join('<br>'),'물건을 끌어다 알맞은 칸에 놓아요.');
 if(q.t==='basket')return wrap(`<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center">${Array.from({length:q.target},()=>emi(q.e)).join('')}</div>`,`물건을 눌러서 바구니로 옮겨요. ${q.why||''}`);
 if(q.t==='find')return wrap(`${q.cells.filter(c=>c.t).slice(0,3).map(c=>c.l).join(' ')} …`,'같은 것을 모두 눌러서 찾아요. 틀리면 다시 찾아봐요.');
 if(q.t==='look')return wrap(q.big,q.tip);
 return _e(q)}}

/* 새 활동을 영역별 대응표에도 추가 */
AREAS.ko[0][1].push('k_look_word','k_look_sound','k_look_body');AREAS.ko[1][1].push('k_story_order','k_cause');AREAS.ko[3][1].push('k_find_jamo','k_sort_cat','k_match_pic');
AREAS.ma[0][1].push('m_look_count','m_basket','m_match_num','m_find_num','m_find_obj','m_sort_num');AREAS.ma[1][1].push('m_sort_parity');
AREAS.en[0][1].push('e_look_color','e_look_animal','e_match_pic','e_find_letter','e_vowel','e_rhyme');AREAS.en[1][1].push('e_cvc','e_sort_cat');
BLAB.a='영아~2세(보호자와 함께)';

