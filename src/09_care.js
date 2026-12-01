/* ===== 학습 품질 보완: 배우기 카드 · 다시 고르기 · 찍기 감지 · 쉬는 시간 · 점프 테스트 ===== */
const stripH=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
S.seenLearn=S.seenLearn||{};S.care=S.care||{};
/* 1) 배우기 카드: 새 단원을 처음 열면 풀이 예시를 먼저 보여 줌 */
function exampleQ(u){for(let g=0;g<20;g++){const q=GEN[u.gen](u.p||{},u.b);if(q&&q.t!=='trace')return q}return null}
function exampleHTML(q){let ans='';
 if(q.t==='choice')ans=q.opts[q.ans];else if(q.t==='num')ans=String(q.ans);else if(q.t==='order')ans=esc(q.answer.join(q.joiner||''));else if(q.t==='match')ans=q.pairs.map(p=>`${esc(p[0])} — ${esc(p[1])}`).join('<br>');
 const big=q.big?`<div class="big ${q.bigcls||''}" style="margin:6px auto 8px">${q.big}</div>`:'';
 const pas=q.passage?`<div class="passage" style="text-align:left;max-height:130px;overflow:auto">${esc(q.passage)}</div>`:'';
 return `<div class="lstem">${q.stem}</div>${pas}${big}<div class="lans"><span class="lk">정답</span><div class="lav">${EMAP[ans]?`<span class="em">${emi(ans)}</span>`:ans}</div></div>${q.why?`<div class="lwhy">💡 ${q.why}</div>`:''}`}
function learnCard(u,ex){window.__lc={u,q:ex};const sayText=stripH(ex.stem)+'. '+stripH(ex.why||'');
 modal(`<div class="learn"><div class="lhd"><div style="width:72px;flex:none">${mascot(S.pet,{mood:'read',hat:S.hat})}</div><div><small class="mut">${SUBJ[u.s].n} · 배우기</small><h2 style="margin:2px 0 0">${u.t}</h2></div></div>
 <p class="mut" style="margin:6px 0 10px">먼저 알파이가 푸는 걸 볼까요? 이렇게 풀어요!</p><div class="lex">${exampleHTML(ex)}</div>
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn gh sm" style="flex:1" data-act="lcSay">🔊 들어 보기</button><button class="btn gh sm" style="flex:1" data-act="lcMore">다른 예시</button></div>
 <div style="height:10px"></div><button class="btn ok" data-act="lcGo">알겠어요, 풀어 볼게요!</button></div>`);
 window.__lcSay=sayText;setTimeout(()=>{if($('.learn'))say(sayText)},300)}
{const _start=startUnit;startUnit=function(id,force){const u=UNITS[id];
  if(u&&!force&&!u.boss&&!u.review&&unlocked(u)&&!S.seenLearn[id]&&u.gen!=='mix'&&u.gen!=='k_trace'&&u.gen!=='e_trace'){const ex=exampleQ(u);if(ex){learnCard(u,ex);return}}
  _start(id)}}
/* 2) 어린 반: 처음 틀리면 정답을 바로 보여 주지 않고 한 번 더 고르게 함 */
{const _opt=ACT.opt;ACT.opt=function(d){const q=L&&L.q;if(!q||L.fb)return;const i=+d.i;
  if((YB(L.u.b)||L.u.b==='k')&&q.t==='choice'&&q.opts.length>=3&&i!==q.ans&&!q._miss){q._miss=1;q._r=1;L.combo=0;SFX.no();buzz(30);
   const b=document.querySelector(`.opts .opt[data-i="${i}"]`);if(b){b.classList.add('wrong');setTimeout(()=>{b.classList.remove('wrong');b.classList.add('dim')},420)}
   const qm=$('#qm');if(qm){qm.innerHTML=mascot(S.pet,{mood:'think',hat:S.hat});}
   toast('아깝다! 한 번 더 골라 볼까? 🤔');if(q.say)setTimeout(()=>say(q.say,q.lang),700);noteFast(false,q);return}
  _opt(d)}}
/* 3) 찍기 감지: 문제를 보자마자 연달아 틀리면 천천히 하자고 안내 */
{const _setQ=setQ;setQ=function(){_setQ();L.qT0=Date.now()}}
function noteFast(ok,q){const dt=Date.now()-(L.qT0||0),lim=(q.auto&&q.say?1600:0)+(q.passage?2500:900);const fast=dt<lim;
 if(fast&&!ok){L.fastWrong=(L.fastWrong||0)+1;const h=S.hist[today()]=S.hist[today()]||{m:0,q:0,ok:0};h.fast=(h.fast||0)+1}else if(!fast)L.fastWrong=0;
 if(L.fastWrong>=2){L.fastWrong=0;setTimeout(()=>{if(!$('#modal'))modal(`<div style="width:110px;margin:0 auto">${mascot(S.pet,{mood:'think',hat:S.hat})}</div><h2>천천히 해도 괜찮아요</h2><p>문제를 끝까지 ${q.say?'듣고':'읽고'} 골라 볼까요?<br>빨리 푸는 것보다 맞히는 게 더 멋져요!</p><button class="btn" data-act="closeModal">좋아요!</button>`)},1100)}}
{const _answer=answer;answer=function(ok){if(L.fb)return;const q=L.q;if(!q._miss||ok)noteFast(ok,q);_answer(ok)}}
/* 4) 쉬는 시간: 이어서 오래 하면 레슨이 끝난 뒤 눈 쉬기 안내 */
function careTick(){const now=Date.now(),c=S.care;if(!c.since||now-(c.last||0)>5*60000)c.since=now;c.last=now}
function breakDue(){const c=S.care,lim=S.band==='a'?5:(YB(S.band)||S.band==='k')?10:15;return c.since&&Date.now()-c.since>=lim*60000}
{const _s=startUnit;startUnit=function(id,f){careTick();_s(id,f)}}
{const _finish=finish;finish=function(){careTick();const u=L.u;_finish();
  if(u.jump)jumpResult(u);
  if(breakDue()){S.care.since=Date.now();save();setTimeout(breakModal,2600)}}}
