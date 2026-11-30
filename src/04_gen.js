/* ===== 문제 생성기 ===== */
const C=(stem,right,wrongs,x={})=>{const w=[...new Set(wrongs)].filter(v=>v!==right);const opts=shuffle([right,...w]);return Object.assign({t:'choice',stem,opts,ans:opts.indexOf(right)},x)};
const numOpts=(a,k=4,sp=3,min=0)=>{const s=new Set([a]);let g=0;while(s.size<k&&g++<80){const v=a+rint(1,sp)*(rnd(2)?1:-1);if(v>=min)s.add(v)}return shuffle([...s])};
const optsOf=(a,k,sp,min)=>{const o=numOpts(a,k,sp,min);return {opts:o.map(String),ans:o.indexOf(a)}};
const ALPHA='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const NAT=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉','열'];
const EMO=['🍎','⭐','🐥','🍓','🎈','🐟','🚗','🌼','🍪'];
const em=e=>`<span class="em">${emi(e)}</span>`;
const wlab=w=>`${em(w[2])}<span style="font-size:15px;display:block;margin-top:2px">${w[0]}</span>`;
const wlabE=w=>`${em(w[2])}<span style="font-size:16px;display:block;margin-top:2px">${w[1]}</span>`;
const colDot=h=>`<span style="display:inline-block;width:46px;height:46px;border-radius:50%;background:${h};border:4px solid #23264F"></span>`;
const NAMES=['민준','서연','지우','하준','수아','도윤','예린','시우'];
const THINGS=[['사과','개'],['구슬','개'],['스티커','장'],['연필','자루'],['쿠키','개'],['풍선','개'],['색종이','장']];
const lbl=n=>String(n).replace('-','−');
const GEN={
/* ---- 한글 ---- */
k_listen_pic(p,b){const w=pick(WORDS),o=[w,...sample(WORDS.filter(x=>x!==w),b==='b'?2:3)];const opts=shuffle(o);return {t:'choice',stem:'잘 듣고 알맞은 그림을 찾아요',say:w[0],auto:1,opts:opts.map(x=>em(x[2])),ans:opts.indexOf(w),why:`'${w[0]}' ${w[2]}`,tag:'낱말',key:w[0]}},
k_jamo_hear(p){const L=JAMO[p.set],t=pick(L),pool=p.set[0]==='c'?[...JAMO.c1,...JAMO.c2,...JAMO.c3]:p.set[0]==='v'?[...JAMO.v1,...JAMO.v2]:p.set==='t1'?[...JAMO.t1,'ㄱ','ㄷ','ㅂ','ㅅ','ㅈ']:[...JAMO.t2,'ㅏ','ㅓ','ㅗ','ㅜ'];
 const sd=p.set==='t1'?{'ㄲ':'ㄱ','ㄸ':'ㄷ','ㅃ':'ㅂ','ㅆ':'ㅅ','ㅉ':'ㅈ'}[t]:null;const w=sample(pool.filter(x=>x!==t&&x!==sd),3);
 return C('소리를 듣고 알맞은 글자를 찾아요',`<span style="font-size:46px">${t}</span>`,w.map(x=>`<span style="font-size:46px">${x}</span>`),{say:JNAME[t],auto:1,why:`${t}은(는) '${JNAME[t]}'(이)라고 읽어요.`,tag:'자모',key:'jamo'+t})},
k_trace(p){const g=pick(JAMO[p.set]);return {t:'trace',stem:`'${g}'을(를) 따라 써 보세요`,glyph:g,say:JNAME[g],tag:'자모',why:`'${g}' 잘 썼어요!`}},
k_init(p){const w=pick(p.easy?WORDS.filter(x=>choOf(x[0][0])!=='ㅇ'):WORDS),ini=choOf(w[0][0]);const wr=sample(WORDS.filter(x=>choOf(x[0][0])!==ini),3),opts=shuffle([w,...wr]);
 return {t:'choice',stem:`'${ini}' 소리로 시작하는 낱말은?`,opts:opts.map(p.easy?(x=>em(x[2])):wlab),ans:opts.indexOf(w),say:ini==='ㅇ'?'':w[0],why:`'${w[0]}'은(는) '${ini}'으로 시작해요.`,tag:'첫소리',key:w[0]+ini}},
k_syl(p){const V=['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ'],Cn=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],T=['ㄴ','ㄹ','ㅁ','ㅇ','ㄱ','ㅂ'];
 const c=pick(Cn),v=pick(V),t=p.bat?pick(T):'',s=syl(c,v,t);const wr=new Set();let g=0;while(wr.size<3&&g++<50){const x=rnd(3);const q=x===0?syl(pick(Cn),v,t):x===1?syl(c,pick(V),t):syl(c,v,p.bat?pick(T):'');if(q!==s)wr.add(q)}
 return C('글자를 합치면 어떤 글자가 될까요?',`<span style="font-size:40px">${s}</span>`,[...wr].map(x=>`<span style="font-size:40px">${x}</span>`),{big:`${c} + ${v}${t?' + '+t:''}`,bigcls:'t',say:s,why:`${c} + ${v}${t?' + '+t:''} = ${s}`,tag:'글자 만들기',key:s})},
