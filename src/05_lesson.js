/* ===== 레슨 엔진 ===== */
let L=null,cur={v:'home'},PAROK=false;
const PRAISE=['정답이에요!','멋져요!','잘했어요!','대단해요!','최고예요!','똑똑해요!','와, 정확해요!'];
const OOPS=['괜찮아, 같이 다시 보자!','아깝다! 거의 다 왔어','불빛이 잠깐 흐려졌어요','실수해도 괜찮아요!'];
const today=()=>dkey();
/* 화면에 보여 줄 연속 일수: 어제까지 이어졌거나 오늘 했으면 그대로, 하루 걸렀는데 보호권이 있으면 유지, 아니면 0 */
function effStreak(){const l=S.last;if(l===today()||l===dago(1))return S.streak;if(l===dago(2)&&S.ticket>0)return S.streak;return 0}
const minToday=()=>((S.hist[today()]||{}).m||0);
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;$('#app').appendChild(e);setTimeout(()=>e.remove(),2500)}
function modal(html){const m=document.createElement('div');m.className='modal';m.id='modal';m.innerHTML=`<div class="mbox">${html}</div>`;$('#app').appendChild(m)}
function closeModal(){const m=$('#modal');if(m)m.remove()}
function confetti(n=46){if(typeof RM==='function'&&RM())return;const f=document.createElement('div');f.className='fx cf';n=Math.round(n*.7);const shapes=[BSTAR,BDOT,BDIA,(c)=>`<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="6" y="2" width="12" height="20" rx="3" fill="${c}" stroke="#23264F" stroke-width="1.6"/></svg>`];
 f.innerHTML=Array.from({length:n},()=>{const sz=rint(11,19);return `<i style="left:${rnd(100)}%;width:${sz}px;height:${sz}px;animation-duration:${(1.6+Math.random()*1.4).toFixed(2)}s;animation-delay:${(Math.random()*.6).toFixed(2)}s">${pick(shapes)(pick(BCOL))}</i>`}).join('');$('#app').appendChild(f);setTimeout(()=>f.remove(),3600)}
const unitList=(s,b)=>ORDER[s][b];
const starsOf=id=>(S.units[id]||{}).s||0;
const unlocked=u=>u.i===0||starsOf(unitList(u.s,u.b)[u.i-1].id)>=1;
const totalStars=()=>Object.values(S.units).reduce((a,x)=>a+(x.s||0),0);
const lightStage=()=>{const t=totalStars();return t>=70?5:t>=40?4:t>=20?3:t>=8?2:t>=1?1:0};
const bossDone=s=>Object.keys(S.units).some(k=>k.startsWith(s+'.')&&k.endsWith('.boss')&&S.units[k].s>=1);
const freeUnit=(s,b)=>unitList(s,b).find(u=>unlocked(u)&&starsOf(u.id)<1);
/* ---------- 시작 ---------- */
function startUnit(id){const u=UNITS[id];if(!u)return;if(!unlocked(u)){toast('앞 단계를 먼저 클리어해요 🔒');return}
 const CAP=S.set.limit||(S.band==='a'?5:0);if(CAP&&minToday()>=CAP){modal(`<div style="font-size:60px">🌙</div><h2>오늘은 여기까지!</h2><p>오늘 정한 학습 시간 ${CAP}분을 다 채웠어요.<br>눈도 쉬고 내일 또 만나요.</p><button class="btn" data-act="closeModal">알겠어요</button>`);return}
 S.adapt=S.adapt||{};const tier=u.boss?0:(S.adapt[id]||0);L=mkLesson(u,makeLesson(u,tier));L.tier=tier;S.lastSubj=u.s;setQ();go('lesson')}