function breakModal(){let n=20;modal(`<div style="width:110px;margin:0 auto">${mascot(S.pet,{mood:'sleepy',hat:S.hat})}</div><h2>잠깐 쉬어 가요 👀</h2><p>오래 집중했어요! 창밖 먼 곳을 바라보며<br>눈을 쉬고, 기지개를 쭉 펴 볼까요?</p><div class="brk" id="brk">${n}</div><button class="btn gh" id="brkbtn" data-act="closeModal" disabled>조금만 기다려요</button>`);
 const t=setInterval(()=>{n--;const e=$('#brk'),bt=$('#brkbtn');if(!e){clearInterval(t);return}e.textContent=n;if(n<=0){clearInterval(t);e.textContent='✨';if(bt){bt.removeAttribute('disabled');bt.textContent='다 쉬었어요!';bt.className='btn ok'}}},1000)}
/* 5) 점프 테스트: 이미 아는 내용이면 시험으로 건너뛰기 */
function jumpUnit(s,b){const list=unitList(s,b).filter(u=>!u.boss&&u.gen!=='k_trace'&&u.gen!=='e_trace');return {id:`jump.${s}.${b}`,s,b,t:`${SUBJ[s].n} 점프 테스트`,ic:'🚀',gen:'mix',mix:list.map(u=>[u.gen,u.p]),n:10,jump:true}}
function startJump(s,b){careTick();const u=jumpUnit(s,b);L=mkLesson(u,makeLesson(u));L.max=3;L.hearts=3;L.limited=true;setQ();go('lesson')}
function jumpResult(u){const acc=L.first/L.base;if(acc>=.8){let n=0;for(const x of unitList(u.s,u.b))if(starsOf(x.id)<1){S.units[x.id]={s:1,n:0};n++}save();setTimeout(()=>{modal(`<div style="font-size:60px">🚀</div><h2>점프 성공!</h2><p>${SUBJ[u.s].n} ${bandOf(u.b).n} 단원 ${n}개를 건너뛰었어요.<br>다음 반으로 넘어가 볼까요?</p><button class="btn ok" data-act="closeModal">좋아요</button>`)},1500)}
 else setTimeout(()=>toast(`정답률 ${Math.round(acc*100)}%예요. 80% 이상이면 건너뛸 수 있어요!`),1500)}
Object.assign(ACT,{
 lcGo(){const u=window.__lc&&window.__lc.u;if(!u)return;S.seenLearn[u.id]=1;save();closeModal();try{speechSynthesis.cancel()}catch(e){}startUnit(u.id,true)},
 lcMore(){const u=window.__lc&&window.__lc.u;if(!u)return;closeModal();const ex=exampleQ(u);if(ex)learnCard(u,ex)},
 lcSay(){if(window.__lcSay)say(window.__lcSay)},
 jump(d){const s=d.s,b=d.b;modal(`<div style="font-size:56px">🚀</div><h2>점프 테스트</h2><p>${SUBJ[s].n} ${bandOf(b).n} 문제 10개를 풀어요.<br>80% 이상 맞히면 이 반 단원을 건너뛸 수 있어요.<br><span class="mut">하트는 3개뿐이에요!</span></p><button class="btn yl" data-act="jumpGo" data-s="${s}" data-b="${b}">도전하기</button><div style="height:8px"></div><button class="btn gh" data-act="closeModal">다음에 할게요</button>`)},
 jumpGo(d){closeModal();startJump(d.s,d.b)},
 learnAgain(d){const u=UNITS[d.id];if(!u)return;const ex=exampleQ(u);if(ex)learnCard(u,ex)}
});