k_word_build(p){const n=p.n;const c=WORDS.filter(w=>n===2?w[0].length===2:w[0].length>=3&&w[0].length<=4);const w=pick(c),ch=w[0].split('');let t=shuffle(ch),g=0;while(t.join('')===w[0]&&g++<9)t=shuffle(ch);
 return {t:'order',stem:'글자를 순서대로 놓아 낱말을 만들어요',big:w[2],tiles:t,answer:ch,say:w[0],why:`${w[2]} ${w[0]}`,tag:'낱말 만들기',key:w[0]}},
k_bat(p){const all=[...new Set(WORDS.flatMap(w=>w[0].split('')))];const yes=all.filter(c=>batOf(c)),no=all.filter(c=>!batOf(c));
 if(rnd(2)){const r=pick(yes);return C('받침이 있는 글자는?',`<span style="font-size:40px">${r}</span>`,sample(no,3).map(x=>`<span style="font-size:40px">${x}</span>`),{why:`'${r}'에는 받침 '${batOf(r)}'이(가) 있어요.`,tag:'받침',key:'bat'+r})}
 const single=['ㄱ','ㄴ','ㄹ','ㅁ','ㅂ','ㅇ'],ys=yes.filter(c=>single.includes(batOf(c))),r=pick(ys);return C(`'${r}'의 받침은?`,batOf(r),single.filter(x=>x!==batOf(r)).slice(0,5).sort(()=>rnd(2)-.5).slice(0,3),{big:r,why:`'${r}'의 받침은 '${batOf(r)}'이에요.`,tag:'받침',key:'bat2'+r})},
k_sent(p){const s=pick(p.lv==='e'?SENT_KO_E:SENT_KO_H);let t=shuffle(s),g=0;while(t.join()===s.join()&&g++<9)t=shuffle(s);return {t:'order',stem:'낱말을 순서대로 놓아 문장을 만들어요',tiles:t,answer:s,joiner:' ',say:s.join(' '),why:s.join(' ')+'.',tag:'문장',key:s.join()}},
k_ant(p){const bank=p.hard?ANT_H:ANT,pr=pick(bank),[a,b]=rnd(2)?pr:[pr[1],pr[0]];const wr=sample(bank.filter(x=>x!==pr).flat().filter(x=>x!==a&&x!==b),3);return C(`'${a}'의 반대말은?`,b,wr,{big:a,bigcls:'t',why:`'${a}' ↔ '${b}'`,tag:'어휘',key:a+b})},
k_spell(){const [r,w,s]=pick(SPELL);return C('맞춤법에 맞는 말을 골라요',r,[w],{big:s,bigcls:'st',cols:1,why:`'${r}'이(가) 맞는 표현이에요.`,tag:'맞춤법',key:r})},
k_hon(){const [n,h]=pick(HON);return C(`'${n}'의 높임말은?`,h,sample(HON.filter(x=>x[1]!==h).map(x=>x[1]),3),{big:n,bigcls:'t',why:`'${n}' → '${h}'`,tag:'높임말',key:n})},
k_prov(p){const [f,a,m]=pick(PROV);if(p.mean)return C(`'${f} ${a}' 속담의 뜻은?`,m,sample(PROV.filter(x=>x[2]!==m).map(x=>x[2]),3),{cols:1,why:m,tag:'속담',key:'pm'+f});
 return C('속담을 완성해요',a,sample(PROV.filter(x=>x[1]!==a).map(x=>x[1]),3),{big:f+' …',bigcls:'t',cols:1,why:`${f} ${a} — ${m}`,tag:'속담',key:f})},
