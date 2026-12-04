/* ===== 화면 · 이벤트 ===== */
CH.pi.how='수의 바다 대장을 이기면 만나요';CH.delta.how='영어 언덕 대장을 이기면 만나요';CH.alphi.how='처음부터 함께해요';
const HATS=[['none','없음',0],['cap','나비넥타이',50],['ribbon','리본',40],['glasses','안경',60],['scarf','목도리',70],['phones','헤드폰',80],['star','별핀',100],['crown','왕관',120]];
const curBand=()=>S.viewBand||S.band||'k';
const HUD=()=>`<div class="hud"><div class="pill" title="연속 학습">${IC.fire}${effStreak()}</div><div class="pill" title="알파이 조각">${IC.piece}${S.pieces}</div><div class="sp"></div><div class="lv">Lv.${lvOf(S.xp)}</div></div>`;
const TABS=[['home','🏝️','섬'],['path','🗺️','모험'],['review','🔁','복습'],['friends','🎒','친구'],['parent','👪','부모']];
function weekStrip(){let h='';for(let i=6;i>=0;i--){const k=dago(i),d=new Date();d.setDate(d.getDate()-i);const on=(S.hist[k]||{}).q>0;h+=`<div style="text-align:center;flex:1"><div style="width:34px;height:34px;border-radius:50%;margin:0 auto 3px;display:grid;place-items:center;font-size:17px;background:${on?'linear-gradient(#FFD866,#FFB020)':'#EEF1FA'};box-shadow:${on?'0 3px 0 #D68E00':'none'}">${on?'🔥':''}</div><span class="mut" style="font-size:11px">${'일월화수목금토'[d.getDay()]}</span></div>`}return `<div class="row" style="gap:2px">${h}</div>`}
const VIEWS={
home(){const st=lightStage(),nm=S.name,u=freeUnit(S.lastSubj,curBand())||['ko','ma','en'].map(s=>freeUnit(s,curBand())).find(Boolean);
 const done=S.day.lessons>0,hr=new Date().getHours(),night=hr>=21||hr<6;const msg=night&&!done?`음냐… 졸려. ${josa(nm,'아','야')}, 짧게 하나만 하고 잘까?`:effStreak()>=3&&!done?`${effStreak()}일 연속이야! 오늘도 불꽃을 이어 가자!`:done?`${josa(nm,'아','야')}, 오늘도 해냈구나! 등대가 더 밝아졌어!`:`${josa(nm,'아','야')}, 같이 조각 모으러 갈까?`;
 const q=[['레슨 2개 하기','📚',S.day.lessons>=2,`${Math.min(2,S.day.lessons)}/2`],['정답 15개 맞히기','🎯',S.day.ok>=15,`${Math.min(15,S.day.ok)}/15`],['복습 1번 하기','🔁',S.day.rev>=1,`${Math.min(1,S.day.rev)}/1`]];const all=q.every(x=>x[2]);
 const sc=['ko','ma','en'].map(s=>{const l=unitList(s,curBand()),d=l.filter(x=>starsOf(x.id)>=1).length;return `<button class="sub s-${s}" data-act="goPath" data-s="${s}"><b>${SUBJ[s].e}</b><span>${SUBJ[s].n}</span><small>${d}/${l.length}</small></button>`}).join('');
 return `${HUD()}<div class="scene">${scene(st,{pet:S.pet,hat:S.hat,stage:stageOf(),mood:night&&!done?'sleepy':done?'love':'wave',pose:'wave',friend:S.own.pets.find(p=>p!==S.pet)})}<div class="hello">${msg}</div></div><div style="height:16px"></div>
${planCard()}
 ${!planItems().every(x=>x.done)?'':u?`<button class="btn yl" data-act="start" data-id="${u.id}" style="margin-bottom:16px;font-size:20px"><span style="font-size:26px">${emi(u.ic)}</span> ${u.boss?'보스전! ':'이어서 배우기 · '}${u.t}</button>`:`<button class="btn ok" data-act="goPath" data-s="${S.lastSubj}" style="margin-bottom:16px">🎉 이 반을 모두 클리어! 다른 반도 볼까요?</button>`}
 <div class="subs">${sc}</div>
 <div class="card"><div class="row"><h3>오늘의 퀘스트</h3><div class="sp"></div><span class="chip">${q.filter(x=>x[2]).length}/3</span></div><div style="height:6px"></div>${q.map(x=>`<div class="quest ${x[2]?'done':''}"><div class="qi">${x[2]?'✅':x[1]}</div><div style="flex:1">${x[0]}</div><span class="mut">${x[3]}</span></div>`).join('')}
  ${all?(S.day.box?`<div class="mut" style="text-align:center;padding-top:8px">🎁 오늘의 상자를 열었어요</div>`:`<div style="height:8px"></div><button class="btn ok sm" style="width:100%" data-act="box">🎁 오늘의 상자 열기</button>`):''}</div>
 <div class="card"><div class="row"><h3>이번 주</h3><div class="sp"></div><span class="mut">${effStreak()}일 연속</span></div><div style="height:8px"></div>${weekStrip()}${S.ticket?`<div class="mut" style="margin-top:8px">🎟️ 스트릭 보호권 ${S.ticket}장</div>`:''}</div>
 <div class="card"><div class="row"><span class="mut">Lv.${lvOf(S.xp)} → Lv.${lvOf(S.xp)+1}</span><div class="sp"></div><span class="mut">${S.xp}/${lvNeed(lvOf(S.xp))} XP</span></div><div class="bar b" style="margin-top:8px"><i style="width:${Math.min(100,Math.round((S.xp-lvNeed(lvOf(S.xp)-1))/(lvNeed(lvOf(S.xp))-lvNeed(lvOf(S.xp)-1))*100))}%"></i></div></div>`},
path(){const s=cur.s||S.lastSubj,b=curBand(),R=REGION[s],list=unitList(s,b),cs=`s-${s}`;const offs=[0,44,72,44,0,-44,-72,-44];
 return `${HUD()}<div class="seg">${['ko','ma','en'].map(x=>`<button class="s-${x} ${x===s?'on':''}" data-act="goPath" data-s="${x}">${SUBJ[x].n}</button>`).join('')}</div>
 <div class="bands">${BANDS.map(x=>`<button class="${x.id===b?'on':''}" data-act="band" data-b="${x.id}">${x.e} ${x.n}</button>`).join('')}</div>
 <div class="region ${cs}"><div class="big">${R.e}</div><div><b>${R.t} · ${bandOf(b).n}</b><span>${bandOf(b).d} — ${R.d}</span></div></div>
 ${list.some(u=>starsOf(u.id)<1)?`<button class="btn gh sm jumpb" data-act="jump" data-s="${s}" data-b="${b}">🚀 이미 알아요! 점프 테스트로 건너뛰기</button>`:''}
 <div class="pathw ${cs}">${list.map((u,i)=>{const lk=!unlocked(u),stz=starsOf(u.id),isCur=!lk&&stz<1;return `<div class="node ${lk?'lock':''} ${isCur?'cur':''} ${u.boss?'boss':''}" style="transform:translateX(${offs[i%8]}px)"><button class="nb" data-act="start" data-id="${u.id}" aria-label="${u.t}">${lk?emi('🔒'):emi(u.ic)}</button>${stz?`<div class="stars" style="bottom:auto;top:-12px">${[1,2,3].map(n=>n<=stz?emi('⭐'):`<span style="filter:grayscale(1);opacity:.35">${emi('⭐')}</span>`).join('')}</div>`:''}<div class="nt">${u.t}</div></div>`}).join('')}</div>`},
review(){const d=S.srs.filter(x=>x.due<=today()),tags={};S.srs.forEach(x=>{const t=x.q.tag||'기타';tags[t]=(tags[t]||0)+1});const top=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,6);
 return `${HUD()}<div class="card" style="text-align:center"><div style="width:130px;margin:0 auto">${mascot(S.pet,{mood:d.length?'think':'joy',hat:S.hat,bob:1})}</div><h2 style="margin-top:6px">${d.length?`복습할 문제 ${d.length}개`:'복습할 문제가 없어요'}</h2><p class="mut" style="margin:6px 0 14px">틀린 문제는 1일, 3일, 7일, 14일 뒤에 다시 만나요.<br>맞힐수록 간격이 늘어나서 오래 기억돼요.</p><button class="btn pp" data-act="review">🔁 ${d.length?'복습 시작':'복습 확인하기'}</button><div style="height:10px"></div><button class="btn gh" data-act="practice">🎲 랜덤 연습</button></div>
 ${top.length?`<div class="card"><h3 style="margin-bottom:8px">복습에 담긴 유형</h3>${top.map(t=>`<div class="rowkv"><span>${t[0]}</span><span class="chip">${t[1]}개</span></div>`).join('')}</div>`:''}`},