/* ===== 보호자 잠금: 보호자가 직접 정한 4자리 비밀번호 + 복구 코드 + 실패 시 잠금 ===== */
let PIN=null;
const h53=(str,seed=7)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)};
const pinHash=(v,salt)=>{let x=salt+':'+v;for(let i=0;i<500;i++)x=h53(x,i);return x};
const RC_CH='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function newRC(){let r='';for(let i=0;i<8;i++)r+=RC_CH[rnd(RC_CH.length)];return r}
function pinLockLeft(){const f=S.pinFail||{};return Math.max(0,Math.ceil(((f.until||0)-Date.now())/1000))}
function pinDots(n){return `<div class="pdots">${[0,1,2,3].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`}
function pinPad(dis){return `<div class="pad pinpad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="opt" data-act="pinKey" data-k="${n}" ${dis?'disabled':''}>${n}</button>`).join('')}<span></span><button class="opt" data-act="pinKey" data-k="0" ${dis?'disabled':''}>0</button><button class="opt" data-act="pinKey" data-k="del" ${dis?'disabled':''}>⌫</button></div>`}
function pinView(){const hud=HUD();
 if(PIN&&PIN.step==='saved')return `${hud}<div class="card" style="text-align:center"><div style="font-size:44px">🔑</div><h2>복구 코드를 적어 두세요</h2><p class="mut" style="margin:6px 0 12px">비밀번호를 잊었을 때 이 코드로 다시 열 수 있어요.<br>이 화면에서만 보여 드려요.</p><div class="big t" style="letter-spacing:4px;margin-bottom:14px">${PIN.rc}</div><button class="btn ok" data-act="pinSaved">적어 두었어요</button></div>`;
 if(PIN&&PIN.step==='recover')return `${hud}<div class="card" style="text-align:center"><div style="font-size:44px">🔑</div><h2>복구 코드 입력</h2><p class="mut" style="margin:6px 0 12px">처음 비밀번호를 만들 때 받은 8자리 코드예요.</p><input class="inp" id="rcin" maxlength="8" autocapitalize="characters" autocomplete="off" style="text-align:center;letter-spacing:3px;text-transform:uppercase" placeholder="코드 8자리"><p class="mut" style="color:#D63E3E;min-height:20px;margin:8px 0">${PIN.err||''}</p><button class="btn ok" data-act="pinRecover">확인</button><div style="height:8px"></div><button class="btn gh sm" data-act="pinBack">뒤로</button><div style="height:8px"></div><button class="btn gh sm" data-act="pinWipeAsk">코드도 잃어버렸어요</button></div>`;
 const mode=!S.pin?(PIN&&PIN.step==='confirm'?'confirm':'new'):'enter';PIN=PIN||{step:mode,buf:'',first:'',err:''};PIN.step=mode;
 const left=mode==='enter'?pinLockLeft():0;
 const title=mode==='new'?'보호자 비밀번호 만들기':mode==='confirm'?'한 번 더 입력해 주세요':'보호자 확인';
 const sub=mode==='new'?'아이가 모르는 숫자 4개를 정해 주세요.<br>설정·기록·백업은 이 비밀번호로 지켜요.':mode==='confirm'?'같은 숫자를 다시 눌러 주세요.':left?`너무 많이 틀렸어요. <b>${Math.floor(left/60)}분 ${left%60}초</b> 뒤에 다시 해 보세요.`:'비밀번호 4자리를 눌러 주세요.';
 return `${hud}<div class="card" style="text-align:center"><div style="font-size:44px">🔒</div><h2>${title}</h2><p class="mut" style="margin:6px 0 10px">${sub}</p>${pinDots(PIN.buf.length)}<p class="mut" style="color:#D63E3E;min-height:20px;margin:6px 0">${PIN.err||''}</p>${pinPad(!!left)}${mode==='enter'?`<button class="btn gh sm" style="margin-top:10px" data-act="pinForgot">비밀번호를 잊었어요</button>`:''}</div>`}
function pinKey(k){if(!PIN)PIN={step:S.pin?'enter':'new',buf:'',first:'',err:''};if(PIN.step==='enter'&&pinLockLeft())return;SFX.tap();
 if(k==='del'){PIN.buf=PIN.buf.slice(0,-1);PIN.err='';render();return}
 if(PIN.buf.length>=4)return;PIN.buf+=k;
 if(PIN.buf.length<4){render();return}
 const v=PIN.buf;
 if(PIN.step==='new'){PIN={step:'confirm',buf:'',first:v,err:''};render();return}
 if(PIN.step==='confirm'){if(v!==PIN.first){PIN={step:'new',buf:'',first:'',err:'두 번 입력한 숫자가 달라요. 다시 만들어 주세요.'};SFX.no();render();return}
  const salt=Math.random().toString(36).slice(2,10),rc=newRC();S.pin={s:salt,h:pinHash(v,salt),r:pinHash(rc,salt)};S.pinFail={n:0,until:0};save();PIN={step:'saved',rc};render();return}
 if(PIN.step==='enter'){const ok=pinHash(v,S.pin.s)===S.pin.h;
  if(ok){S.pinFail={n:0,until:0};save();PAROK=true;PIN=null;SFX.ok();render();return}
  const f=S.pinFail=S.pinFail||{n:0,until:0};f.n++;SFX.no();buzz(60);PIN.buf='';
  if(f.n>=5){f.until=Date.now()+Math.min(60,5*Math.pow(2,Math.floor(f.n/5)-1))*60000;PIN.err='';const t=setInterval(()=>{if(cur.v!=='parent'||PAROK||!S.pin||!PIN||PIN.step!=='enter'){clearInterval(t);return}if(!pinLockLeft()){clearInterval(t);PIN.buf='';PIN.err=''}render()},1000)}else PIN.err=`맞지 않아요. (${5-f.n}번 남았어요)`;
  save();render()}}
function pinRecover(){const el=$('#rcin');const v=((el&&el.value)||'').trim().toUpperCase();if(!S.pin){PIN=null;render();return}
 if(v.length===8&&pinHash(v,S.pin.s)===S.pin.r){S.pin=null;S.pinFail={n:0,until:0};save();PIN=null;toast('코드가 맞아요. 새 비밀번호를 만들어 주세요');render()}else{SFX.no();PIN.err='코드가 맞지 않아요.';render()}}

/* ===== 백업 알림: 기록이 쌓였는데 일주일 넘게 백업을 안 했으면 부모 탭에 점을 띄움 ===== */
const backupDue=()=>S.tot&&S.tot.q>=40&&(!S.bk||Date.now()-S.bk>7*864e5);
for(const k of ['bkCopy','bkFile']){const f=ACT[k];if(f)ACT[k]=function(){S.bk=Date.now();save();return f.apply(this,arguments)}}
{const _bc=backupCard;backupCard=function(){const due=backupDue(),days=S.bk?Math.floor((Date.now()-S.bk)/864e5):null;
  const note=due?`<div style="background:#FFF3D6;border-radius:14px;padding:10px 12px;margin-bottom:10px;font-size:13px;line-height:1.5">⚠️ ${days===null?'아직 백업한 적이 없어요.':`마지막 백업이 ${days}일 전이에요.`} 지금까지 푼 문제 ${S.tot.q}개의 기록이 이 기기에만 있어요.</div>`:'';
  return _bc().replace('<h3 style="margin-bottom:6px">기록 백업 · 옮기기</h3>','<h3 style="margin-bottom:6px">기록 백업 · 옮기기</h3>'+note)}}
{const _r=render;render=function(){_r();const b=document.querySelector('.tab[data-v="parent"]');if(b)b.classList.toggle('dot',!!backupDue())}}

/* ===== 알파이 별자리: 단원이 아니라 '기술(유형)' 단위로 내 실력을 별로 보여 줌 ===== */
let SKY=null;
function skyIndex(){if(SKY)return SKY;const m={};for(const id of Object.keys(UNITS)){const u=UNITS[id];if(u.boss||u.review||u.gen==='mix'||u.gen==='k_trace'||u.gen==='e_trace'||!GEN[u.gen])continue;
  for(let r=0;r<6;r++){let q;try{q=GEN[u.gen](u.p||{},u.b)}catch(e){q=null}if(!q||!q.tag)continue;const k=u.s+'|'+u.b+'|'+q.tag;if(!m[k])m[k]={s:u.s,b:u.b,tag:q.tag,i:u.i}}}
 SKY=m;return m}
function skyStars(s,b){return Object.values(skyIndex()).filter(x=>x.s===s&&x.b===b).sort((a,c)=>a.i-c.i)}
function starLevel(tag){const t=(S.tags||{})[tag];if(!t||t.q<3)return 0;const a=t.ok/t.q;return t.q>=15&&a>=.85?3:t.q>=8&&a>=.7?2:1}
function hashN(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)}
function starPath(cx,cy,r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return d+'Z'}
function constellation(s,b){const st=skyStars(s,b);if(!st.length)return '';const W=340,H=150,n=st.length,col={ko:'#FF8A7A',ma:'#6EA2FF',en:'#4FD79B'}[s];
 const pts=st.map((x,i)=>{const h=hashN(s+x.tag);return {x:22+(W-44)*(n===1?.5:i/(n-1)),y:30+((h%1000)/1000)*(H-70)+(i%2?8:0),t:x.tag,lv:starLevel(x.tag)}});
 const line=pts.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join('');
 const lit=pts.filter(p=>p.lv>0).length;
 const stars=pts.map(p=>{const r=[5,8,11,14][p.lv],f=p.lv?col:'none';return `<g data-act="starTip" data-t="${esc(p.t)}" style="cursor:pointer">${p.lv>=2?`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r+7}" fill="${col}" opacity="${p.lv===3?.35:.2}"/>`:''}<path d="${starPath(p.x,p.y,r)}" fill="${f}" stroke="${p.lv?'#fff':'#8E97C9'}" stroke-width="${p.lv?1.6:1.2}" stroke-linejoin="round" ${p.lv===3?'class="twk"':''}/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="18" fill="transparent"/></g>`}).join('');
 return `<div class="card sky"><div class="row"><h3>${SUBJ[s].n} 별자리</h3><div class="sp"></div><span class="chip">${lit}/${n}</span></div><svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;margin-top:6px;border-radius:18px;background:linear-gradient(180deg,#22275F,#3A3F86)" role="img" aria-label="${SUBJ[s].n} 별자리 ${lit}개 점등"><g fill="#fff" opacity=".6"><circle cx="30" cy="14" r="1"/><circle cx="120" cy="136" r="1.2"/><circle cx="210" cy="12" r="1"/><circle cx="300" cy="130" r="1.2"/><circle cx="330" cy="30" r="1"/></g><path d="${line}" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 5" opacity=".55"/>${stars}</svg></div>`}
VIEWS.sky=function(){const b=curBand();return `${HUD()}<h2 style="margin:4px 4px 2px">내 별자리 ✨</h2><p class="mut" style="margin:0 4px 10px;line-height:1.5">문제를 풀면 별이 켜져요. 별을 누르면 어떤 실력인지 알려 줘요.<br>${bandOf(b).e} ${bandOf(b).n} 기준</p>${['ko','ma','en'].map(s=>constellation(s,b)).join('')}<p class="mut" style="font-size:12px;margin:6px 4px 16px;line-height:1.5">별 단계: 희미한 별(아직) → 작은 별(연습 중) → 빛나는 별(70% 이상) → 반짝이는 별(15문제 이상, 85% 이상)</p><button class="btn gh" data-act="tab" data-v="home">돌아가기</button>`};
Object.assign(ACT,{goSky(){SFX.tap();go('sky')},starTip(d){const t=(S.tags||{})[d.t],lv=starLevel(d.t);toast(!t||!t.q?`${d.t}: 아직 안 해 봤어요`:`${d.t}: ${['','연습 중','빛나는 별','반짝이는 별'][lv]} · 정답률 ${Math.round(t.ok/t.q*100)}% (${t.q}문제)`)}});
{const _h=VIEWS.home;VIEWS.home=function(){const h=_h.apply(this,arguments),b=curBand(),tot=['ko','ma','en'].reduce((a,s)=>a+skyStars(s,b).length,0),lit=['ko','ma','en'].reduce((a,s)=>a+skyStars(s,b).filter(x=>starLevel(x.tag)>0).length,0);
  const card=`<button class="card skybtn" data-act="goSky" style="width:100%;text-align:left;display:flex;align-items:center;gap:12px"><span style="font-size:34px">✨</span><span style="flex:1"><b style="font-weight:400;font-size:18px;display:block">내 별자리</b><span class="mut">별 ${lit}/${tot}개가 켜졌어요</span></span><span class="mut">›</span></button>`;
  return h.replace('<div class="card"><div class="row"><h3>이번 주</h3>',card+'<div class="card"><div class="row"><h3>이번 주</h3>')}}

/* ===== 부모 대화 카드: 오늘 배운 것으로 부모가 아이에게 건넬 한마디 ===== */
{const _a=answer;answer=function(ok){const q=L&&L.q;if(L&&!L.fb&&q){if(!ok&&!L._w)L._w=q;if(ok&&!L._g&&!q._r&&!q._srs)L._g=q}_a(ok)}}
function talkSnap(q){if(!q)return null;let ans='';try{ans=q.t==='choice'?stripH(q.opts[q.ans]):q.t==='num'?String(q.ans):q.t==='order'?q.answer.join(q.joiner||''):''}catch(e){}
 const st=stripH((q.stem||'')+' '+(q.big||'')).slice(0,80);if(!st)return null;return {st,ans:ans.length<=24?ans:'',why:stripH(q.why).slice(0,90)}}
{const _f=finish;finish=function(){const u=L.u,g=L._g,w=L._w;_f();if(u&&!u.review&&!u.boss&&!u.jump&&u.id)S.talk={d:today(),s:u.s,t:u.t,g:talkSnap(g),w:talkSnap(w)};save()}}
const TALK={ko:[t=>`"${t}"에서 배운 낱말로 아이가 짧은 문장을 하나 만들어 보게 해 주세요.`,t=>`"${t}"에서 제일 재미있었던 낱말이 뭐였는지 물어봐 주세요.`,t=>`"${t}"와 관련된 말을 집 안에서 하나 찾아보게 해 주세요.`],
 ma:[t=>`"${t}" — "왜 그렇게 됐어?" 하고 풀이를 설명해 달라고 해 보세요. 가르쳐 보는 게 가장 좋은 복습이에요.`,t=>`"${t}"와 관련된 물건이나 상황을 집에서 하나 찾아 문제로 만들어 보게 해 주세요.`,t=>`"${t}"에서 아이가 낸 문제를 부모님이 일부러 틀려 보고, 아이가 고쳐 주게 해 보세요.`],
 en:[t=>`"${t}"에서 배운 말을 아이가 소리 내어 말해 보게 해 주세요. 맞든 틀리든 박수 한 번!`,t=>`"${t}"와 관련된 물건을 집에서 찾아 영어로 말해 보는 놀이를 해 보세요.`,t=>`오늘 배운 영어를 부모님께 가르쳐 달라고 부탁해 보세요. 아이가 선생님이 돼요.`]};
function talkCard(){const t=S.talk;if(!t||!TALK[t.s])return `<div class="card"><h3 style="margin-bottom:6px">오늘 아이와 나눌 이야기</h3><div class="mut" style="line-height:1.5">레슨을 하나 끝내면, 배운 내용으로 아이에게 건넬 한마디가 여기에 생겨요.</div></div>`;
 const arr=TALK[t.s],k=hashN(t.d+t.t)%arr.length,when=t.d===today()?'오늘':'최근';
 return `<div class="card"><h3 style="margin-bottom:6px">${when} 아이와 나눌 이야기</h3><div style="line-height:1.6;font-family:'Pretendard',sans-serif;font-weight:500">💬 ${arr[k](esc(t.t))}</div>${t.w?`<div class="mut" style="margin-top:10px;line-height:1.5">🤔 어려워한 문제: ${esc(t.w.st)}${t.w.ans?` (정답: ${esc(t.w.ans)})`:''}<br>같이 한 번 더 풀어 주세요.</div>`:''}${t.g&&!t.w?`<div class="mut" style="margin-top:10px;line-height:1.5">🌟 잘 푼 문제: ${esc(t.g.st)}${t.g.ans?` → ${esc(t.g.ans)}`:''}<br>"어떻게 풀었어?" 하고 물어봐 주세요.</div>`:''}<div class="mut" style="font-size:12px;margin-top:8px">${esc(t.t)} · ${SUBJ[t.s].n}</div></div>`}
{const _p=VIEWS.parent;VIEWS.parent=function(){const h=_p.apply(this,arguments);if(!PAROK)return h;const m='<div class="card"><h3 style="margin-bottom:8px">보충하면 좋은 유형</h3>';return h.includes(m)?h.replace(m,talkCard()+m):h}}

/* ===== 끝이 있는 하루: 오늘 목표를 채우면 알파이가 인사하고 앱이 스스로 마무리 ===== */
const dayGoalDone=()=>S.day&&S.day.lessons>=2&&S.day.ok>=15;
function dayEndModal(){S.day.shown=true;save();const n=S.day.lessons,ok=S.day.ok;
 modal(`<div style="width:120px;margin:0 auto">${mascot(S.pet,{mood:'sleepy',hat:S.hat})}</div><h2>오늘 목표 끝! 🎉</h2><p>레슨 ${n}개, 정답 ${ok}개를 해냈어요.<br>${effStreak()>1?`${effStreak()}일 연속 불꽃도 이어졌어요 🔥<br>`:''}쉬는 것도 공부의 일부예요. 내일 또 만나요!</p><button class="btn ok" data-act="dayBye">내일 또 만나요</button><div style="height:10px"></div><button class="btn gh" data-act="closeModal">조금 더 해 볼래요</button>`)}
Object.assign(ACT,{dayBye(){closeModal();toast('알파이도 쉬러 갈게요 💤')}});
{const _r=render;render=function(){_r();if(cur.v==='home'&&dayGoalDone()&&!S.day.shown&&!$('#modal'))setTimeout(()=>{if(cur.v==='home'&&!$('#modal')&&!S.day.shown)dayEndModal()},700)}}

/* 브라우저가 저장 공간을 임의로 지우지 않도록 '영구 저장'을 한 번 요청 */
{const _f2=finish;finish=function(){_f2();try{if(!S.persistAsked&&navigator.storage&&navigator.storage.persist){S.persistAsked=1;navigator.storage.persist().catch(()=>{});save()}}catch(e){}}}

/* 자정을 넘겨 켜 둔 경우: 하루 기록 초기화 */
{const roll=()=>{if(S.day.k!==dkey()){S.day={k:dkey(),lessons:0,ok:0,rev:0,box:false};save();return true}return false};
 const _r=render;render=function(){roll();_r()};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.day.k!==dkey()&&cur.v==='home')render()})}

