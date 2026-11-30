/* ===== 확장 문제 생성기 ===== */
const money=n=>n.toLocaleString('ko-KR')+'원';
const tf=(H,M)=>M?`${H}시 ${M}분`:`${H}시`;
const h12=h=>((h-1)%12+12)%12+1;
const KDAY=['일요일','월요일','화요일','수요일','목요일','금요일','토요일'];
const WHW=['What','Who','Where','When','Why','How'];
Object.assign(GEN,{
/* ---- 한글 ---- */
k_odd(p,b){const cats=[...new Set(WORDS.map(w=>w[3]))].filter(c=>WORDS.filter(w=>w[3]===c).length>=4);const c=pick(cats),same=sample(WORDS.filter(w=>w[3]===c),3),odd=pick(WORDS.filter(w=>w[3]!==c)),o=shuffle([odd,...same]);
 return {t:'choice',stem:'종류가 다른 하나를 찾아요',opts:o.map(b==='b'?(x=>em(x[2])):wlab),ans:o.indexOf(odd),say:'',why:`나머지는 모두 ${c}이에요. '${odd[0]}'${jongOf(odd[0])?'은':'는'} ${odd[3]}이에요.`,tag:'분류',key:'odd'+odd[0]+c}},
k_last(){const w=pick(WORDS.filter(x=>x[0].length>=2)),lc=w[0][w[0].length-1];const wr=sample(WORDS.filter(x=>x[0][x[0].length-1]!==lc),3),o=shuffle([w,...wr]);
 return {t:'choice',stem:`끝 글자가 '${lc}'인 낱말은?`,opts:o.map(wlab),ans:o.indexOf(w),say:'',why:`'${w[0]}' → 마지막 글자: ${lc}`,tag:'끝소리',key:'last'+w[0]}},
k_syl_count(){const w=pick(WORDS),n=w[0].length;return Object.assign({t:'choice',stem:'이 낱말은 몇 글자일까요?',big:`${w[2]} <span style="font-size:.8em">${w[0]}</span>`,say:w[0],why:`'${w[0]}'${jongOf(w[0])?'은':'는'} ${n}글자예요.`,tag:'글자 수',key:'sc'+w[0]},optsOf(n,4,2,1))},
k_cho_quiz(p){const len=p.three?3:2,pool=WORDS.filter(x=>x[0].length===len),w=pick(pool),cho=s=>s.split('').map(choOf).join(''),c=cho(w[0]);const wr=sample(pool.filter(x=>cho(x[0])!==c),3),o=shuffle([w,...wr]);
 return {t:'choice',stem:'초성만 보고 알맞은 낱말을 찾아요',big:c,bigcls:'t',opts:o.map(x=>x[0]),ans:o.indexOf(w),cols:2,say:'',why:`${c} → ${w[0]} ${w[2]}`,tag:'초성',key:'cq'+w[0]}},
k_josa(p){const T=p.all?[['은','는'],['이','가'],['을','를'],['과','와']]:[['은','는'],['이','가']];const [a,b]=pick(T),n=pick(WORDS.filter(x=>x[0]!=='나무'))[0],has=jongOf(n)>0,r=has?a:b,wr=has?b:a;
 const F={'은':`${n}□ 어디에 있을까요?`,'이':`${n}□ 있어요.`,'을':`나는 ${n}□ 좋아해요.`,'과':`${n}□ 나무를 그렸어요.`}[a];
 return C('□에 알맞은 말을 골라요',r,[wr],{big:F,bigcls:'t',cols:2,why:`'${n}'${has?'은':'는'} 받침이 ${has?'있어서':'없어서'} '${r}'${jongOf(r)?'이':'가'} 맞아요.`,tag:'조사',key:'js'+n+a})},
k_vocab(p){const V=p&&p.lv===3?KVOC.slice(18):KVOC.slice(0,18),[w,m]=pick(V);if(rnd(2))return C(`'${w}'의 뜻은?`,m,sample(V.filter(x=>x[1]!==m).map(x=>x[1]),3),{cols:1,why:`${w}: ${m}`,tag:'낱말 뜻',key:'kv'+w});
 return C('뜻에 알맞은 낱말은?',w,sample(V.filter(x=>x[0]!==w).map(x=>x[0]),3),{big:m,bigcls:'t',cols:2,why:`${w}: ${m}`,tag:'낱말 뜻',key:'kw'+w})},
k_animal_sound(p,b){const A=[['강아지','🐶','멍멍'],['고양이','🐱','야옹'],['오리','🦆','꽥꽥'],['닭','🐔','꼬꼬댁'],['소','🐮','음메'],['돼지','🐷','꿀꿀'],['병아리','🐥','삐악삐악'],['개구리','🐸','개굴개굴']];const a=pick(A);return C('누구의 소리일까요?',a[2],sample(A.filter(x=>x!==a).map(x=>x[2]),b==='b'?2:3),{big:em(a[1]),say:a[2],auto:1,cols:1,why:`${a[0]}은(는) '${a[2]}' 해요.`,tag:'동물소리',key:'as'+a[0]})},
k_mimic(){const [s,r]=pick(MIMIC);return C('□에 알맞은 흉내 내는 말은?',r,sample(MIMIC.filter(x=>x[1]!==r).map(x=>x[1]),3),{big:s,bigcls:'st',cols:2,say:s.replace('□',r),why:s.replace('□',r),tag:'흉내말',key:'mm'+r})},
k_lit(p){const pas=pick(LIT_KO.filter(x=>x.lv===p.lv)),[q,r,w]=pick(pas.q);return C(q,r,w,{passage:pas.p,cols:1,say:'',why:`정답: ${r}`,tag:'문학 감상',key:'kl'+pas.p.slice(0,8)+q})},
k_read(p){const pas=pick(READ_KO.filter(x=>x.lv===p.lv)),[q,r,w]=pick(pas.q);return C(q,r,w,{passage:pas.p,cols:1,say:'',why:`정답: ${r}`,tag:'글 읽기',key:'kr'+q})},
/* ---- 수학 ---- */
m_parity(p){const n=rint(1,p.max);if(rnd(2))return C('이 수는 홀수일까요, 짝수일까요?',n%2?'홀수':'짝수',[n%2?'짝수':'홀수'],{big:String(n),cols:2,why:`${n} → ${n%2?'홀수':'짝수'}예요. 2개씩 짝지으면 ${n%2?'하나가 남아요':'남지 않아요'}.`,tag:'홀짝',key:'par'+n});
 const ev=rnd(2),right=rint(1,p.max);const r=ev?right+(right%2):right+(right%2?0:1),pool=[...Array(p.max).keys()].map(i=>i+1).filter(x=>x%2===(ev?1:0));const wr=sample(pool,3);
 return C(ev?'짝수는 어느 것일까요?':'홀수는 어느 것일까요?',String(r),wr.map(String),{cols:2,why:`${r} → ${ev?'짝수':'홀수'}예요.`,tag:'홀짝',key:'pr'+r+ev})},
m_cmp_expr(p){const mx=p.max,a=rint(2,mx-2),b=rint(1,mx-a),L=a+b;let c,d;if(rnd(3)===0){c=rint(1,L-1);d=L-c}else{c=rint(2,mx-2);d=rint(1,mx-c)}const R=c+d,sym=L>R?'＞':L<R?'＜':'＝';
 return C('○ 안에 알맞은 기호는?',sym,['＞','＜','＝'],{big:`${a} + ${b}  ○  ${c} + ${d}`,cols:3,why:`${a} + ${b} = ${L}, ${c} + ${d} = ${R}이니까 ${L} ${sym} ${R}`,tag:'식 비교',key:`ce${a}${b}${c}${d}`})},
m_money(p){if(p.lv===0){const n=rint(1,9),ans=n*100;const o=shuffle([...new Set([ans,ans+100,ans-100,ans+200].filter(v=>v>0))]).slice(0,4);if(!o.includes(ans))o[0]=ans;return {t:'choice',stem:`100원짜리 동전 ${n}개는 모두 얼마일까요?`,big:Array.from({length:n},()=>'🪙').join(''),opts:o.map(money),ans:o.indexOf(ans),why:`100 × ${n} = ${ans}원`,tag:'돈',key:'mn0'+n}}
 if(p.lv===1){const a=rint(1,4),b=rint(1,5),c=rint(0,3),ans=500*a+100*b+50*c;return {t:'num',stem:`500원 ${a}개, 100원 ${b}개${c?`, 50원 ${c}개`:''}는 모두 몇 원일까요?`,big:'',ans,why:`${500*a} + ${100*b}${c?` + ${50*c}`:''} = ${ans}원`,tag:'돈',key:`mn1${a}${b}${c}`}}
 const price=rint(2,19)*100+pick([0,0,50]),paid=pick([1000,2000,5000,10000].filter(x=>x>price)),ans=paid-price;return {t:'num',stem:`${money(price)}짜리 물건을 사고 ${money(paid)}을 냈어요. 거스름돈은 몇 원일까요?`,big:'',ans,why:`${paid} − ${price} = ${ans}원`,tag:'돈',key:`mn2${price}${paid}`}},
m_elapsed(){const h=rint(1,12),m=pick([0,5,10,15,20,25,30,35,40,45,50,55]);if(rnd(2)){const d=pick([10,15,20,25,30,40,45,50,55,70,80,90,100,110,130]),t=h*60+m+d,H=h12(Math.floor(t/60)),M=t%60,ans=tf(H,M);
  const wr=sample([tf(H,(M+10)%60),tf(h12(H+1),M),tf(h12(H-1),M),tf(H,(M+50)%60)],3);return C(`${tf(h,m)}에서 ${d}분 후는 몇 시 몇 분일까요?`,ans,wr,{cols:2,why:`${tf(h,m)} + ${d}분 = ${ans}`,tag:'시간 계산',key:`el${h}${m}${d}`})}
 const dh=rint(1,4),dm=pick([10,15,20,30,40,45,50]),t=h*60+m+dh*60+dm,H=h12(Math.floor(t/60)),M=t%60,ans=`${dh}시간 ${dm}분`;
 return C(`${tf(h,m)}부터 ${tf(H,M)}까지는 몇 시간 몇 분일까요?`,ans,[`${dh+1}시간 ${dm}분`,`${dh}시간 ${(dm+10)%60}분`,`${Math.max(1,dh-1)}시간 ${dm}분`,`${dh}시간 ${(dm+50)%60}분`],{cols:2,why:`${tf(h,m)} → ${tf(H,M)}: ${ans}`,tag:'시간 계산',key:`ed${h}${m}${dh}${dm}`})},
m_round(p){const n=rint(1234,9876),T=p.adv?['올림','버림','반올림']:['반올림'],t=pick(T),pl=pick([[10,'십'],[100,'백']].concat(p.adv?[[1000,'천']]:[]));const u=pl[0];if(n%u===0)return null;
 const fl=Math.floor(n/u)*u,ce=fl+u,rd=Math.round(n/u)*u,r=t==='올림'?ce:t==='버림'?fl:rd;return C(`${t}하여 ${pl[1]}의 자리까지 나타내면?`,String(r),[...new Set([fl,ce,fl-u,ce+u].filter(x=>x!==r))].map(String),{big:String(n),cols:2,why:`${pl[1]}의 자리 아래를 ${t}하면 ${r}이에요.`,tag:'어림하기',key:`rn${n}${t}${u}`})},
m_angle(){if(rnd(3)){const a=rint(20,80),b=rint(20,80),ans=180-a-b;return {t:'num',stem:`삼각형에서 두 각이 ${a}°, ${b}°예요. 나머지 한 각은 몇 도일까요?`,big:'',ans,why:`삼각형의 세 각의 합은 180°예요. 180 − ${a} − ${b} = ${ans}`,tag:'각도',key:`an${a}${b}`}}
 const a=rint(60,120),b=rint(60,120),c=rint(60,100),ans=360-a-b-c;return {t:'num',stem:`사각형에서 세 각이 ${a}°, ${b}°, ${c}°예요. 나머지 한 각은 몇 도일까요?`,big:'',ans,why:`사각형의 네 각의 합은 360°예요. 360 − ${a} − ${b} − ${c} = ${ans}`,tag:'각도',key:`aq${a}${b}${c}`}},
m_bar(){const E=['🍎','🍌','🍇','🍓'],cols=['#FF8A8A','#FFD23F','#B79BFF','#FF8FC0'];const vs=sample([2,3,4,5,6,7,8,9,10,11,12],4),mode=rint(0,2);
 const chart=`<div style="display:flex;align-items:flex-end;justify-content:center;gap:14px;height:170px">${vs.map((v,i)=>`<div style="text-align:center"><div style="font-size:14px;font-family:var(--fd,inherit)">${v}</div><div style="width:36px;height:${v*11}px;background:${cols[i]};border:3px solid #23264F;border-radius:8px 8px 0 0;margin:0 auto"></div><div style="font-size:24px;margin-top:2px">${emi(E[i])}</div></div>`).join('')}</div>`;
 if(mode<2){const t=mode?Math.min(...vs):Math.max(...vs),r=E[vs.indexOf(t)];return C(mode?'가장 적은 것은 무엇일까요?':'가장 많은 것은 무엇일까요?',r,E.filter(x=>x!==r),{big:chart,cols:4,say:'',why:`${mode?'가장 낮은':'가장 높은'} 막대는 ${t}개를 나타내요.`,tag:'그래프',key:'br'+vs.join('')+mode})}
 const i=rint(0,3);let j=rint(0,3);while(j===i)j=rint(0,3);const hi=Math.max(vs[i],vs[j]),lo=Math.min(vs[i],vs[j]),hiE=vs[i]>vs[j]?E[i]:E[j],loE=vs[i]>vs[j]?E[j]:E[i],ans=hi-lo;
 return Object.assign({t:'choice',stem:`${hiE}는 ${loE}보다 몇 개 더 많을까요?`,big:chart,say:'',why:`${hi} − ${lo} = ${ans}`,tag:'그래프',key:`bd${vs.join('')}${i}${j}`},optsOf(ans,4,2,1))},
m_chance(){if(rnd(2)){let r=rint(1,6),bl=rint(1,6);while(r===bl)bl=rint(1,6);const big=`${'🔴'.repeat(r)}<br>${'🔵'.repeat(bl)}`,ans=r>bl?'빨간 공':'파란 공';return C('주머니에서 하나를 꺼낼 때, 어느 색이 나올 가능성이 더 높을까요?',ans,[r>bl?'파란 공':'빨간 공'],{big:`<div style="font-size:26px;line-height:1.3">${big}</div>`,cols:2,say:'',why:`${ans}이 더 많아서 나올 가능성이 더 높아요.`,tag:'가능성',key:`ch${r}${bl}`})}
 const k=rint(0,2),n=rint(3,6),big=k===2?`<div style="font-size:30px">${'🔴'.repeat(3)}${'🔵'.repeat(3)}</div>`:`<div style="font-size:30px">${'🔴'.repeat(n)}</div>`;let q,ans;if(k===2){q='빨간 공 3개와 파란 공 3개가 들어 있어요. 빨간 공이 나올 가능성은?';ans='반반이다'}else if(k===0){q=`빨간 공만 ${n}개 들어 있어요. 빨간 공이 나올 가능성은?`;ans='확실하다'}else{q=`빨간 공만 ${n}개 들어 있어요. 파란 공이 나올 가능성은?`;ans='불가능하다'}
 return C(q,ans,['불가능하다','반반이다','확실하다'],{big,cols:3,say:'',why:ans==='반반이다'?'같은 수라서 반반이에요.':ans==='확실하다'?'모두 빨간 공이라 꼭 빨간 공이 나와요.':'파란 공이 없으니 나올 수 없어요.',tag:'가능성',key:`cz${k}${n}`})},
m_ratio(){const a=rint(1,6),b=rint(2,9),k=rint(2,6);return {t:'num',stem:'비례식에서 □에 알맞은 수는?',big:`${a} : ${b} = ${a*k} : □`,ans:b*k,why:`전항이 ${k}배가 되었으니 후항도 ${k}배 → ${b} × ${k} = ${b*k}`,tag:'비례식',key:`rt${a}${b}${k}`}},
m_avg(){if(rnd(2)){const n=rint(3,5),t=rint(5,30);let d=Array.from({length:n-1},()=>rint(-4,4));d.push(-d.reduce((x,y)=>x+y,0));const xs=shuffle(d.map(v=>t+v));if(xs.some(v=>v<1))return null;return {t:'num',stem:'다음 수들의 평균은?',big:xs.join(', '),bigcls:'t',ans:t,why:`합 ${xs.reduce((x,y)=>x+y,0)} ÷ ${n} = ${t}`,tag:'평균',key:`av${xs.join('')}`}}
 const n=rint(3,4),t=rint(6,20),xs=Array.from({length:n-1},()=>rint(Math.max(1,t-5),t+5)),ans=t*n-xs.reduce((x,y)=>x+y,0);if(ans<1||ans>60)return null;return {t:'num',stem:`${n}개의 수 ${xs.join(', ')}, □ 의 평균이 ${t}이에요. □는?`,big:'',ans,why:`전체 합은 ${t} × ${n} = ${t*n}이니까 □ = ${t*n} − ${xs.reduce((x,y)=>x+y,0)} = ${ans}`,tag:'평균',key:`av2${xs.join('')}${t}`}},
m_vol(){if(rnd(3)===0){const a=rint(2,6);return {t:'num',stem:`한 모서리가 ${a}cm인 정육면체의 부피는 몇 cm³일까요?`,big:'',ans:a*a*a,why:`${a} × ${a} × ${a} = ${a*a*a}`,tag:'부피',key:'vc'+a}}
 const l=rint(2,9),w=rint(2,9),h=rint(2,9);return {t:'num',stem:`가로 ${l}cm, 세로 ${w}cm, 높이 ${h}cm인 직육면체의 부피는 몇 cm³일까요?`,big:'',ans:l*w*h,why:`${l} × ${w} × ${h} = ${l*w*h}`,tag:'부피',key:`vl${l}${w}${h}`}},
m_gcd(){const g=rint(2,9),pr=[[2,3],[2,5],[3,4],[3,5],[4,5],[2,7],[3,7],[4,3],[5,2],[5,3]],[x,y]=pick(pr),a=g*x,b=g*y,lcm=rnd(2);return {t:'num',stem:`${a}와(과) ${b}의 ${lcm?'최소공배수':'최대공약수'}는?`,big:'',ans:lcm?g*x*y:g,why:lcm?`${a}와(과) ${b}의 공통으로 나누어지는 가장 큰 수는 ${g}이고, 최소공배수는 ${g} × ${x} × ${y} = ${g*x*y}이에요.`:`${a} = ${g} × ${x}, ${b} = ${g} × ${y}이므로 최대공약수는 ${g}이에요.`,tag:'공약수·공배수',key:`gc${a}${b}${lcm}`}},
/* ---- 영어 ---- */
e_cal(p){const mode=p.mode==='both'?pick(['day','month']):p.mode;const kor=rnd(2);if(mode==='day'){if(kor){const i=rnd(7);return C(`'${KDAY[i]}'은 영어로?`,DAYS[i],sample(DAYS.filter(x=>x!==DAYS[i]),3),{why:`${KDAY[i]} = ${DAYS[i]}`,tag:'요일',key:'dk'+i})}
  const i=rnd(7),af=rnd(2),r=DAYS[(i+(af?1:6))%7];return C(`What comes ${af?'after':'before'} ${DAYS[i]}?`,r,sample(DAYS.filter(x=>x!==r&&x!==DAYS[i]),3),{cols:2,say:'',why:`${af?DAYS[i]+' 다음은 ':DAYS[i]+' 전은 '}${r}`,tag:'요일',key:`da${i}${af}`})}
 const i=rnd(12),af=rnd(2),r=MONTHS[(i+(af?1:11))%12];if(kor){return C(`'${i+1}월'은 영어로?`,MONTHS[i],sample(MONTHS.filter(x=>x!==MONTHS[i]),3),{why:`${i+1}월 = ${MONTHS[i]}`,tag:'달',key:'mk'+i})}
 return C(`What month comes ${af?'after':'before'} ${MONTHS[i]}?`,r,sample(MONTHS.filter(x=>x!==r&&x!==MONTHS[i]),3),{cols:2,say:'',why:`${af?MONTHS[i]+' 다음 달은 ':MONTHS[i]+' 전 달은 '}${r}`,tag:'달',key:`ma${i}${af}`})},
e_listen_sent(p){const bank=p.hard?SENT_EN_H:SENT_EN_E,s=pick(bank),Q=/^(What|How|Do|Does|Where|Can|Is|Are|Who|When|Why)$/,txt=a=>a.join(' ')+(Q.test(a[0])?'?':'.'),right=txt(s);
 const near=bank.filter(x=>x!==s).sort((a,b)=>Math.abs(a.length-s.length)-Math.abs(b.length-s.length)||rnd(3)-1).slice(0,6);const wr=sample(near,3).map(txt);
 return C('잘 듣고 들은 문장을 찾아요',right,wr,{say:right,lang:'en-US',auto:1,cols:1,why:right,tag:'듣기',key:'ls'+right})},
e_plural(p){const PP=p&&p.easy?PLURAL.filter(x=>['book','box','bus','dog','toy','dish','child','man','woman','foot','tooth'].includes(x[0])):p&&p.adv?PLURAL.filter(x=>['baby','mouse','leaf','knife','city','story','wolf','foot','tooth','watch','peach'].includes(x[0])):PLURAL,[s,pl]=pick(PP),oth=sample(PLURAL.filter(x=>x[1]!==pl&&x[0]!==s).map(x=>x[1]),3),wr=[s,...oth].slice(0,3);return C(`'${s}'의 복수형(여러 개)은?`,pl,wr,{big:`one ${s} → two ?`,bigcls:'st',cols:2,why:`${s} → ${pl}`,tag:'복수형',key:'pl'+s})},
e_past(p){const [b,pa,reg]=pick(p&&p.irr?PAST.filter(x=>!x[2]):PAST),wr=[b,...sample(PAST.filter(x=>x[1]!==pa&&x[0]!==b).map(x=>x[1]),2)];return C('어제 있었던 일이에요. 알맞은 과거형은?',pa,sample(wr,3),{big:`Yesterday, I ___ . (${b})`,bigcls:'st',cols:2,say:'',why:`${b} → ${pa}${reg?'':' (불규칙 변화)'}`,tag:'과거형',key:'ps'+b})},
e_prep(p){const [s,r,w,k]=pick(p&&p.loc?PREP.filter(x=>['in','on','under'].includes(x[1])&&/있어요/.test(x[3])):PREP);return C(`알맞은 전치사를 골라요<br><small class="mut">${k}</small>`,r,w,{big:s,bigcls:'st',cols:2,say:'',why:`${s.replace('___',r)} — ${k}`,tag:'전치사',key:'pp'+s})},
e_wh(){const [s,r,k]=pick(WHQ);return C('알맞은 의문사를 골라요',r,sample(WHW.filter(x=>x!==r),3),{big:s,bigcls:'st',cols:2,say:'',why:`${s.replace('___',r)} — ${k}`,tag:'의문사',key:'wh'+s})}
});