k_idiom(){const [e,m]=pick(IDIOM);return C(`'${e}'의 뜻은?`,m,sample(IDIOM.filter(x=>x[1]!==m).map(x=>x[1]),3),{cols:1,why:`${e} → ${m}`,tag:'관용표현',key:e})},
k_hanja(){const [i,m]=pick(HANJA);if(rnd(2))return C(`'${i}'의 뜻은?`,m,sample(HANJA.filter(x=>x[0]!==i).map(x=>x[1]),3),{cols:1,why:`${i}: ${m}`,tag:'한자성어',key:i});return C('뜻에 알맞은 한자성어는?',i,sample(HANJA.filter(x=>x[0]!==i).map(x=>x[0]),3),{big:m,bigcls:'t',why:`${i}: ${m}`,tag:'한자성어',key:i+'r'})},
/* ---- 수학 ---- */
m_count(p,b){const max=p.max,n=rint(1,max),e=pick(EMO);return Object.assign({stem:'모두 몇 개일까요?',big:dots(n,e),say:'',why:`${n}개예요.`,tag:'세기',key:'c'+n+e,t:'choice'},optsOf(n,b==='b'?3:4,2,1))},
m_hear(p){const n=rint(1,p.max);return Object.assign({t:'choice',stem:'들려주는 수를 찾아요',say:NAT[n]||String(n),auto:1,why:`${NAT[n]}은(는) ${n}이에요.`,tag:'수 읽기',key:'h'+n},optsOf(n,4,2,1))},
m_cmp_groups(p){const m=p.max;let a=rint(1,m),c=rint(1,m);if(rnd(7)&&a===c)c=a===m?a-1:a+1;const e=pick(EMO),e2=pick(EMO.filter(x=>x!==e));const big=`<div style="display:flex;gap:18px;align-items:center;justify-content:center"><div>${dots(a,e,1)}</div><b style="font-weight:400;color:#8D91B8">VS</b><div>${dots(c,e2,1)}</div></div>`;
 const right=a===c?'같아요':a>c?'왼쪽':'오른쪽';return C('어느 쪽이 더 많을까요?',right,['왼쪽','오른쪽','같아요'].filter(x=>a!==c||x==='같아요'||true),{big,cols:3,why:`왼쪽 ${a}개, 오른쪽 ${c}개예요.`,tag:'비교',key:`g${a}${c}${e}`})},
m_shape(p){const names=['동그라미','네모','세모','별','하트','직사각형','마름모','오각형','육각형','타원'].slice(0,p.pool),n=pick(names);return C('이 도형의 이름은?',n,sample(names.filter(x=>x!==n),3),{big:shapeSvg(n,pick(['#FFC93C','#79AAFF','#FF8A8A','#6BE8B0','#C0A8FF'])),say:'',why:`이 도형은 '${n}'이에요.`,tag:'도형',key:'s'+n})},
m_next(p,b){const st=p.step,s=rint(1,Math.max(1,p.max-3*st)),ans=s+(b==='b'?2:3)*st;const seq=b==='b'?[s,s+st,'?']:[s,s+st,s+2*st,'?'];return Object.assign({t:'choice',stem:'빈칸에 들어갈 수는?',big:seq.join(' · '),bigcls:'t',why:`${seq.slice(0,-1).join(', ')} 다음은 ${ans}이에요.`,tag:'수 순서',key:'n'+s},optsOf(b==='b'?s+2*st:ans,4,2,1))},
m_cmp_num(p){const a=rint(1,p.max);let c=rint(1,p.max);while(c===a)c=rint(1,p.max);const big=rnd(2);return C(big?'더 큰 수는?':'더 작은 수는?',String(big?Math.max(a,c):Math.min(a,c)),[String(big?Math.min(a,c):Math.max(a,c))],{big:`${a}  ${c}`,cols:2,why:`${a}와(과) ${c}을(를) 비교해 봐요.`,tag:'수 비교',key:`${a}v${c}${big}`})},
m_add(p,b){const a=rint(1,p.max-1),c=rint(1,p.max-a),ans=a+c,big=p.vis?`<div style="display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap">${dots(a,'🍎',1)}<b style="font-size:40px;font-weight:400">+</b>${dots(c,'🍎',1)}</div>`:`${a} + ${c}`;
 if(p.kb)return {t:'num',stem:`${a} + ${c} = ?`,big:'',ans,why:`${a} + ${c} = ${ans}`,tag:'덧셈',key:`a${a}+${c}`};return Object.assign({t:'choice',stem:p.vis?`${a} + ${c} = ?`:'계산해 보세요',big,bigcls:p.vis?'':'t',why:`${a} + ${c} = ${ans}`,tag:'덧셈',key:`a${a}+${c}`},optsOf(ans,4,2,0))},
m_sub(p,b){const a=rint(2,p.max),c=rint(1,a-1),ans=a-c;if(p.kb)return {t:'num',stem:`${a} − ${c} = ?`,big:'',ans,why:`${a} − ${c} = ${ans}`,tag:'뺄셈',key:`s${a}-${c}`};
 const big=p.vis?`<div style="display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap">${dots(a,'🍓',1)}<b style="font-size:40px;font-weight:400">−</b>${dots(c,'❌',1)}</div>`:`${a} − ${c}`;return Object.assign({t:'choice',stem:`${a} − ${c} = ?`,big:p.vis?big:'',why:`${a} − ${c} = ${ans}`,tag:'뺄셈',key:`s${a}-${c}`},optsOf(ans,4,2,0))},