/* ===== 우리 아이 세상: 부모가 가족·반려동물·동네의 이름(과 사진)을 넣으면 그걸로 문제가 만들어진다. 사진은 이 폰 안에만 저장 ===== */
const MINE_MAX=12,MINE_MIN=3,MINE_TYPES=['사람','동물','장소','물건'];
const mineItems=()=>{const m=S.mine||{},it=(m.items||[]).filter(x=>x&&/^[가-힣]{1,5}$/.test(x.n)),names=new Set(it.map(x=>x.n));return [...it,...(m.words||[]).filter(w=>/^[가-힣]{1,5}$/.test(w)&&!names.has(w)).map(n=>({n}))]};
const mineWords=()=>mineItems().map(x=>x.n);
const mineHas=()=>mineWords().length>=MINE_MIN;
const minePhoto=n=>{const x=mineItems().find(i=>i.n===n);return (x&&x.p)||''};
const phTag=n=>`<i class="mph" data-n="${n}"></i>`;
function fillPhotos(){document.querySelectorAll('.mph').forEach(el=>{const p=minePhoto(el.dataset.n);if(p)el.style.backgroundImage=`url(${p})`})}
{const _r=render;render=function(){_r();fillPhotos()}}
GEN.k_mine=function(p,b){const its=mineItems(),mw=its.map(x=>x.n),pad=sample(WORDS.map(x=>x[0]).filter(x=>!mw.includes(x)),6),pickOthers=(w,n,f)=>{const o=[...new Set([...sample(mw.filter(x=>x!==w&&f(x)),n),...pad.filter(f)])].filter(x=>x!==w);return o.slice(0,n)};
 const it=pick(its),w=it.n,nopt=YB(b)?2:3,photos=its.filter(x=>x.p),kinds=YB(b)?['first','hear','cnt']:['first','hear','cnt','head','last'];
 if(it.p){kinds.push('photo','photo','photo');if(photos.length>=2)kinds.push('who','who')}
 const types=[...new Set(its.filter(x=>x.t).map(x=>x.t))].filter(t=>its.filter(x=>x.t===t).length>=2);if(types.length>=2)kinds.push('sort');
 const kind=pick(kinds);
 if(kind==='sort'){const ts=sample(types,2),items=[];ts.forEach((t,bi)=>sample(its.filter(x=>x.t===t),3).forEach(x=>items.push({l:x.p?`${phTag(x.n)}<div style="font-size:15px;margin-top:4px">${x.n}</div>`:`<span style="font-size:30px">${x.n}</span>`,b:bi})));
  return sortQ('알맞은 곳으로 끌어다 놓아요',ts,items,{why:`${ts[0]}과(와) ${ts[1]}(으)로 나눴어요.`,key:'msort'+ts.join()+items.map(x=>x.l.length),tag:'우리 세상'})}
 if(kind==='photo'){const wr=pickOthers(w,nopt,()=>true);return C('이 사진은 누구(무엇)일까요?',w,wr,{big:phTag(w),say:'',why:`'${w}'이에요!`,tag:'우리 세상',key:'mp'+w})}
 if(kind==='who'){const wr=sample(photos.filter(x=>x.n!==w),Math.min(nopt,photos.length-1)).map(x=>phTag(x.n));return C(`'${w}'은(는) 어느 사진일까요?`,phTag(w),wr,{say:w,auto:1,why:`'${w}'이에요!`,tag:'우리 세상',key:'mw'+w})}
 if(kind==='first'){const ini=choOf(w[0]);const wr=pickOthers(w,nopt,x=>choOf(x[0])!==ini);if(wr.length<nopt)return null;return C(`'${ini}' 소리로 시작하는 낱말은?`,w,wr,{say:ini==='ㅇ'?'':w,why:`'${w}'은(는) '${ini}'으로 시작해요.`,tag:'우리 낱말',key:'mf'+w})}
 if(kind==='hear'){const wr=pickOthers(w,nopt,()=>true);return C('잘 듣고 알맞은 낱말을 찾아요',w,wr,{say:w,auto:1,why:`'${w}'이에요.`,tag:'우리 낱말',key:'mh'+w})}
 if(kind==='cnt'){const n=w.length;return Object.assign({t:'choice',stem:`'${w}'은(는) 몇 글자일까요?`,big:`<span style="font-size:1.4em">${w}</span>`,say:w,why:`'${w}'은(는) ${n}글자예요.`,tag:'우리 낱말',key:'mc'+w},optsOf(n,YB(b)?3:4,2,1))}
 if(kind==='head'){if(w.length<2)return null;const f=w[0],wr=sample([...new Set(mw.join('').split('').concat(pad.join('').split('')))].filter(c=>c!==f),nopt);return C(`'${w}'의 첫 글자는?`,f,wr,{say:w,why:`'${w}'의 첫 글자는 '${f}'이에요.`,tag:'우리 낱말',key:'mg'+w})}
 if(w.length<2)return null;const l=w[w.length-1],wr=sample([...new Set(mw.join('').split('').concat(pad.join('').split('')))].filter(c=>c!==l),nopt);return C(`'${w}'의 마지막 글자는?`,l,wr,{say:w,why:`'${w}'의 마지막 글자는 '${l}'이에요.`,tag:'우리 낱말',key:'ml'+w})};
{const f=GEN.k_mine;GEN.k_mine=function(){const q=f.apply(this,arguments);return q?fixDeep(q):q}}
function startMine(){if(!mineHas()){toast(`부모 화면에서 이름을 ${MINE_MIN}개 이상 넣어 주세요`);return}
 const b=S.viewBand||S.band||'k',u={id:'mine',t:'우리 아이 세상',s:'ko',b,gen:'k_mine',n:8,ic:'👪',review:true};L=mkLesson(u,makeLesson(u));L.limited=false;setQ();go('lesson')}