friends(){const own=S.own.pets;
 return `${HUD()}<h2 style="margin:4px 0 10px">알파이 친구들</h2><div class="grid5">${Object.keys(CH).map(k=>{const o=own.includes(k);return `<button class="fcard ${o?'':'lk'} ${S.pet===k?'cur':''}" data-act="pet" data-k="${k}"><div style="width:84px;margin:0 auto">${mascot(k,{mood:'happy',hat:S.pet===k?S.hat:'none',locked:!o,bob:S.pet===k})}</div><b>${o?CH[k].n:'???'}</b><small>${o?CH[k].d:CH[k].how}</small></button>`}).join('')}</div>
 <h2 style="margin:18px 0 10px">모자 가게</h2><div class="grid5">${HATS.map(h=>{const o=S.own.hats.includes(h[0]);return `<button class="hat ${S.hat===h[0]?'on':''}" data-act="hat" data-k="${h[0]}"><div style="display:grid;place-items:center">${mascot(S.pet,{hat:h[0],size:56})}</div><div>${h[1]}</div><div class="mut" style="font-size:12px">${o?(S.hat===h[0]?'착용 중':'착용하기'):h[2]+' 조각'}</div></button>`}).join('')}</div>
 <div class="card" style="margin-top:14px"><div class="row"><div style="font-size:34px">🎟️</div><div style="flex:1"><b style="font-weight:400;font-size:18px">스트릭 보호권</b><div class="mut">하루 쉬어도 연속 기록이 이어져요 (최대 2장)</div></div><button class="btn sm yl" data-act="buyTicket" style="width:auto">80</button></div></div>
 <h2 style="margin:18px 0 10px">칭호</h2><div class="grid5">${BADGES.map(b=>`<div class="bd ${S.badges[b[0]]?'':'lk'}"><i>${b[2]}</i><b style="font-weight:400">${b[1]}</b><span class="mut" style="font-size:11px">${b[3]}</span></div>`).join('')}</div>`},