m_make10(){const a=rint(1,9);return Object.assign({t:'choice',stem:'10이 되도록 빈칸을 채워요',big:`${a} + □ = 10`,why:`${a} + ${10-a} = 10`,tag:'10 만들기',key:'t'+a},optsOf(10-a,4,2,0))},
m_pattern(){const T=pick(['AB','AAB','ABB','ABC']),E=sample(EMO,3),map={A:E[0],B:E[1],C:E[2]};let seq='';while(seq.length<7)seq+=T;seq=seq.slice(0,7).split('');const right=map[seq[6]],shown=seq.slice(0,6).map(x=>map[x]).join(' ');
 return C('규칙을 찾아 다음에 올 것을 골라요',em(right),E.filter(x=>x!==right).map(em).concat([em(pick(EMO.filter(x=>!E.includes(x))))]),{big:shown+' ❔',bigcls:'t',why:'같은 모양이 반복되고 있어요.',tag:'규칙',key:shown})},
m_place(p){const d=p.d,n=d===2?rint(11,99):rint(101,999),s=String(n),i=rnd(s.length),dig=+s[i],pl=Math.pow(10,s.length-1-i);return C(`${s}에서 ${dig}은(는) 얼마를 나타낼까요?`,String(dig*pl),[dig*pl*10,dig*pl/10<1?dig+1:dig*pl/10,dig].map(String).filter(x=>x!==String(dig*pl)),{big:s.split('').map((c,j)=>j===i?`<span style="color:#FF6B6B">${c}</span>`:c).join(''),why:`${dig}은(는) ${pl===1?'일':pl===10?'십':'백'}의 자리 수라서 ${dig*pl}을(를) 나타내요.`,tag:'자릿값',key:s+i})},
m_add2(p){const hi=p.d3?899:89,lo=p.d3?100:10,a=rint(lo,hi),c=rint(lo,hi);if(rnd(2)&&a+c<(p.d3?1000:100))return {t:'num',stem:'계산해 보세요',big:`${a} + ${c}`,ans:a+c,why:`${a} + ${c} = ${a+c}`,tag:'덧셈',key:`${a}+${c}`};const x=Math.max(a,c),y=Math.min(a,c);return {t:'num',stem:'계산해 보세요',big:`${x} − ${y}`,ans:x-y,why:`${x} − ${y} = ${x-y}`,tag:'뺄셈',key:`${x}-${y}`}},
m_mul(p){const a=rint(p.a[0],p.a[1]),c=rint(1,9);return {t:'num',stem:'구구단 문제예요',big:`${a} × ${c}`,ans:a*c,why:`${a} × ${c} = ${a*c}`,tag:'곱셈',key:`${a}x${c}`}},
m_mul2(){const a=rint(11,49),c=rint(2,9);return {t:'num',stem:'계산해 보세요',big:`${a} × ${c}`,ans:a*c,why:`${a} × ${c} = ${a*c}`,tag:'곱셈',key:`${a}x${c}`}},
m_div(){const c=rint(2,9),q=rint(2,9);return {t:'num',stem:'나눗셈이에요',big:`${c*q} ÷ ${c}`,ans:q,why:`${c} × ${q} = ${c*q} 이니까 ${c*q} ÷ ${c} = ${q}`,tag:'나눗셈',key:`${c*q}/${c}`}},
m_clock(p){const h=rint(1,12),m=p.mode==='hour'?0:pick([0,5,10,15,20,25,30,35,40,45,50,55,rint(1,59)]);const f=(H,M)=>M?`${H}시 ${M}분`:`${H}시`;const wr=[f(h%12+1,m),f(h,(m+30)%60),f((h+10)%12+1,m),f(h,m?(m+5)%60:30)];return C('시계가 가리키는 시각은?',f(h,m),wr,{big:clock(h,m,160),why:`짧은바늘 ${h}, 긴바늘 ${m/5|0}(${m}분) → ${f(h,m)}`,tag:'시계',key:`ck${h}${m}`})},
m_eq(p){const a=rint(1,p.max-1),c=rint(a+1,p.max),ans=c-a;return {t:'num',stem:'□에 들어갈 수는?',big:rnd(2)?`${a} + □ = ${c}`:`□ + ${a} = ${c}`,ans,why:`${c} − ${a} = ${ans}`,tag:'□ 찾기',key:`e${a}${c}`}},
m_word(p){const nm=pick(NAMES),[it,u]=pick(THINGS),r=rnd(p.lv===1?2:4);let a,c,q,ans,sm;
 if(r===0){a=rint(5,15);c=rint(2,9);ans=a+c;q=`${josa(nm,'이','가')} ${josa(it,'을','를')} ${a}${u} 가지고 있어요. 친구에게 ${josa(''+c+u,'을','를')} 더 받았어요. 모두 몇 ${u}일까요?`;sm=`${a} + ${c} = ${ans}`}
 else if(r===1){a=rint(8,20);c=rint(2,a-1);ans=a-c;q=`${josa(nm,'이','가')} ${josa(it,'을','를')} ${a}${u} 가지고 있었어요. ${josa(''+c+u,'을','를')} 나누어 주었어요. 몇 ${u} 남았을까요?`;sm=`${a} − ${c} = ${ans}`}
 else if(r===2){a=rint(2,9);c=rint(2,9);ans=a*c;q=`한 상자에 ${josa(it,'이','가')} ${a}${u}씩 들어 있어요. ${c}상자에는 모두 몇 ${josa(u,'이','가')} 있을까요?`;sm=`${a} × ${c} = ${ans}`}
 else{c=rint(2,9);ans=rint(2,9);a=c*ans;q=`${josa(it,'이','가')} ${a}${u} 있어요. ${c}명이 똑같이 나누면 한 명에게 몇 ${u}씩 줄 수 있을까요?`;sm=`${a} ÷ ${c} = ${ans}`}
 return {t:'num',stem:q,stemcls:'s',big:'',ans,why:sm,tag:'문장제',key:q}},