function mineCard(){const its=mineItems();return `<div class="card"><h3 style="margin-bottom:6px">우리 아이 세상 👪</h3><div class="mut" style="line-height:1.5;margin-bottom:10px">가족·반려동물·동네·좋아하는 것의 이름을 넣고 사진도 고를 수 있어요(이름은 한글 1~5글자, ${MINE_MIN}개 이상). 아이가 사진을 보고 이름을 찾고, 자기 세상의 이름으로 글자 공부를 해요. 이름과 사진은 <b>이 폰에만</b> 저장되고 밖으로 나가지 않아요.</div>
 <div class="minelist">${its.map(x=>`<div class="mchip">${x.p?`<i class="mph s" style="background-image:url(${x.p})"></i>`:'<i class="mph s e">✏️</i>'}<span>${x.n}${x.t?`<small>${x.t}</small>`:''}</span><button data-act="mineDel" data-w="${x.n}" aria-label="${x.n} 지우기">✕</button></div>`).join('')||'<span class="mut">아직 없어요</span>'}</div>
 ${its.length<MINE_MAX?`<div class="mform"><div style="display:flex;gap:8px"><input class="inp" id="mineIn" maxlength="5" placeholder="예: 서준" style="font-size:18px;padding:10px"><select class="inp" id="mineTy" style="width:92px;font-size:16px;padding:10px"><option value="">종류</option>${MINE_TYPES.map(t=>`<option>${t}</option>`).join('')}</select></div>
 <div style="display:flex;gap:8px;align-items:center;margin-top:8px"><label class="btn sm gh" style="margin:0;cursor:pointer;width:auto">📷 사진 고르기<input type="file" id="minePh" accept="image/*" hidden></label><i class="mph s prev" id="minePrev"></i><div class="sp"></div><button class="btn sm" data-act="mineAdd" style="flex:none">추가</button></div></div>`:`<div class="mut">최대 ${MINE_MAX}개예요</div>`}
 ${mineHas()?`<button class="btn sm ok" data-act="mineGo" style="margin-top:12px;width:100%">지금 해 보기</button>`:''}</div>`}