parent(){if(!PAROK)return pinView();
 const days=Array.from({length:7},(_,i)=>{const k=dago(6-i),d=new Date();d.setDate(d.getDate()-(6-i));return [('일월화수목금토')[d.getDay()],(S.hist[k]||{}).m||0,(S.hist[k]||{}).q||0]}),mx=Math.max(10,...days.map(x=>x[1]));
 const acc=s=>S.subj[s].q?Math.round(S.subj[s].ok/S.subj[s].q*100):0;const td=S.hist[today()]||{m:0,q:0,ok:0};
 const weak=Object.entries(S.tags||{}).filter(x=>x[1].q>=4).map(x=>[x[0],Math.round(x[1].ok/x[1].q*100),x[1].q]).sort((a,b)=>a[1]-b[1]).slice(0,5);
 return `${HUD()}<h2 style="margin:4px 0 10px">${S.name} 학습 리포트</h2>
 <div class="card"><div class="rowkv"><span>학습 반</span><b style="font-weight:400">${bandOf(S.band).e} ${bandOf(S.band).n}</b></div><div class="rowkv"><span>오늘 학습</span><b style="font-weight:400">${Math.round(td.m)}분 · ${td.q}문제 · 정답률 ${td.q?Math.round(td.ok/td.q*100):0}%</b></div><div class="rowkv"><span>연속 학습</span><b style="font-weight:400">${effStreak()}일 (최고 ${S.best||effStreak()}일)</b></div><div class="rowkv"><span>누적 정답</span><b style="font-weight:400">${S.tot.ok} / ${S.tot.q}</b></div><div class="rowkv"><span>오늘의 학습 달성 (최근 7일)</span><b style="font-weight:400">${Array.from({length:7},(_,i)=>(S.hist[dago(i)]||{}).plan?1:0).reduce((a,b)=>a+b,0)}일</b></div><div class="rowkv"><span>빠르게 찍어서 틀린 문제 (오늘)</span><b style="font-weight:400">${td.fast||0}개</b></div><div class="rowkv"><span>복습 대기</span><b style="font-weight:400">${S.srs.filter(x=>x.due<=today()).length}개</b></div></div>
 <div class="card"><h3 style="margin-bottom:6px">최근 7일 학습 시간 (분)</h3><div class="chart">${days.map(d=>`<div><span>${Math.round(d[1])}</span><i style="height:${Math.round(d[1]/mx*80)}px"></i><span>${d[0]}</span></div>`).join('')}</div></div>
 <div class="card"><h3 style="margin-bottom:8px">과목별 정답률</h3>${['ko','ma','en'].map(s=>`<div class="rowkv"><span style="width:44px">${SUBJ[s].n}</span><div class="bar ${s==='ma'?'b':s==='en'?'g':''}" style="flex:1"><i style="width:${acc(s)}%"></i></div><span style="width:44px;text-align:right">${S.subj[s].q?acc(s)+'%':'-'}</span></div>`).join('')}</div>
 ${curCard()}
 ${goalsCard()}
 ${adaptCard()}
 <div class="card"><h3 style="margin-bottom:8px">보충하면 좋은 유형</h3>${weak.length?weak.map(w=>`<div class="rowkv"><span>${w[0]}</span><span class="mut">정답률 ${w[1]}% (${w[2]}문제)</span></div>`).join(''):'<div class="mut">문제를 더 풀면 약한 유형을 알려 드려요.</div>'}</div>
 ${backupCard()}
 <div class="card"><h3 style="margin-bottom:6px">설정</h3>
  <div class="rowkv"><span>효과음</span><button class="sw ${S.set.snd?'on':''}" data-act="tog" data-k="snd" aria-label="효과음"></button></div>
  <div class="rowkv"><span>소리 내어 읽어주기</span><button class="sw ${S.set.voice?'on':''}" data-act="tog" data-k="voice" aria-label="읽어주기"></button></div>
  ${(()=>{const v=voiceInfo();return `<div class="rowkv" style="align-items:flex-start"><span class="mut" style="font-size:13px;flex:1">${!v.ok?'이 기기는 음성 읽기를 지원하지 않아요.':v.n?`한국어 음성: ${esc(v.name||'기본')}`:'한국어 음성을 찾지 못했어요. 기기 설정에서 한국어 음성을 설치하면 소리가 나와요.'}</span><button class="btn gh sm" style="width:auto;padding:8px 14px" data-act="voiceTest">들어 보기</button></div>`})()}
  <div class="rowkv"><span>하루 학습 시간 제한</span><select class="inp" style="width:120px;padding:8px;font-size:16px" data-act="limit">${[0,10,15,20,30,45].map(n=>`<option value="${n}" ${S.set.limit===n?'selected':''}>${n?n+'분':'없음'}</option>`).join('')}</select></div>
  <div class="rowkv"><span>학습 반</span><select class="inp" style="width:140px;padding:8px;font-size:16px" data-act="setband">${BANDS.map(b=>`<option value="${b.id}" ${S.band===b.id?'selected':''}>${b.n}</option>`).join('')}</select></div>
  <div style="height:10px"></div><button class="btn gh sm" style="width:100%" data-act="pinChange">보호자 비밀번호 바꾸기</button><div style="height:10px"></div><button class="btn gh sm" style="width:100%" data-act="lockParent">보호자 화면 잠그기</button><div style="height:10px"></div><button class="btn no sm" style="width:100%" data-act="reset">학습 기록 모두 지우기</button></div><p class="mut" style="text-align:center;font-size:12px;margin:4px 0 8px">앱 버전 ${window.ALPHI_BUILD||'미리보기'}</p>`},