m_unit(){const T=[['m','cm',100],['kg','g',1000],['L','mL',1000],['km','m',1000]],[A,B,k]=pick(T),n=rint(1,9);return {t:'num',stem:`${n}${A} = □${B}`,big:'',ans:n*k,why:`1${A} = ${k}${B} 이므로 ${n}${A} = ${n*k}${B}`,tag:'단위',key:`u${A}${n}`}},
m_frac_pie(){const d=rint(2,8),n=rint(1,d-1);return C('색칠한 부분은 전체의 얼마일까요?',fr(n,d),[fr(d-n,d),fr(n,d+1),fr(Math.min(n+1,d-1),d),fr(n,Math.max(2,d-1))],{big:pie(n,d,150),cols:2,why:`전체 ${d}칸 중 ${n}칸 → ${n}/${d}`,tag:'분수',key:`fp${n}/${d}`})},
m_frac_cmp(){let d1=rint(3,9),d2=rint(3,9),n1=rint(1,d1-1),n2=rint(1,d2-1);while(n1*d2===n2*d1){d2=rint(3,9);n2=rint(1,d2-1)}const bigger=n1*d2>n2*d1;return C('더 큰 분수는?',bigger?fr(n1,d1):fr(n2,d2),[bigger?fr(n2,d2):fr(n1,d1)],{big:`${fr(n1,d1)} ${fr(n2,d2)}`,cols:2,why:`통분하거나 소수로 바꿔 비교해 봐요. ${(n1/d1).toFixed(2)}와(과) ${(n2/d2).toFixed(2)}`,tag:'분수 비교',key:`fc${n1}${d1}${n2}${d2}`})},
m_frac_add(){const d=rint(4,12),a=rint(1,d-3),c=rint(1,d-a-1),sub=rnd(2);if(sub&&a>c){return C('계산해 보세요',fr(a-c,d),[fr(a-c,d*2),fr(a+c,d),fr(a-c+1,d),fr(a-c,d+1)],{big:`${fr(a,d)} − ${fr(c,d)}`,cols:2,why:`분모는 그대로 두고 분자끼리 빼요: ${a} − ${c} = ${a-c}`,tag:'분수 계산',key:`f-${a}${c}${d}`})}
 return C('계산해 보세요',fr(a+c,d),[fr(a+c,d*2),fr(a*c,d),fr(a+c+1,d),fr(a+c,d+1)],{big:`${fr(a,d)} + ${fr(c,d)}`,cols:2,why:`분모는 그대로 두고 분자끼리 더해요: ${a} + ${c} = ${a+c}`,tag:'분수 계산',key:`f+${a}${c}${d}`})},
m_dec(){const a=rint(11,99)/10,c=rint(11,99)/10,add=rnd(2),x=Math.max(a,c),y=Math.min(a,c),ans=add?+(a+c).toFixed(1):+(x-y).toFixed(1);return {t:'num',stem:'소수 계산이에요',big:add?`${a} + ${c}`:`${x} − ${y}`,ans,dec:1,why:`${add?`${a} + ${c}`:`${x} − ${y}`} = ${ans}`,tag:'소수',key:`d${a}${c}${add}`}},
m_factor(){const t=rint(0,2);if(t===0){const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47],Cm=[4,6,8,9,10,12,14,15,16,18,20,21,22,24,25,27,28,30,33,35,39,45],r=pick(P);return C('소수는 어느 것일까요?',String(r),sample(Cm,3).map(String),{why:`${r}은(는) 1과 자기 자신으로만 나누어져요.`,tag:'소수',key:'p'+r})}
 if(t===1){const n=pick([12,18,20,24,30,36]),f=[];for(let i=1;i<=n;i++)if(n%i===0)f.push(i);const nf=[];for(let i=2;i<n;i++)if(n%i)nf.push(i);const r=pick(nf);return C(`${n}의 약수가 아닌 수는?`,String(r),sample(f,3).map(String),{why:`${n}의 약수: ${f.join(', ')}`,tag:'약수',key:`f${n}${r}`})}
 const k=rint(3,9),r=k*rint(2,9);const wr=new Set();while(wr.size<3){const v=r+rint(1,k-1)*(rnd(2)?1:-1);if(v>0&&v%k)wr.add(String(v))}return C(`${k}의 배수는 어느 것일까요?`,String(r),[...wr],{why:`${r} = ${k} × ${r/k}`,tag:'배수',key:`m${k}${r}`})},