/* ---- 조사 자동 보정: 은(는)·이(가)·을(를)·와(과)·으로(로)·(이)라고 를 앞 글자 받침에 맞춰 바꿈 ---- */
const JAMO_JONG={ㄱ:1,ㄲ:1,ㄴ:4,ㄷ:7,ㄸ:7,ㄹ:8,ㅁ:16,ㅂ:17,ㅃ:17,ㅅ:19,ㅆ:19,ㅇ:21,ㅈ:22,ㅉ:22,ㅊ:23,ㅋ:24,ㅌ:25,ㅍ:26,ㅎ:27,ㄳ:19,ㄵ:22,ㄶ:27,ㄺ:1,ㄻ:16,ㄼ:17,ㄽ:19,ㄾ:25,ㄿ:26,ㅀ:27,ㅄ:19};
const DIGIT_JONG=[21,8,0,16,0,0,1,8,8,0];
function jongAt(ch){if(/[0-9]/.test(ch))return DIGIT_JONG[+ch];if(JAMO_JONG[ch])return JAMO_JONG[ch];if(/[ㅏ-ㅣ]/.test(ch))return 0;const c=ch.charCodeAt(0)-0xAC00;if(c>=0&&c<11172)return c%28;return -1}
const JOSA_RE=/(은\(는\)|이\(가\)|을\(를\)|와\(과\)|으로\(로\)|\(이\)라고)/g;
function fixJosa(str){if(typeof str!=='string')return str;
 str=str.replace(/(['’”"])이에요/g,(m,qt,off)=>{const b=str.slice(0,off).replace(/<[^>]*>/g,'');const jg=b.length?jongAt(b.slice(-1)):-1;return qt+(jg===0?'예요':'이에요')});str=str.replace(/([0-9])이에요/g,(m,d)=>d+(DIGIT_JONG[+d]===0?'예요':'이에요'));if(str.indexOf('(')<0)return str;
 return str.replace(JOSA_RE,(m,j,off)=>{const before=str.slice(0,off).replace(/<[^>]*>/g,'').replace(/['"’”」』)\s]+$/,'');const ch=before.slice(-1);const jg=ch?jongAt(ch):-1;if(jg<0)return m;
  const has=jg>0;switch(j){case '은(는)':return has?'은':'는';case '이(가)':return has?'이':'가';case '을(를)':return has?'을':'를';case '와(과)':return has?'과':'와';case '으로(로)':return has&&jg!==8?'으로':'로';default:return has?'이라고':'라고'}})}
function fixDeep(v){if(typeof v==='string')return fixJosa(v);if(Array.isArray(v))return v.map(fixDeep);if(v&&typeof v==='object'){for(const k of Object.keys(v))v[k]=fixDeep(v[k])}return v}
for(const k of Object.keys(GEN)){const f=GEN[k];GEN[k]=function(){return fixDeep(f.apply(this,arguments))}}
/* 작은 단원에서 같은 문제가 연달아 나오지 않게 순서를 펴 줌 */
{const _ml=makeLesson;makeLesson=function(){const qs=_ml.apply(this,arguments),pool=qs.slice(),r=[];while(pool.length){let i=pool.findIndex(x=>!r.length||x.key!==r[r.length-1].key);r.push(pool.splice(i<0?0:i,1)[0])}return r}}