function mkLesson(u,qs){const lim=!YB(u.b);return {u,qs,idx:0,hearts:5,max:5,limited:lim,ok:0,first:0,base:qs.length,t0:Date.now(),fb:null,wrongCount:0,fresh:true,newbadges:[],tier:0,run:0}}
function adaptTier(dir){const nt=Math.max(-1,Math.min(1,L.tier+dir));if(nt===L.tier||L.u.boss)return;L.tier=nt;const k=L.idx+1,rest=L.qs.slice(k),ret=rest.filter(x=>x._r),fresh=rest.length-ret.length;
 if(fresh>0){const seen=new Set(L.qs.slice(0,k).map(x=>x.key)),nq=makeLesson(Object.assign({},L.u,{n:fresh+3}),nt).filter(x=>!seen.has(x.key)).slice(0,fresh);if(nq.length===fresh)L.qs=[...L.qs.slice(0,k),...nq,...ret]}
 setTimeout(()=>toast(dir>0?'잘하고 있어요! 조금 더 어려운 문제로 바꿨어요 🔥':'천천히 가요. 조금 쉬운 문제로 바꿨어요 🌱'),900)}
function setQ(){L.q=L.qs[L.idx];L.sel=-1;L.slots=[];L.entry='';L.mL=-1;L.mDone=[];L.mMiss=0;L.fb=null;L.fresh=true;L.tries=0;L.t=L.q.t;
 if(L.t==='match'){L.mR=shuffle(L.q.pairs.map((_,i)=>i));L.mLo=shuffle(L.q.pairs.map((_,i)=>i))}
 setTimeout(()=>{if(L&&L.q&&L.q.auto&&L.q.say)say(L.q.say,L.q.lang)},350)}
function startReview(){const d=S.srs.filter(x=>x.due<=today());if(!d.length){modal(`<div style="font-size:56px">🎉</div><h2>복습할 문제가 없어요</h2><p>틀린 문제가 생기면 여기서 다시 만나게 돼요.<br>대신 가볍게 연습해 볼까요?</p><button class="btn ok" data-act="practice">랜덤 연습하기</button><div style="height:10px"></div><button class="btn gh" data-act="closeModal">다음에 할게요</button>`);return}
 const qs=sample(d,8).map(x=>Object.assign(JSON.parse(JSON.stringify(x.q)),{_srs:1}));L=mkLesson({id:'review',t:'약점 복습',s:'ko',b:S.band,review:true,ic:'🔁'},qs);L.limited=false;setQ();go('lesson')}
function startPractice(){closeModal();const b=S.viewBand||S.band||'k',mix=[];for(const s of Object.keys(PATHS))for(const u of ORDER[s][b]){if(u.boss)continue;if(starsOf(u.id)>=1||u.i<2)if(u.gen!=='k_trace'&&u.gen!=='e_trace')mix.push([u.gen,u.p])}
 const u={id:'practice',t:'랜덤 연습',s:'ko',b,gen:'mix',mix,n:8,ic:'🎲',review:true};L=mkLesson(u,makeLesson(u));setQ();go('lesson')}
/* ---------- 렌더 ---------- */
function heartsH(){if(L.u.b==='a')return '<div class="hearts"></div>';if(!L.limited)return `<div class="hearts free" id="hearts"></div>`;return `<div class="hearts" id="hearts">${Array.from({length:L.max},(_,i)=>i<L.hearts?emi('❤️'):art('r_broken','a3 dead')).join('')}</div>`}
function lessonHTML(){const u=L.u,q=L.q,pct=Math.round(L.idx/L.qs.length*100);
 const boss=u.boss?`<div class="boss" id="bossbar"><div class="bm">${emi(u.ic)}</div><div style="flex:1"><div style="font-size:15px;margin-bottom:4px">${u.t}</div><div class="hp"><i id="hp" style="width:${Math.round((1-L.idx/L.qs.length)*100)}%"></i></div></div></div>`:'';
 const head=`<div class="lhead"><button class="x" data-act="quit" aria-label="나가기">✕</button><div class="prog"><i style="width:${pct}%"></i></div>${heartsH()}</div>`;
 return `${head}${boss}<div class="qwrap band-${u.b} ${L.fresh?'in':''}">${qHTML(q)}</div>`}