m_ops(){const a=rint(2,9),c=rint(2,9),d=rint(2,9),t=rint(0,3);const E=[[`${a} + ${c} × ${d}`,a+c*d],[`(${a} + ${c}) × ${d}`,(a+c)*d],[`${a*d} − ${c} × ${d}`,a*d-c*d],[`${a} × ${c} + ${d}`,a*c+d]][t];return {t:'num',stem:'계산 순서에 주의해요',big:E[0],ans:E[1],why:'곱셈을 먼저, 괄호 안은 가장 먼저 계산해요.',tag:'혼합 계산',key:E[0]}},
m_pct(){const n=pick([20,40,60,80,100,200]),pc=pick([10,25,50,75]);return {t:'num',stem:`${n}의 ${pc}%는 얼마일까요?`,big:'',ans:n*pc/100,why:`${n} × ${pc}/100 = ${n*pc/100}`,tag:'백분율',key:`pc${n}${pc}`}},
m_area(){const w=rint(2,12),h=rint(2,10),ar=rnd(2),svg=`<svg viewBox="0 0 160 110" width="200"><rect x="30" y="20" width="100" height="64" rx="4" fill="#FFE9A8" stroke="#23264F" stroke-width="4"/><text x="80" y="104" text-anchor="middle" font-family="Jua" font-size="16" fill="#23264F">${w}cm</text><text x="14" y="58" text-anchor="middle" font-family="Jua" font-size="16" fill="#23264F">${h}</text></svg>`;return {t:'num',stem:`가로 ${w}cm, 세로 ${h}cm인 직사각형의 ${ar?'넓이':'둘레'}는? (${ar?'cm²':'cm'} 단위의 수만 써요)`,stemcls:'s',big:svg,ans:ar?w*h:2*(w+h),why:ar?`${w} × ${h} = ${w*h}`:`(${w} + ${h}) × 2 = ${2*(w+h)}`,tag:'도형',key:`ar${w}${h}${ar}`}},
m_neg(){const t=rint(0,2);if(t===0){const a=-rint(1,9);let c=-rint(1,9);while(c===a)c=-rint(1,9);return C('더 큰 수는?',lbl(Math.max(a,c)),[lbl(Math.min(a,c))],{big:`${lbl(a)}  ${lbl(c)}`,cols:2,why:'음수는 0에서 멀수록 작아요.',tag:'음수',key:`ng${a}${c}`})}
 if(t===1){const a=-rint(1,6),c=rint(a*-1+1,12),ans=a+c;return Object.assign({t:'choice',stem:'계산해 보세요',big:`${lbl(a)} + ${c}`,bigcls:'t',why:`수직선에서 ${lbl(a)}에서 오른쪽으로 ${c}칸 → ${ans}`,tag:'음수',key:`n+${a}${c}`},optsOf(ans,4,3,-20))}
 const a=rint(1,8),c=rint(a+1,14),ans=a-c;const o=numOpts(ans,4,3,-20);return {t:'choice',stem:'계산해 보세요',big:`${a} − ${c}`,bigcls:'t',opts:o.map(lbl),ans:o.indexOf(ans),why:`${a} − ${c} = ${lbl(ans)}`,tag:'음수',key:`n-${a}${c}`}},