document.addEventListener('change',e=>{if(!e.target||e.target.id!=='minePh')return;const f=e.target.files&&e.target.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);
 img.onload=()=>{const c=document.createElement('canvas'),N=200,sz=Math.min(img.width,img.height);c.width=c.height=N;c.getContext('2d').drawImage(img,(img.width-sz)/2,(img.height-sz)/2,sz,sz,0,0,N,N);window.__minePh=c.toDataURL('image/jpeg',.72);URL.revokeObjectURL(url);const pv=$('#minePrev');if(pv){pv.style.backgroundImage=`url(${window.__minePh})`;pv.classList.add('on')}};
 img.onerror=()=>toast('사진을 열 수 없어요');img.src=url});
Object.assign(ACT,{mineAdd(){const el=$('#mineIn'),w=((el&&el.value)||'').trim(),ty=($('#mineTy')||{}).value||'';if(!/^[가-힣]{1,5}$/.test(w)){toast('이름은 한글 1~5글자로 넣어 주세요');return}S.mine=S.mine||{words:[]};S.mine.items=S.mine.items||[];if(mineWords().includes(w)){toast('이미 있는 이름이에요');return}if(mineWords().length>=MINE_MAX)return;
  const o={n:w};if(ty)o.t=ty;if(window.__minePh)o.p=window.__minePh;window.__minePh=null;S.mine.items.push(o);save();SFX.tap();render()},
 mineDel(d){S.mine=S.mine||{words:[]};S.mine.words=(S.mine.words||[]).filter(x=>x!==d.w);S.mine.items=(S.mine.items||[]).filter(x=>x.n!==d.w);save();render()},mineGo(){startMine()}});
{const _p=VIEWS.parent;VIEWS.parent=function(){const h=_p.apply(this,arguments);if(!PAROK)return h;const m='<div class="card"><h3 style="margin-bottom:8px">보충하면 좋은 유형</h3>';return h.includes(m)?h.replace(m,mineCard()+m):h}}
{const _h=VIEWS.home;VIEWS.home=function(){const h=_h.apply(this,arguments);if(!mineHas())return h;const card=`<button class="card skybtn" data-act="mineGo" style="width:100%;text-align:left;display:flex;align-items:center;gap:12px"><span style="font-size:34px">👪</span><span style="flex:1"><b style="font-weight:400;font-size:18px;display:block">우리 아이 세상</b><span class="mut">우리 가족과 동네로 놀아요</span></span><span class="mut">›</span></button>`;return h.replace('<button class="card skybtn"',card+'<button class="card skybtn"')}}