lesson(){return lessonHTML()},
result(){const r=L.res,u=L.u,cells=[[IC.piece,`+<span class="cnt" data-n="${r.pc}">0</span>`,'알파이 조각'],['✨',`+<span class="cnt" data-n="${r.xp}">0</span>`,'경험치 XP'],['⏱️',Math.max(1,Math.round(r.secs/60))+'분','학습 시간']];
 const nxt=!u.review&&unitList(u.s,u.b)[u.i+1];
 return `<div class="rwrap"><div class="rhero">${mascot(S.pet,{mood:u.boss||r.stars>=3?'trophy':r.stars>=2?'hooray':'happy',hat:S.hat})}</div>
 <h2>${u.boss?`${u.t}를 물리쳤어요!`:u.review?'복습 완료!':r.stars>=3?'완벽해요!':r.stars>=2?'잘했어요!':'레슨 완료!'}</h2>
 <div class="rsub">${u.review?'기억이 더 단단해졌어요':u.t}</div>
 ${u.review?'':`<div class="rstars">${[1,2,3].map(n=>`<span class="rs ${n<=r.stars?'on':''}">${emi('⭐')}</span>`).join('')}</div>`}
 <div class="rgrid">${cells.map(x=>`<div class="rcell"><i>${x[0]}</i><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>
 <div class="rnote">🎯 ${L.ok}문제 정답 · ${r.perfect?'한 번도 안 틀렸어요!':'틀린 것은 복습에 담았어요'}</div>
 ${r.lvUp?`<div class="chip" style="background:#EDE6FF;margin-bottom:6px">🎊 레벨 ${lvOf(S.xp)} 달성!</div>`:''}
 ${r.nf.map(k=>`<div class="chip" style="background:#FFF3D0;margin:2px">🐾 새 친구 ${CH[k].n}를 만났어요!</div>`).join('')}${r.nb.map(b=>`<div class="chip" style="background:#E5FAF0;margin:2px">${b[2]} ${b[1]} 칭호를 얻었어요!</div>`).join('')}
 <div style="flex:1"></div>${nxt&&unlocked(nxt)?`<button class="btn ok" data-act="start" data-id="${nxt.id}">${emi(nxt.ic)} 다음 · ${nxt.t}</button><div style="height:10px"></div>`:''}<button class="btn ${nxt&&unlocked(nxt)?'gh':''}" data-act="leave">${u.review?'돌아가기':'지도로 돌아가기'}</button></div>`},story(){const n=cur.n||0;const S4=[
  {art:scene(5,{pet:'alphi',mood:'joy'}),h:'바다 위 작은 섬, 알파이 섬',p:'이 섬에서는 글자가 반짝이고 숫자가 노래해요.<br>섬 한가운데엔 별빛 등대가 밤마다 길을 비춰 줬어요.'},
  {art:scene(0,{pet:'alphi',mood:'sad'}),h:'그런데 어느 밤, 불이 꺼졌어요',p:'심술쟁이 먹구름이 등대 불을 훅 불어 껐어요.<br>빛 조각은 한글 숲·수학 바다·영어 언덕으로 흩어졌어요.'},
  {art:`<div style="display:flex;gap:4px;align-items:flex-end;justify-content:center"><div style="width:44%">${mascot('alphi',{mood:'happy',pose:'wave'})}</div><div style="width:24%">${mascot('pi',{mood:'happy'})}</div><div style="width:24%">${mascot('delta',{mood:'happy'})}</div></div>`,h:'나는 알파이! 방금 알에서 깼어',p:'파이와 델타도 함께 있어. 우린 배운 만큼 자라나 봐!<br>같이 빛 조각을 모아서 등대를 다시 켜 줄래?'}];
 if(n<3){const s=S4[n];return `<div class="story"><div class="art">${s.art}</div><h2>${s.h}</h2><p>${s.p}</p><div class="dotsn">${[0,1,2,3].map(i=>`<i class="${i===n?'on':''}"></i>`).join('')}</div><button class="btn" data-act="storyNext" data-n="${n+1}">${n===2?'좋아, 같이 가자!':'다음'}</button></div>`}
 const nm=cur.name||'',bd=cur.band||'';
 return `<div class="story" style="overflow:auto;justify-content:flex-start"><div style="width:110px;margin:0 auto">${mascot('alphi',{mood:'happy',pose:'wave'})}</div><h2>너는 누구니?</h2><input class="inp" id="nm" maxlength="6" placeholder="이름을 알려 줘" value="${esc(nm)}" autocomplete="off" style="margin:4px 0 12px"><div class="mut" style="margin-bottom:8px;text-align:left">나에게 맞는 반을 골라요 (나중에 바꿀 수 있어요)</div>${BANDS.map(b=>`<button class="bandc ${bd===b.id?'sel':''}" data-act="pickBand" data-b="${b.id}"><span class="e">${b.e}</span><div><b>${b.n}</b><span>${b.d}</span></div></button>`).join('')}<div style="height:6px"></div><div class="dotsn"><i></i><i></i><i></i><i class="on"></i></div><button class="btn" data-act="begin" style="margin-bottom:12px">모험 시작!</button></div>`}
};
/* ---------- 렌더 루프 ---------- */
function render(){const v=cur.v,view=$('#view'),nonav=['lesson','result','story'].includes(v);
 view.innerHTML=VIEWS[v]();view.className=nonav?'nonav':'';if(v==='lesson'||v==='result'||v==='story')view.scrollTop=0;
 const tb=$('#tabs');tb.className='tabs'+(nonav?' hide':'');tb.innerHTML=TABS.map(t=>`<button class="tab ${cur.v===t[0]?'on':''}" data-act="tab" data-v="${t[0]}"><i>${t[1]}</i>${t[2]}</button>`).join('');
 if(v==='lesson'){if(L.q.t==='trace')initTrace();L.fresh=false}}
function go(v,o={}){cur=Object.assign({v},o);if(v!=='lesson'&&v!=='result'){const f=$('#fb');if(f)f.remove()}render()}
/* ---------- 이벤트 ---------- */
const ACT={
tab(d){SFX.tap();PAROK=d.v==='parent'?PAROK:false;go(d.v)},
goPath(d){SFX.tap();S.lastSubj=d.s;go('path',{s:d.s})},
band(d){SFX.tap();S.viewBand=d.b;save();go('path',{s:cur.s})},
start(d){SFX.tap();startUnit(d.id)},
closeModal(){closeModal()},
say(){say(L.q.say,L.q.lang)},
opt(d){const i=+d.i,q=L.q;if(L.fb)return;SFX.tap();L.selSub=i;if(YB(L.u.b)||L.u.b==='k'){answer(i===q.ans);return}L.sel=i;render()},
check(){if(L.fb)return;const q=L.q;if(q.t==='choice'){if(L.sel<0)return;answer(L.sel===q.ans)}else if(q.t==='order')answer(L.slots.map(i=>q.tiles[i]).join('|')===q.answer.join('|'));else if(q.t==='num'){const v=parseFloat(L.entry);answer(Math.abs(v-q.ans)<1e-6)}},
tile(d){if(L.fb)return;SFX.tap();const i=+d.i;if(L.slots.includes(i))return;L.slots.push(i);render();if(L.slots.length===L.q.tiles.length&&YB(L.u.b))ACT.check()},
untile(d){if(L.fb)return;SFX.tap();L.slots.splice(+d.i,1);render()},
key(d){if(L.fb)return;const k=d.k;SFX.tap();if(k==='del')L.entry=L.entry.slice(0,-1);else if(k==='ok'){ACT.check();return}else if(L.entry.length<7){if(k==='.'&&L.entry.includes('.'))return;L.entry+=k}render()},
mL(d){if(L.fb)return;const i=+d.i;if(L.mDone.includes(i))return;SFX.tap();L.mL=i;const q=L.q;if(!q.nosay)say(q.pairs[i][0],q.lang||'en-US');render()},
mR(d){if(L.fb||L.mL<0)return;const i=+d.i;if(L.mDone.includes(i))return;if(i===L.mL){L.mDone.push(i);L.mL=-1;SFX.coin();render();if(L.mDone.length===L.q.pairs.length)setTimeout(()=>answer(L.mMiss===0),350)}else{L.mMiss++;L.mL=-1;SFX.no();document.querySelectorAll('.pairs .opt').forEach(b=>{if(b.dataset.act==='mR'&&+b.dataset.i===i){b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),450)}});render()}},
clr(){clearTrace();SFX.tap()},
traceOk(){if(L.fb)return;const r=judgeTrace();if(!r){toast('먼저 따라 써 보세요 ✏️');return}if(r.cov>=.5&&r.spill<=.45){answer(true);return}L.tries++;if(L.tries>=2){L.q._tr=1;answer(true);return}toast(r.cov<.5?'조금 더 꼼꼼히 따라 써 볼까요?':'선 안쪽을 따라가 볼까요?');clearTrace();SFX.no()},
next(){nextQ()},
quit(){modal(`<h2>그만둘까요?</h2><p>지금 나가면 이번 레슨 기록은 저장되지 않아요.</p><button class="btn gh" data-act="closeModal">계속할래요</button><div style="height:10px"></div><button class="btn no" data-act="leave">나갈래요</button>`)},
leave(){closeModal();const f=$('#fb');if(f)f.remove();const u=L&&L.u;L=null;go(u&&!u.review?'path':'home',u&&!u.review?{s:u.s}:{})},
retryUnit(){closeModal();const u=L.u;if(u.review){L=null;go('home');return}L=mkLesson(u,makeLesson(u));setQ();go('lesson')},
review(){startReview()},practice(){startPractice()},
box(){if(S.day.box)return;S.day.box=true;const p=rint(25,60);S.pieces+=p;let ex='';if(rnd(10)===0&&S.ticket<2){S.ticket++;ex='<br>🎟️ 스트릭 보호권도 들어 있었어요!'}SFX.coin();confetti(30);save();modal(`<div style="font-size:64px">🎁</div><h2>상자 속에서…</h2><p style="font-size:20px;color:var(--ink)"><span style="display:inline-flex;width:26px;vertical-align:middle">${IC.piece}</span> 알파이 조각 ${p}개!${ex}</p><button class="btn ok" data-act="closeModal2">신나요!</button>`)},
closeModal2(){closeModal();render()},
pet(d){const k=d.k;if(!S.own.pets.includes(k)){toast(CH[k].how);return}SFX.tap();S.pet=k;save();render()},
hat(d){const k=d.k,h=HATS.find(x=>x[0]===k);if(S.own.hats.includes(k)){S.hat=k;SFX.tap();save();render();return}if(S.pieces<h[2]){toast(`조각이 ${h[2]-S.pieces}개 부족해요`);SFX.no();return}S.pieces-=h[2];S.own.hats.push(k);S.hat=k;SFX.coin();const nb=newBadges();save();render();toast(nb.length?`${nb[0][2]} ${nb[0][1]} 칭호를 얻었어요!`:`${h[1]} 구입 완료!`)},
buyTicket(){if(S.ticket>=2){toast('보호권은 최대 2장이에요');return}if(S.pieces<80){toast(`조각이 ${80-S.pieces}개 부족해요`);SFX.no();return}S.pieces-=80;S.ticket++;SFX.coin();save();render();toast('스트릭 보호권 +1 🎟️')},
pinKey(d){pinKey(d.k)},pinForgot(){PIN={step:'recover',buf:'',err:''};render()},pinBack(){PIN=null;render()},pinRecover(){pinRecover()},pinSaved(){PAROK=true;PIN=null;SFX.ok();render()},pinChange(){S.pin=null;PAROK=false;PIN=null;save();render()},pinWipe(){PAROK=false;try{localStorage.removeItem(KEY)}catch(e){}S=DEF();PIN=null;closeModal();go('story',{n:0})},pinWipeAsk(){modal(`<h2>처음부터 다시 시작할까요?</h2><p>비밀번호를 지우려면 학습 기록도 모두 지워져요.<br>미리 만들어 둔 백업 코드가 있으면 나중에 다시 불러올 수 있어요.</p><button class="btn no" data-act="pinWipe">모두 지우고 시작</button><div style="height:10px"></div><button class="btn gh" data-act="closeModal">취소</button>`)},
lockParent(){PAROK=false;go('home')},
tog(d){S.set[d.k]=!S.set[d.k];save();render()},
voiceTest(){const on=S.set.voice;S.set.voice=true;say('안녕! 나는 알파이야. 같이 공부하자!');setTimeout(()=>say('Hello! Let us learn together.','en-US'),2600);S.set.voice=on},
reset(){modal(`<h2>정말 지울까요?</h2><p>진행 상황, 친구, 모자, 조각이 모두 사라지고 처음부터 다시 시작해요. 되돌릴 수 없어요.</p><button class="btn gh" data-act="closeModal">취소</button><div style="height:10px"></div><button class="btn no" data-act="doReset">모두 지우기</button>`)},
doReset(){closeModal();try{localStorage.removeItem(KEY)}catch(e){}S=DEF();PAROK=false;go('story',{n:0})},
storyNext(d){SFX.tap();go('story',{n:+d.n})},
pickBand(d){const nm=$('#nm');cur.name=nm?nm.value:cur.name;cur.band=d.b;SFX.tap();render()},
begin(){const nm=($('#nm').value||'').trim();if(!nm){toast('이름을 알려 줘요 🙂');return}if(!/[가-힣A-Za-z]/.test(nm)||/[ㄱ-ㅎㅏ-ㅣ]/.test(nm)){toast('이름을 완성된 글자로 써 줘요 (예: 도윤)');return}if(!cur.band){toast('반을 골라 주세요');return}S.name=nm;delete S.fixName;S.band=cur.band;S.viewBand=cur.band;S.seen=true;if((cur.band==='b')&&!S.set.limit)S.set.limit=15;save();SFX.win();go('home');confetti(30)}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||t.tagName==='SELECT')return;const f=ACT[t.dataset.act];if(f){e.preventDefault();f(t.dataset,t,e)}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.act==='limit'){S.set.limit=+t.value;save();toast(S.set.limit?`하루 ${S.set.limit}분으로 정했어요`:'시간 제한을 껐어요')}if(t.dataset&&t.dataset.act==='setband'){S.band=t.value;S.viewBand=t.value;save();toast(`${bandOf(t.value).n}으로 바꿨어요`)}});
document.addEventListener('input',e=>{if(e.target.id==='nm')cur.name=e.target.value});
try{speechSynthesis&&speechSynthesis.getVoices()}catch(e){}
load();
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+Object.keys(ALIMG).map(k=>`<image id="al-${k}" width="320" height="360" href="${ALIMG[k]}"/>`).join('')+'</defs></svg><div id="app"><div id="view" tabindex="-1"></div><nav class="tabs hide" id="tabs" aria-label="메뉴"></nav></div>');
/* 첫 화면 그리기는 src/99_boot.js에서: 뒤 파일들이 화면·탭을 덮어쓴 다음에 그려야 옛 디자인이 잠깐 보이지 않아요 */
Object.assign(ACT,EXTRA_ACT);
window.__ALPHI_TEST={get S(){return S},go,ACT,startUnit,makeLesson,UNITS,GEN,get L(){return L},render,mascot,scene};