/* ---- 영어 ---- */
e_letter(p,b){const L=p.set==='A-F'?ALPHA.slice(0,6):ALPHA.slice(6),t=pick(L),wr=sample(ALPHA.filter(x=>x!==t),b==='b'?2:3);return C('소리를 듣고 알파벳을 찾아요',`<span style="font-size:46px">${t}</span>`,wr.map(x=>`<span style="font-size:46px">${x}</span>`),{say:t,lang:'en-US',auto:1,why:`${t} ${t.toLowerCase()}`,tag:'알파벳',key:'L'+t})},
e_trace(p){const L=p.set==='A-F'?ALPHA.slice(0,6):ALPHA.slice(6),g=pick(L);return {t:'trace',stem:`'${g}'를 따라 써 보세요`,glyph:g,say:g,lang:'en-US',tag:'알파벳',why:`${g} 잘 썼어요!`}},
e_case(){const L=sample(ALPHA,4);return {t:'match',stem:'대문자와 소문자 짝을 찾아요',pairs:L.map(x=>[x,x.toLowerCase()]),tag:'알파벳',why:'대문자와 소문자를 잘 이었어요!'}},
e_phonics(){const w=pick(WORDS),L=w[1][0].toUpperCase(),wr=sample(WORDS.filter(x=>x[1][0].toUpperCase()!==L),3),opts=shuffle([w,...wr]);return {t:'choice',stem:`'${L}'${'MN'.includes(L)?'으로':'로'} 시작하는 단어는?`,big:L,opts:opts.map(wlabE),ans:opts.indexOf(w),say:L,lang:'en-US',why:`${w[1]} — ${w[0]}`,tag:'파닉스',key:'ph'+w[1]}},
e_word_pic(p,b){const pool=p.cat?WORDS.filter(w=>w[3]===p.cat):WORDS,w=pick(pool),k=b==='b'?2:3,wr=sample(pool.filter(x=>x!==w),k);const opts=shuffle([w,...wr]);
 if(p.dir==='listen'||(p.dir==='mix'&&rnd(2)))return {t:'choice',stem:'잘 듣고 알맞은 그림을 찾아요',say:w[1],lang:'en-US',auto:1,opts:opts.map(x=>em(x[2])),ans:opts.indexOf(w),why:`${w[1]} = ${w[0]}`,tag:'단어',key:'wl'+w[1]};
 return {t:'choice',stem:'이 그림은 영어로 무엇일까요?',big:w[2],bigcls:'xl',opts:opts.map(x=>x[1]),ans:opts.indexOf(w),say:'',why:`${w[1]} = ${w[0]}`,tag:'단어',key:'wp'+w[1]}},
e_color(p,b){const c=pick(COLORS),wr=sample(COLORS.filter(x=>x!==c),2);const o=shuffle([c,...wr]);if(rnd(2))return {t:'choice',stem:'잘 듣고 알맞은 색을 찾아요',say:c[1],lang:'en-US',auto:1,opts:o.map(x=>colDot(x[2])),ans:o.indexOf(c),why:`${c[1]} = ${c[0]}`,tag:'색깔',key:'cl'+c[1]};
 return {t:'choice',stem:'이 색깔은 영어로?',big:colDot(c[2]).replace('46px','90px').replace('46px','90px'),opts:o.map(x=>x[1]),ans:o.indexOf(c),why:`${c[1]} = ${c[0]}`,tag:'색깔',key:'cp'+c[1]}},
e_numword(p){const n=rint(1,p.max);if(rnd(2))return Object.assign({t:'choice',stem:'숫자를 영어로 읽어 보세요',big:String(n),why:`${n} = ${NUMW[n-1]}`,tag:'숫자',key:'nw'+n,say:NUMW[n-1],lang:'en-US'},(()=>{const o=shuffle([n,...sample(NUMW.map((_,i)=>i+1).filter(x=>x!==n&&x<=p.max),3)]);return {opts:o.map(x=>NUMW[x-1]),ans:o.indexOf(n)}})());
 const near=[];for(let v=Math.max(1,n-4);v<=Math.min(p.max,n+4);v++)if(v!==n)near.push(v);const o=shuffle([n,...sample(near,3)]);return {t:'choice',stem:'잘 듣고 알맞은 숫자를 찾아요',say:NUMW[n-1],lang:'en-US',auto:1,opts:o.map(String),ans:o.indexOf(n),why:`${NUMW[n-1]} = ${n}`,tag:'숫자',key:'nl'+n}},