/* ===== 성취감: 지난번에 틀렸던 문제를 해냈을 때, 별이 밝아졌을 때 눈에 띄게 축하한다 ===== */
{const _a=answer;answer=function(ok){if(L.fb)return;const q=L.q,t=(q&&q.tag)||'기타',b=starLevel(t),retry=!!(ok&&q&&(q._r||q._srs));_a(ok);
  const a=starLevel(t);if(a>b){L._up=L._up||{};L._up[t]=a}if(retry)L._re=(L._re||0)+1;
  const h=$('#fb h3'),p=$('#fb p');
  if(h&&retry&&h.firstChild&&h.firstChild.nodeType===3)h.firstChild.nodeValue=q._srs?'지난번 어려웠던 문제를 해냈어요! 🏆':'아까 틀린 문제, 이번엔 해냈어요! 💪';
  if(p&&a>b)p.insertAdjacentHTML('afterbegin',`<b>✨ '${t}' 별이 ${['','켜졌어요','더 밝아졌어요','가장 밝게 반짝여요'][a]}!</b><br>`);
  if(retry){confetti(24);buzz([30,30,60])}else if(a>b)confetti(16)}}
{const _v=VIEWS.result;VIEWS.result=function(){const h=_v.apply(this,arguments),up=Object.keys((L&&L._up)||{}),re=(L&&L._re)||0;if(!up.length&&!re)return h;
  const chips=(re?`<div class="chip" style="background:#FFE9E0;margin:2px">💪 틀렸던 문제 ${re}개를 다시 해냈어요!</div>`:'')+up.map(t=>`<div class="chip" style="background:#FFF6CC;margin:2px">✨ '${t}' 별이 ${['','켜졌어요','더 밝아졌어요','가장 밝게 반짝여요'][L._up[t]]}</div>`).join('');
  return h.replace('<div style="flex:1"></div>',chips+'<div style="flex:1"></div>')}}