function qHTML(q){const sayB=q.say?`<button class="say" data-act="say" aria-label="다시 듣기">🔊</button>`:'';
 const stem=`<div class="qhead"><div class="qm" id="qm">${mascot(S.pet,{mood:q.passage?'read':(q.t==='order'||q.t==='trace')?'write':'think',pose:L.idx%3===0?'point':'chin',hat:S.hat})}</div><div class="stem ${q.stemcls||''}">${q.stem}</div></div>`;
 const bigH=q.big?`<div class="big ${q.bigcls||''}">${q.big}</div>`:'';
 const stage=(bigH||sayB||q.passage)?`<div class="stage">${q.passage?`<div class="passage">${esc(q.passage)}</div>`:''}${bigH}${sayB}</div>`:'';
 if(q.t==='choice'){const cc=q.cols===1?'c1':q.cols===3?'c3':q.cols===2?'':q.opts.length===2?'c1':'';
  const inst=YB(L.u.b)||L.u.b==='k';
  return `${stem}${stage}<div class="opts ${cc}">${q.opts.map((o,i)=>`<button class="opt ${L.sel===i?'sel':''}" data-act="opt" data-i="${i}">${EMAP[o]?`<span class="em">${emi(o)}</span>`:o}</button>`).join('')}</div>${inst?'':`<div style="height:16px"></div><button class="btn" data-act="check" ${L.sel<0?'disabled':''}>확인</button>`}`}
 if(q.t==='order'){const used=new Set(L.slots);return `${stem}${stage}<div class="slots">${L.slots.length?L.slots.map((ti,k)=>`<button class="tile" data-act="untile" data-i="${k}">${esc(q.tiles[ti])}</button>`).join(''):'<span class="mut">여기에 놓아요</span>'}</div><div class="bank">${q.tiles.map((t,i)=>`<button class="tile ${used.has(i)?'used':''}" data-act="tile" data-i="${i}">${esc(t)}</button>`).join('')}</div><button class="btn" data-act="check" ${L.slots.length===q.tiles.length?'':'disabled'}>확인</button>`}
 if(q.t==='num'){return `${stem}${stage}<div style="text-align:center"><div class="ans">${esc(L.entry)||'<span style="color:#CBD3EC">?</span>'}</div></div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="opt" data-act="key" data-k="${n}">${n}</button>`).join('')}<button class="opt" data-act="key" data-k="${q.dec?'.':'del'}" aria-label="${q.dec?'소수점':'지우기'}">${q.dec?'.':'⌫'}</button><button class="opt" data-act="key" data-k="0">0</button><button class="opt" data-act="key" data-k="${q.dec?'del':'ok'}" aria-label="${q.dec?'지우기':'확인'}">${q.dec?'⌫':'✔'}</button></div><button class="btn" data-act="check" ${L.entry?'':'disabled'}>확인</button>`}
 if(q.t==='match'){const P=q.pairs;return `${stem}<div class="pairs" style="margin-top:14px"><div class="col">${L.mLo.map(i=>`<button class="opt ${L.mDone.includes(i)?'right dim':''} ${L.mL===i?'sel':''}" data-act="mL" data-i="${i}">${(EMAP[P[i][0]]?emi(P[i][0]):esc(P[i][0]))}</button>`).join('')}</div><div class="col">${L.mR.map(i=>`<button class="opt ${L.mDone.includes(i)?'right dim':''}" data-act="mR" data-i="${i}">${(EMAP[P[i][1]]?emi(P[i][1]):esc(P[i][1]))}</button>`).join('')}</div></div>`}
 if(q.t==='trace'){return `${stem}<div class="cvw" id="cvw"><canvas id="cvg"></canvas><canvas id="cv"></canvas></div><div class="row" style="gap:12px"><button class="btn gh" data-act="clr">지우기</button><button class="btn ok" data-act="traceOk">다 썼어요</button></div>`}
 return stem}
/* ---------- 정답 처리 ---------- */
function answer(ok){if(L.fb)return;const q=L.q;L.fb={ok};
 if(!q._r&&!q._srs&&!L.u.boss&&!L.u.review&&!YB(L.u.b)){if(ok){L.run=L.run>0?L.run+1:1}else{L.run=L.run<0?L.run-1:-1}
  if(L.run>=3&&L.tier<1){adaptTier(1);L.run=0}else if(L.run<=-2&&L.tier>-1){adaptTier(-1);L.run=0}}
 if(q.goal)goalRec(q.goal,ok);S.tot.q++;const sj=S.subj[q.sub||L.u.s]||S.subj.ko;sj.q++;S.tags=S.tags||{};const tg=S.tags[q.tag||'기타']=S.tags[q.tag||'기타']||{q:0,ok:0};tg.q++;
 const h=S.hist[today()]=S.hist[today()]||{m:0,q:0,ok:0};h.q++;
 L.combo=ok?(L.combo||0)+1:0;if(ok){S.tot.ok++;sj.ok++;tg.ok++;h.ok++;L.ok++;if(!q._r&&!q._tr)L.first++;SFX.ok();buzz(15);srsUp(q,true);if(L.u.boss){hit()}}
 else{L.hearts=L.limited?L.hearts-1:L.hearts;L.wrongCount++;SFX.no();buzz([40,40,40]);srsAdd(q);if(!q._r&&!q._srs)L.qs.push(Object.assign({},q,{_r:1}));else if(q._srs){}
  const el=$('#hearts');if(el)el.innerHTML=Array.from({length:L.max},(_,i)=>i<L.hearts?emi('❤️'):art('r_broken','a3 dead')).join('')}
 if(q.t==='choice')document.querySelectorAll('.opt').forEach((b,i)=>{b.classList.remove('sel');if(i===q.ans)b.classList.add('right');else if(i===L.selSub&&!ok)b.classList.add('wrong');else b.classList.add('dim')});
 if(q.t==='num'||q.t==='order'||q.t==='match'||q.t==='trace')document.querySelectorAll('.btn').forEach(b=>b.setAttribute('disabled',''));
 if(q.say&&(ok||q.t==='order')){setTimeout(()=>say(q.say,q.lang),500)}
 const dead=!ok&&L.limited&&L.hearts<=0;L.fb.dead=dead;
 const f=document.createElement('div');f.className='fb '+(ok?'good':'bad');f.id='fb';f.setAttribute('role','status');f.setAttribute('aria-live','polite');
 const mood=ok?(L.combo>=3?'hooray':pick(['cheer','thumbs'])):'sad';const qm=$('#qm');if(qm)qm.innerHTML=mascot(S.pet,{mood,hat:S.hat});
 const head=ok?(L.combo>=5?`${L.combo}연속! 불빛이 활활!`:L.combo>=3?`${L.combo}연속 정답!`:pick(PRAISE)):pick(OOPS);
 let why=q.why||'';if(!ok&&q.t==='choice'&&!/^정답/.test(why))why=`정답: ${q.opts[q.ans].replace(/<[^>]+>/g,' ').trim()||''}${why?'<br>'+why:''}`;if(!ok&&q.t==='order')why=`정답: ${q.answer.join(q.joiner||'')}`;if(!ok&&q.t==='num')why=`정답: ${q.ans}${q.why?'<br>'+q.why:''}`;
 f.innerHTML=`<div class="row" style="gap:12px;align-items:flex-start"><div style="width:62px;flex:none">${mascot(S.pet,{mood,hat:S.hat,size:62})}</div><div style="flex:1"><h3>${head}${ok&&L.combo>=3?'<span class="combo">🔥 '+L.combo+'</span>':''}</h3><p>${why}</p></div></div><button class="btn ${ok?'ok':'no'}" data-act="next">${dead?'어떡하죠…':'계속하기'}</button>`;
 $('#app').appendChild(f);save();
 /* 틀렸을 때 정답 보기가 아래 창에 가려지면 보이는 곳까지 올려요 */
 if(!ok)requestAnimationFrame(()=>{const r=$('.opt.right'),v=$('#view');if(!r||!v)return;const fbTop=innerHeight-f.offsetHeight,/* 창이 아래에서 올라오는 중이라 최종 위치로 계산 */rb=r.getBoundingClientRect().bottom;
  if(rb>fbTop-8){const w=$('.qwrap');if(w){/* 흔들림 애니메이션(transform)과 겹치지 않게 translate 속성을 써요 */w.style.transition='translate .35s ease';w.style.translate=`0 ${-Math.round(rb-fbTop+16)}px`}}})}
function hit(){const b=$('#bossbar'),hp=$('#hp');SFX.hit();if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),450)}if(hp)hp.style.width=Math.max(0,Math.round((1-(L.idx+1)/L.qs.length)*100))+'%'}
const SRSD=[0,1,3,7,14];
function srsAdd(q){if(!q.key)return;const a=S.srs.find(x=>x.k===q.key);const clean=JSON.parse(JSON.stringify(q));delete clean._r;delete clean._srs;delete clean._tr;if(a){a.box=0;a.due=today();a.q=clean}else{S.srs.push({k:q.key,q:clean,box:0,due:today()});if(S.srs.length>40)S.srs.shift()}}
function srsUp(q,ok){const a=S.srs.find(x=>x.k===q.key);if(!a)return;if(!ok){a.box=0;a.due=today();return}if(!q._srs&&!q._r)return;a.box++;if(a.box>=SRSD.length){S.srs=S.srs.filter(x=>x!==a);return}const d=new Date();d.setDate(d.getDate()+SRSD[a.box]);a.due=dkey(d)}
function nextQ(){const dead=L.fb&&L.fb.dead;const f=$('#fb');if(f)f.remove();if(dead){failScreen();return}L.idx++;if(L.idx>=L.qs.length){finish();return}setQ();render()}
function failScreen(){modal(`<div style="width:110px;margin:0 auto">${mascot(S.pet,{mood:'sad',hat:S.hat})}</div><h2>하트가 모두 사라졌어요</h2><p>괜찮아요, 틀린 문제는 복습에 담아 뒀어요.<br>한 번 더 도전해 볼까요?</p><button class="btn ok" data-act="retryUnit">다시 도전</button><div style="height:10px"></div><button class="btn gh" data-act="leave">나가기</button>`)}
/* ---------- 마무리 ---------- */
function finish(){const u=L.u,secs=Math.min(1200,Math.round((Date.now()-L.t0)/1000)),acc=L.first/L.base,perfect=L.wrongCount===0;
 let stars=acc>=.9?3:acc>=.7?2:1;if(u.review)stars=0;
 const xp=L.ok*5+stars*10+(u.boss?30:0),pc=L.ok*2+stars*5+(u.boss?25:0)+(perfect?5:0);
 if(!u.review&&!u.boss&&u.id){S.adapt=S.adapt||{};S.adapt[u.id]=L.tier||0}
 const before=lvOf(S.xp);S.xp+=xp;S.pieces+=pc;const lvUp=lvOf(S.xp)>before;
 if(!u.review){const rec=S.units[u.id]=S.units[u.id]||{s:0,n:0};rec.s=Math.max(rec.s,stars);rec.n++}else S.day.rev++;
 const h=S.hist[today()]=S.hist[today()]||{m:0,q:0,ok:0};h.m=+(h.m+secs/60).toFixed(2);
 S.day.lessons++;S.day.ok+=L.ok;const pDone=planMark(u);if(pDone)setTimeout(()=>{toast('오늘의 학습 완료! 보너스 조각 +20 🎉');confetti(40)},1200);
 const td=today();if(S.last!==td){if(S.last===dago(1))S.streak++;else if(S.last===dago(2)&&S.ticket>0){S.ticket--;S.streak++}else S.streak=1;S.last=td}S.best=Math.max(S.best||0,S.streak);
 const nf=newFriends(),nb=newBadges({perfect});
 L.res={stars,xp,pc,lvUp,nf,nb,perfect,secs};save();SFX.win();go('result');setTimeout(()=>confetti(stars>=2||u.boss?60:30),200)}
function newFriends(){const o=[];const t=(id,c)=>{if(c&&!S.own.pets.includes(id)){S.own.pets.push(id);o.push(id)}};t('pi',bossDone('ma'));t('delta',bossDone('en'));t('sigma',(S.best||S.streak)>=7);t('omega',bossDone('ko')&&bossDone('ma')&&bossDone('en'));return o}
const BADGES=[['first','첫 걸음','👣','첫 레슨을 마쳤어요',()=>S.tot.q>0],['streak3','3일 불꽃','🔥','3일 연속 학습',()=>(S.best||S.streak)>=3],['streak7','7일 불꽃','🌟','7일 연속 학습',()=>(S.best||S.streak)>=7],['streak30','30일 전설','🌋','30일 연속 학습',()=>(S.best||S.streak)>=30],['ok100','정답 100','💯','정답 100개',()=>S.tot.ok>=100],['ok500','정답 500','🏆','정답 500개',()=>S.tot.ok>=500],['boss1','대장 사냥꾼','⚔️','대장을 처음 이겼어요',()=>bossDone('ko')||bossDone('ma')||bossDone('en')],['boss3','섬의 수호자','🛡️','세 지역 대장을 모두 이겼어요',()=>bossDone('ko')&&bossDone('ma')&&bossDone('en')],['perfect','완벽해요','✨','한 문제도 안 틀린 레슨',c=>c&&c.perfect],['all3','삼총사','🎒','세 과목을 모두 배웠어요',()=>S.subj.ko.q>0&&S.subj.ma.q>0&&S.subj.en.q>0],['hat','멋쟁이','🎩','모자를 샀어요',()=>S.own.hats.length>1],['lv5','레벨 5','⭐','레벨 5 달성',()=>lvOf(S.xp)>=5]];
function newBadges(c){const o=[];for(const b of BADGES){if(!S.badges[b[0]]&&b[4](c)){S.badges[b[0]]=today();o.push(b)}}return o}
/* ---------- 트레이싱 ---------- */
let TR=null;
function initTrace(){const q=L.q,w=$('#cvw'),cv=$('#cv'),gv=$('#cvg');if(!cv||!gv)return;const W=300,dpr=Math.min(2,window.devicePixelRatio||1);
 for(const c of [cv,gv]){c.width=W*dpr;c.height=W*dpr}
 const g=gv.getContext('2d'),c2=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);c2.setTransform(dpr,0,0,dpr,0,0);
 const font=`700 ${q.glyph.length>1?150:210}px Jua,'Noto Sans KR','Apple SD Gothic Neo',sans-serif`;
 const draw=(ctx,fill,stroke,lw)=>{ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';if(fill){ctx.fillStyle=fill;ctx.fillText(q.glyph,150,162)}if(stroke){ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.strokeText(q.glyph,150,162)}};
 g.fillStyle='#fff';g.fillRect(0,0,W,W);g.strokeStyle='#F0F3FB';g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();g.moveTo(0,150);g.lineTo(W,150);g.moveTo(150,0);g.lineTo(150,W);g.stroke();g.setLineDash([]);
 draw(g,'#E8EDFA','#C3CCE8',3);
 const mk=()=>{const o=document.createElement('canvas');o.width=o.height=W;return o};
 const mask=mk(),mc=mask.getContext('2d');draw(mc,'#000',null,0);const dil=mk(),dc=dil.getContext('2d');draw(dc,'#000','#000',34);
 const ink=mk(),ic=ink.getContext('2d');
 TR={mask:mc.getImageData(0,0,W,W).data,dil:dc.getImageData(0,0,W,W).data,ink,ic,c2,W,drawing:false,last:null,n:0};
 const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*W/r.height]};
 const stroke=(a,b)=>{for(const x of [c2,ic]){x.lineCap='round';x.lineJoin='round';x.lineWidth=22;x.strokeStyle=x===c2?'#FF7A6B':'#000';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);TR.drawing=true;TR.last=pos(e);stroke(TR.last,[TR.last[0]+.01,TR.last[1]]);TR.n++};
 cv.onpointermove=e=>{if(!TR.drawing)return;e.preventDefault();const p=pos(e);stroke(TR.last,p);TR.last=p;TR.n++};
 const up=()=>{TR.drawing=false};cv.onpointerup=up;cv.onpointercancel=up;cv.onpointerleave=up}
function clearTrace(){if(!TR)return;const dpr=Math.min(2,window.devicePixelRatio||1);TR.c2.save();TR.c2.setTransform(1,0,0,1,0,0);TR.c2.clearRect(0,0,TR.c2.canvas.width,TR.c2.canvas.height);TR.c2.restore();TR.ic.clearRect(0,0,TR.W,TR.W);TR.n=0}
function judgeTrace(){if(!TR||TR.n<3)return null;const d=TR.ic.getImageData(0,0,TR.W,TR.W).data;let tot=0,hit=0,ink=0,out=0;
 for(let i=0;i<TR.W*TR.W;i+=1){const a=TR.mask[i*4+3]>110,k=d[i*4+3]>110;if(a){tot++;if(k)hit++}if(k){ink++;if(TR.dil[i*4+3]<=30)out++}}
 return {cov:tot?hit/tot:0,spill:ink?out/ink:1}}