e_spell(p){const c=WORDS.filter(w=>p.len===3?w[1].length===3:w[1].length>=4&&w[1].length<=6);const w=pick(c),ch=w[1].split('');let t=shuffle(ch),g=0;while(t.join('')===w[1]&&g++<9)t=shuffle(ch);return {t:'order',stem:'알파벳을 순서대로 놓아 단어를 만들어요',big:w[2],tiles:t,answer:ch,say:w[1],lang:'en-US',why:`${w[2]} ${w[1]}`,tag:'철자',key:'sp'+w[1]}},
e_greet(){const [k,e]=pick(GREET);if(rnd(2))return C(`'${k}'를 영어로?`,e,sample(GREET.filter(x=>x[1]!==e).map(x=>x[1]),3),{cols:1,say:'',why:`${k} = ${e}`,tag:'회화',key:'g'+k});return C(`'${e}'의 뜻은?`,k,sample(GREET.filter(x=>x[0]!==k).map(x=>x[0]),3),{cols:1,say:e,lang:'en-US',auto:1,why:`${e} = ${k}`,tag:'회화',key:'gr'+k})},
e_opp(){const pr=pick(OPP_EN),[a,c]=rnd(2)?pr:[pr[1],pr[0]];return C(`'${a}'의 반대말은?`,c,sample(OPP_EN.filter(x=>x!==pr).flat().filter(x=>x!==a&&x!==c),3),{big:a,bigcls:'t',say:a,lang:'en-US',why:`${a} ↔ ${c}`,tag:'반대말',key:'o'+a})},
e_voc(){const [k,e]=pick(VOC);if(rnd(2))return C(`'${k}'은(는) 영어로?`,e,sample(VOC.filter(x=>x[1]!==e).map(x=>x[1]),3),{why:`${k} = ${e}`,tag:'어휘',key:'v'+k});return C(`'${e}'의 뜻은?`,k,sample(VOC.filter(x=>x[0]!==k).map(x=>x[0]),3),{say:e,lang:'en-US',why:`${e} = ${k}`,tag:'어휘',key:'vr'+e})},
e_sent(p){const s=pick(p.lv==='e'?SENT_EN_E:SENT_EN_H);let t=shuffle(s),g=0;while(t.join()===s.join()&&g++<9)t=shuffle(s);return {t:'order',stem:'단어를 순서대로 놓아 문장을 만들어요',tiles:t,answer:s,joiner:' ',say:s.join(' '),lang:'en-US',why:s.join(' ')+(/^(What|How|Where|When|Who|Why|Do|Does|Is|Are|Can|Will)$/.test(s[0])?'?':'.'),tag:'문장',key:'es'+s.join()}},
e_fill(){const [s,r,w,k]=pick(FILL_EN);return C('알맞은 말을 골라 문장을 완성해요',r,w,{big:s,bigcls:'st',cols:3,say:'',why:`${s.replace('___',r)} — ${k}`,tag:'문법',key:'f'+s})},
e_read(p){const pas=pick(READ.filter(x=>x.lv===p.lv)),[q,r,w]=pick(pas.q);return C(q,r,w,{passage:pas.p,cols:1,say:'',why:`정답: ${r}`,tag:'읽기',key:'rd'+q})}
};
const subjOf=g=>g[0]==='k'?'ko':g[0]==='m'?'ma':'en';
let TIER=0;
const BCAP={b:10,k:30,e12:100,e34:1000,e56:1000};
const SCALE=new Set(['m_add','m_sub','m_cmp_num','m_eq','m_parity','m_cmp_expr']);
/* 적응형 난이도: tier -1(쉬움) 0(기본) +1(어려움)에 따라 생성 매개변수 조정 */
function adjP(gn,p,b,t){if(!t)return p;const q=Object.assign({},p);
 if(SCALE.has(gn)&&q.max)q.max=Math.max(4,Math.min(BCAP[b]||100,Math.round(q.max*(t>0?1.5:.6))));
 if(/_read$/.test(gn)&&q.lv!==undefined)q.lv=Math.max(gn==='k_read'?1:0,Math.min(3,q.lv+t));
 if(gn==='e_listen_sent')q.hard=t>0?1:0;
 if(gn==='k_ant'&&(t>0||q.hard))q.hard=t>0?1:0;
 if(gn==='k_cho_quiz')q.three=t>0?1:0;
 if(gn==='k_josa'&&t>0)q.all=1;
 if(gn==='m_round'&&t>0)q.adv=1;
 if(gn==='m_money'&&q.lv!==undefined)q.lv=Math.max(0,Math.min(2,q.lv+t));
 if(gn==='m_clock'&&t<0)q.mode='hour';
 return q}
/* 약한 영역(정답률이 낮은 태그)이 더 자주 나오도록 가중 추첨 */
function weightedPick(pool,n){const tg=(S&&S.tags)||{},w=q=>{const x=tg[q.tag];return x&&x.q>=4?1+3*(1-x.ok/x.q):1};const rest=pool.slice(),out=[];
 while(out.length<n&&rest.length){const ws=rest.map(w),sum=ws.reduce((a,b)=>a+b,0);let r=Math.random()*sum,k=0;while(k<rest.length-1&&(r-=ws[k])>0)k++;out.push(rest.splice(k,1)[0])}
 return out}
function makeLesson(u,tier){const t=tier||0,seen=new Set(),n=u.n||8,pool=[],want=u.boss?n:n*2;let g=0;
 while(pool.length<want&&g++<want*14){let gn=u.gen,p=u.p;if(gn==='mix'){const m=pick(u.mix);gn=m[0];p=m[1]}const q=GEN[gn](adjP(gn,p||{},u.b,t),u.b);if(!q)continue;q.sub=subjOf(gn);const k=q.key||(q.stem+'|'+(q.big||''));if(seen.has(k))continue;seen.add(k);q.key=k;pool.push(q)}
 const out=(u.boss||pool.length<=n)?pool.slice(0,n):weightedPick(pool,n);
 while(out.length&&out.length<Math.min(n,6)){const q=Object.assign({},pick(out));out.push(q)}return out}