/* ===== 지난번보다 나아졌어요: 같은 단원을 다시 풀면 이전 기록과 비교해 보여 준다(떨어졌을 땐 말하지 않는다) ===== */
{const _f=finish;finish=function(){const u=L.u,id=!u.review&&u.id,rec=id&&S.units[id],prev=rec&&rec.n>0&&rec.a!=null?{a:rec.a,s:rec.s}:null,acc=Math.round(L.first/L.base*100),st=acc>=90?3:acc>=70?2:1;
  L._cmp=prev?{pa:prev.a,a:acc,ps:prev.s,s:Math.max(prev.s,st)}:null;_f();if(id&&S.units[id]){S.units[id].a=acc;save()}}}
{const _v=VIEWS.result;VIEWS.result=function(){const h=_v.apply(this,arguments),c=L&&L._cmp;if(!c)return h;let t='';
  if(c.a>c.pa)t=`📈 지난번 ${c.pa}%보다 ${c.a}%로 올랐어요! (+${c.a-c.pa})`;else if(c.a===100&&c.pa===100)t='💯 지난번에 이어 또 한 번도 안 틀렸어요!';
  const ex=c.s>c.ps?`⭐ 별이 ${c.ps}개에서 ${c.s}개로 늘었어요!`:'';
  const chips=(t?`<div class="chip" style="background:#E4F0FF;margin:2px">${t}</div>`:'')+(ex?`<div class="chip" style="background:#FFF6CC;margin:2px">${ex}</div>`:'');
  return chips?h.replace('<div style="flex:1"></div>',chips+'<div style="flex:1"></div>'):h}}
