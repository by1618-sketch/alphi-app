/* ===== 직접 조작 활동 · 학습 목표 · 알반(0~2세) 단원 ===== */
const CATE={과일:'fruit',동물:'animal',탈것:'vehicle',자연:'nature',물건:'thing',음식:'food',몸:'body'};
const catPool=()=>Object.keys(CATE).filter(c=>WORDS.filter(w=>w[3]===c).length>=4);
const bigNum=t=>`<span style="font-size:42px;line-height:1">${t}</span>`;
const sortQ=(stem,bins,items,x={})=>Object.assign({t:'sort',stem,bins,items:shuffle(items),tag:'분류',tip:''},x);
const findQ=(stem,cells,x={})=>Object.assign({t:'find',stem,cells,need:cells.filter(c=>c.t).length,tag:'찾기'},x);
const BIGLOOK=(h,sz)=>`<div style="font-size:${sz||96}px;line-height:1.1">${h}</div>`;
const STORY=[['아침에 일어났어요','세수를 했어요','밥을 먹었어요'],['씨앗을 심었어요','물을 주었어요','예쁜 꽃이 피었어요'],['비가 와요','우산을 펼쳤어요','학교에 갔어요'],['엄마가 반죽을 만들었어요','오븐에 구웠어요','맛있는 빵이 나왔어요'],['토끼가 당근을 발견했어요','당근을 뽑았어요','집에 가져가 먹었어요'],['공이 굴러갔어요','아이가 공을 쫓아갔어요','공을 잡았어요'],['해가 졌어요','달이 떠올랐어요','아기가 잠이 들었어요'],['손을 씻었어요','식탁에 앉았어요','맛있게 밥을 먹었어요']];
const CAUSE=[['비가 와서','우산을 썼어요',['수영복을 입었어요','선풍기를 틀었어요','아이스크림을 먹었어요']],['너무 추워서','두꺼운 옷을 입었어요',['반팔을 입었어요','수영을 했어요','부채질을 했어요']],['배가 고파서','밥을 먹었어요',['잠을 잤어요','책을 읽었어요','공을 찼어요']],['졸려서','잠을 잤어요',['달리기를 했어요','밥을 지었어요','노래를 불렀어요']],['손이 더러워서','손을 씻었어요',['신발을 신었어요','가방을 멨어요','불을 껐어요']],['아침이 되어서','해가 떴어요',['달이 떴어요','별이 반짝였어요','밤이 되었어요']],['목이 말라서','물을 마셨어요',['모자를 썼어요','그림을 그렸어요','문을 닫았어요']],['친구가 넘어져서','일으켜 주었어요',['웃으며 지나갔어요','먼저 달려갔어요','모른 척했어요']]];
const CVC=[['cat','🐱','a'],['dog','🐶','o'],['pig','🐷','i'],['hat','🧢','a'],['bus','🚌','u'],['sun','☀️','u'],['bag','🎒','a'],['bed','🛏️','e'],['pen','🖊️','e'],['box','📦','o'],['fox','🦊','o'],['hen','🐔','e'],['bug','🐛','u'],['web','🕸️','e']];
const RHYME=[['cat','hat'],['bug','mug'],['pen','hen'],['sun','bun'],['dog','log'],['bag','tag'],['box','fox'],['pig','wig']];
const LOOKW=['과일','동물','탈것'];
const AGAME=[['강아지','🐶','멍멍'],['고양이','🐱','야옹'],['오리','🦆','꽥꽥'],['소','🐮','음메'],['돼지','🐷','꿀꿀'],['닭','🐔','꼬꼬댁']];
const BODY=[['눈','👁️'],['코','👃'],['손','✋'],['귀','👂'],['입','👄'],['발','🦶']];
const spread=(arr,k)=>shuffle(arr).slice(0,k);
Object.assign(GEN,{
/* ---- 분류(끌어서 나누기) ---- */
k_sort_cat(p){const cs=sample(catPool(),2),items=[];cs.forEach((c,bi)=>sample(WORDS.filter(w=>w[3]===c),3).forEach(w=>items.push({l:wlab(w),b:bi})));
 return sortQ('알맞은 곳으로 끌어다 놓아요',cs,items,{why:`${cs[0]}과(와) ${cs[1]}(으)로 나눴어요.`,key:'ks'+cs.join(),goal:'ko.3.word'})},
e_sort_cat(p){const cs=sample(catPool(),2),items=[];cs.forEach((c,bi)=>sample(WORDS.filter(w=>w[3]===c),3).forEach(w=>items.push({l:wlabE(w),b:bi})));
 return sortQ('같은 종류끼리 나누어 봐요',cs.map(c=>CATE[c]),items,{why:`${CATE[cs[0]]} / ${CATE[cs[1]]}`,key:'es'+cs.join(),tag:'단어 분류'})},
m_sort_num(p){const piv=rint(3,p.max-2),pool=[];for(let i=1;i<=p.max;i++)if(i!==piv)pool.push(i);const sm=pool.filter(x=>x<piv),bg=pool.filter(x=>x>piv),a=sample(sm,Math.min(3,sm.length)),b=sample(bg,Math.min(3,bg.length));
 return sortQ(`${piv}보다 작은 수와 큰 수로 나눠요`,[`${piv}보다 작아요`,`${piv}보다 커요`],[...a.map(n=>({l:bigNum(n),b:0})),...b.map(n=>({l:bigNum(n),b:1}))],{why:`${piv}보다 작은 수와 큰 수로 나눴어요.`,key:'ms'+piv+a+b,tag:'수 비교',goal:'ma.1.cmp'})},
m_sort_parity(p){const pool=Array.from({length:p.max},(_,i)=>i+1),odd=sample(pool.filter(x=>x%2),3),ev=sample(pool.filter(x=>x%2===0),3);
 return sortQ('홀수와 짝수로 나눠요',['홀수','짝수'],[...odd.map(n=>({l:bigNum(n),b:0})),...ev.map(n=>({l:bigNum(n),b:1}))],{why:'둘씩 짝이 지어지면 짝수, 하나가 남으면 홀수예요.',key:'mp'+odd+ev,tag:'홀짝'})},
/* ---- 수 모형 움직이기(바구니) ---- */
m_basket(p){const e=pick(EMO),mode=p.mode||'put';let n,k,stem,why;
 if(mode==='split'){n=rint(3,Math.max(3,p.max));k=rint(1,n-1);stem=`${n}개를 두 묶음으로 가를 거예요. 바구니에 ${k}개를 옮겨 보세요`;why=`${n} = ${k} + ${n-k}`}
 else if(mode==='take'){n=rint(4,Math.max(4,p.max));k=rint(1,n-1);stem=`${n}개 중에서 ${k}개를 먹었어요. 먹은 ${k}개를 바구니로 옮겨요`;why=`${n} − ${k} = ${n-k}`}
 else{k=rint(1,p.max);n=Math.min(p.max+3,k+rint(2,4));stem=`바구니에 ${k}개만 담아요`;why=`${k}개를 담았어요.`}
 return {t:'basket',stem,n,target:k,e,why,tag:mode==='put'?'세기':'가르기',key:'bk'+mode+n+'_'+k+e,goal:mode==='put'?'ma.1.count':'ma.2.num'}},
/* ---- 숨은 그림 찾기 ---- */
m_find_num(p){const t=rint(0,9),k=rint(2,4),cells=[];for(let i=0;i<k;i++)cells.push({l:bigNum(t),t:1});
 const others=[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==t);while(cells.length<12)cells.push({l:bigNum(pick(others)),t:0});
 return findQ(`숨어 있는 숫자 '${t}'을(를) 모두 찾아요`,shuffle(cells),{why:`숫자 ${t}이(가) ${k}개 있었어요.`,key:'mf'+t+rnd(9999),goal:'ma.1.count'})},
m_find_obj(p){const t=pick(EMO),k=rint(2,4),cells=[];for(let i=0;i<k;i++)cells.push({l:em(t),t:1});
 const others=EMO.filter(x=>x!==t);while(cells.length<12)cells.push({l:em(pick(others)),t:0});
 return findQ('똑같은 그림을 모두 찾아요',shuffle(cells),{why:`${k}개 있었어요.`,key:'mo'+t+rnd(9999),goal:'ma.1.count',tag:'세기'})},
k_find_jamo(p){const set=pick([['ㄱ','ㅋ','ㄲ'],['ㄴ','ㄹ','ㅁ'],['ㅂ','ㅍ','ㅃ'],['ㅅ','ㅈ','ㅊ'],['ㅏ','ㅓ','ㅑ'],['ㅗ','ㅜ','ㅛ'],['ㅡ','ㅣ','ㅢ']]),t=pick(set),k=rint(2,4),cells=[];
 for(let i=0;i<k;i++)cells.push({l:bigNum(t),t:1});const oth=set.filter(x=>x!==t);while(cells.length<12)cells.push({l:bigNum(pick(oth)),t:0});
 return findQ(`'${t}'을(를) 모두 찾아요 (소리: ${JNAME[t]||t})`,shuffle(cells),{say:JNAME[t],auto:1,why:`'${t}'은(는) '${JNAME[t]||t}'(이)라고 읽어요.`,key:'kfj'+t+rnd(9999),tag:'자모',goal:'ko.2.jamo'})},
e_find_letter(p){const set=pick([['b','d','p','q'],['m','n','w'],['E','F','L'],['O','Q','C'],['i','j','l'],['u','v','y'],['A','H','K']]),t=pick(set),k=rint(2,4),cells=[];
 for(let i=0;i<k;i++)cells.push({l:bigNum(t),t:1});const oth=set.filter(x=>x!==t);while(cells.length<12)cells.push({l:bigNum(pick(oth)),t:0});
 return findQ(`'${t}'을(를) 모두 찾아요`,shuffle(cells),{say:t,lang:'en-US',auto:1,why:`'${t}'만 골랐어요.`,key:'efl'+t+rnd(9999),tag:'알파벳',goal:'en.2.abc'})},
/* ---- 짝 맞추기 ---- */
k_match_pic(p){const ws=sample(WORDS,4);return {t:'match',stem:'그림과 낱말을 짝지어요',pairs:ws.map(w=>[w[2],w[0]]),lang:'ko-KR',nosay:1,why:'그림과 낱말을 모두 이었어요.',tag:'낱말',key:'kmp'+ws.map(w=>w[0]),goal:'ko.3.word'}},
e_match_pic(p){const ws=sample(WORDS,4);return {t:'match',stem:'그림과 영어 단어를 짝지어요',pairs:ws.map(w=>[w[2],w[1]]),nosay:1,why:'그림과 영어 단어를 모두 이었어요.',tag:'단어',key:'emp'+ws.map(w=>w[1]),goal:'en.1.sound'}},
m_match_num(p){const ns=sample([1,2,3,4,5,6,7,8].filter(n=>n<=Math.max(5,p.max||8)),4),e=pick(EMO);return {t:'match',stem:'그림의 개수와 숫자를 짝지어요',pairs:ns.map(n=>[e.repeat(n),String(n)]),nosay:1,why:'개수와 숫자를 모두 이었어요.',tag:'세기',key:'mmn'+ns+e,goal:'ma.1.count'}},
/* ---- 이야기 독해 ---- */
k_story_order(p){const s=pick(STORY);let t=shuffle(s),g=0;while(t.join()===s.join()&&g++<9)t=shuffle(s);return {t:'order',stem:'이야기가 일어난 순서대로 놓아요',tiles:t,answer:s,joiner:' → ',why:s.join(' → '),tag:'사건 순서',key:'kso'+s[0],goal:'ko.5.read'}},
k_cause(p){const c=pick(CAUSE);return C(`'${c[0]}' 다음에 알맞은 말은?`,c[1],c[2],{cols:1,why:`${c[0]} ${c[1]}.`,tag:'원인과 결과',key:'kc'+c[0],goal:'ko.5.read'})},
/* ---- 영어 파닉스 ---- */
e_cvc(p){const w=pick(CVC),ch=w[0].split('');let t=shuffle(ch),g=0;while(t.join('')===w[0]&&g++<9)t=shuffle(ch);return {t:'order',stem:'소리를 듣고 알파벳을 순서대로 놓아요',big:emi(w[1]),tiles:t,answer:ch,say:w[0],lang:'en-US',auto:1,why:`${w[0]}: ${ch.join(' - ')}`,tag:'파닉스',key:'cvc'+w[0],goal:'en.3.phonics'}},
e_vowel(p){const w=pick(CVC),vs=['a','e','i','o','u'];return C(`'${w[0]}' 가운데 소리는 어느 글자일까요?`,w[2],vs.filter(v=>v!==w[2]).slice(0,3),{big:emi(w[1]),say:w[0],lang:'en-US',auto:1,why:`${w[0]}의 가운데 글자는 '${w[2]}'예요.`,tag:'단모음',key:'ev'+w[0],goal:'en.3.phonics'})},
e_rhyme(p){const r=pick(RHYME),a=rnd(2),base=r[a],ans=r[1-a],pool=RHYME.flat().filter(x=>x.slice(-2)!==base.slice(-2));return C(`'${base}'와(과) 끝소리가 같은 단어는?`,ans,sample(pool,3),{say:base,lang:'en-US',auto:1,why:`${base} - ${ans}, 끝소리가 같아요.`,tag:'라임',key:'er'+base,goal:'en.3.phonics'})},
/* ---- 알반(0~2세) : 보호자와 함께 보고 말하기 ---- */
k_look_word(p){const w=pick(WORDS.filter(x=>LOOKW.includes(x[3])));return {t:'look',stem:'같이 보고 말해요',big:BIGLOOK(emi(w[2])),say:w[0],auto:1,tip:`"${w[0]}!" 하고 또렷하게 말해 주세요. 아이가 따라 하면 크게 칭찬해 주세요.`,why:'',tag:'낱말 듣기',key:'klw'+w[0],goal:'ko.1.sound'}},
k_look_sound(p){const a=pick(AGAME);return {t:'look',stem:'어떤 소리가 날까요?',big:BIGLOOK(emi(a[1])),say:a[2],auto:1,tip:`"${a[0]}는 ${a[2]}!" 하며 함께 소리를 내 보세요.`,why:'',tag:'동물 소리',key:'kls'+a[0],goal:'ko.1.sound'}},
k_look_body(p){const w=pick(BODY);return {t:'look',stem:`${w[0]}은(는) 어디 있을까요?`,big:BIGLOOK(emi(w[1])),say:w[0],auto:1,tip:`아이의 ${josa(w[0],'을','를')} 살짝 짚으며 "${w[0]}"이라고 말해 주세요. 보호자 얼굴에서도 함께 찾아 보세요.`,why:'',tag:'몸 이름',key:'klb'+w[0],goal:'ko.1.sound'}},
m_look_count(p){const n=rint(1,3),e=pick(EMO);return {t:'look',stem:'하나, 둘, 셋 세어 봐요',big:dots(n,e),say:NAT.slice(1,n+1).join(' '),auto:1,tip:`손가락으로 하나씩 짚으며 "${NAT.slice(1,n+1).join(', ')}" 하고 천천히 세어 주세요.`,why:'',tag:'세기',key:'mlc'+n+e,goal:'ma.1.count'}},
e_look_color(p){const c=pick(COLORS.slice(0,7));return {t:'look',stem:`${c[0]}색이에요`,big:`<span style="display:inline-block;width:130px;height:130px;border-radius:50%;background:${c[2]};border:5px solid #23264F"></span>`,say:c[1],lang:'en-US',auto:1,tip:`"${c[0]}색, ${c[1]}!" 하고 말한 뒤 주변에서 같은 색 물건을 함께 찾아 보세요.`,why:'',tag:'색깔',key:'elc'+c[1],goal:'en.1.sound'}},
e_look_animal(p){const w=pick(WORDS.filter(x=>x[3]==='동물'));return {t:'look',stem:`${w[0]}, 영어로는?`,big:BIGLOOK(emi(w[2])),say:w[1],lang:'en-US',auto:1,tip:`"${w[1]}!" 하고 말하며 동물 흉내도 함께 내 보세요.`,why:'',tag:'영어 소리',key:'ela'+w[1],goal:'en.1.sound'}}
});
/* 새 생성기도 조사 보정을 거치게 함 */
for(const k of ['k_sort_cat','e_sort_cat','m_sort_num','m_sort_parity','m_basket','m_find_num','m_find_obj','k_find_jamo','e_find_letter','k_match_pic','e_match_pic','m_match_num','k_story_order','k_cause','e_cvc','e_vowel','e_rhyme','k_look_word','k_look_sound','k_look_body','m_look_count','e_look_color','e_look_animal']){const f=GEN[k];GEN[k]=function(){return fixDeep(f.apply(this,arguments))}}

/* ---------- 학습 목표 체계 ---------- */
/* 항목: [생성기, 매개변수, 가장 낮은 반, 가장 높은 반] — 반 순서 a,b,k,e12,e34,e56 = 0..5 */
const BORD=['a','b','k','e12','e34','e56'];
const GOALS=[
 {id:'ko.1.sound',s:'ko',st:1,n:'소리 듣고 낱말 알기',g:[['k_look_word',{},0,1],['k_look_sound',{},0,1],['k_look_body',{},0,1],['k_listen_pic',{},0,2],['k_animal_sound',{},1,2],['k_mimic',{},2,3]]},
 {id:'ko.2.jamo',s:'ko',st:2,n:'자음·모음과 소리',g:[['k_jamo_hear',{set:'c1'},1,2],['k_jamo_hear',{set:'v1'},1,2],['k_find_jamo',{},1,3],['k_trace',{set:'c1'},1,3],['k_jamo_hear',{set:'t2'},3,3]]},
 {id:'ko.2.syl',s:'ko',st:2,n:'글자 만들기와 받침',g:[['k_syl',{},2,3],['k_syl',{bat:1},3,4],['k_bat',{},3,4],['k_syl_count',{},3,4]]},
 {id:'ko.3.word',s:'ko',st:3,n:'낱말 읽고 만들기',g:[['k_init',{easy:1},1,2],['k_match_pic',{},1,3],['k_sort_cat',{},1,4],['k_word_build',{n:2},2,3],['k_last',{},2,3],['k_cho_quiz',{},3,4]]},
 {id:'ko.4.sent',s:'ko',st:4,n:'문장 만들기와 조사',g:[['k_sent',{lv:'e'},3,4],['k_josa',{},3,4],['k_sent',{lv:'h'},4,5]]},
 {id:'ko.5.read',s:'ko',st:5,n:'이야기 이해하기',g:[['k_story_order',{},2,5],['k_cause',{},2,5],['k_read',{lv:1},3,4],['k_read',{lv:2},4,5],['k_read',{lv:3},5,5]]},
 {id:'ko.6.vocab',s:'ko',st:6,n:'어휘와 맞춤법',g:[['k_vocab',{},4,5],['k_ant',{},3,5],['k_spell',{},4,5],['k_hon',{},4,5],['k_prov',{},4,5],['k_idiom',{},5,5],['k_hanja',{},5,5],['k_lit',{lv:2},4,5]]},
 {id:'ma.1.count',s:'ma',st:1,n:'수 세기와 숫자',g:[['m_look_count',{},0,1],['m_count',{max:5},0,2],['m_hear',{max:5},1,2],['m_basket',{max:5,mode:'put'},1,3],['m_match_num',{max:8},1,3],['m_find_num',{},1,3],['m_find_obj',{},1,3]]},
 {id:'ma.1.cmp',s:'ma',st:1,n:'많고 적음, 크고 작음',g:[['m_cmp_groups',{max:5},0,2],['m_cmp_num',{max:10},2,3],['m_sort_num',{max:10},2,3]]},
 {id:'ma.1.order',s:'ma',st:1,n:'순서와 규칙',g:[['m_next',{max:10,step:1},1,3],['m_pattern',{},2,4]]},
 {id:'ma.1.shape',s:'ma',st:1,n:'도형 알아보기',g:[['m_shape',{pool:4},1,2],['m_shape',{pool:10},2,3]]},
 {id:'ma.2.num',s:'ma',st:2,n:'수의 구성(모으기·가르기)',g:[['m_basket',{max:8,mode:'split'},2,3],['m_basket',{max:10,mode:'take'},2,3],['m_make10',{},2,4],['m_add',{max:5,vis:1},2,3],['m_sub',{max:5,vis:1},2,3]]},
 {id:'ma.3.add',s:'ma',st:3,n:'덧셈과 뺄셈',g:[['m_add',{max:20},3,4],['m_sub',{max:20},3,4],['m_add2',{},3,5],['m_eq',{max:20},3,5]]},
 {id:'ma.4.mul',s:'ma',st:4,n:'곱셈과 나눗셈',g:[['m_mul',{a:[2,5]},3,4],['m_mul',{a:[2,9]},4,5],['m_mul2',{},4,5],['m_div',{},4,5]]},
 {id:'ma.4.frac',s:'ma',st:4,n:'분수와 소수',g:[['m_frac_pie',{},4,5],['m_frac_cmp',{},5,5],['m_frac_add',{},5,5],['m_dec',{},5,5]]},
 {id:'ma.4.meas',s:'ma',st:4,n:'시간·길이·돈',g:[['m_clock',{mode:'hour'},3,4],['m_unit',{},4,5],['m_money',{lv:1},3,5],['m_elapsed',{},4,5],['m_area',{},5,5]]},
 {id:'ma.4.data',s:'ma',st:4,n:'자료와 가능성',g:[['m_bar',{},4,5],['m_chance',{},4,5],['m_avg',{},5,5]]},
 {id:'ma.5.think',s:'ma',st:5,n:'수학 사고력',g:[['m_sort_parity',{max:30},3,4],['m_pattern',{},3,5],['m_word',{lv:1},3,4],['m_word',{lv:2},4,5],['m_factor',{},5,5],['m_ratio',{},5,5],['m_ops',{},5,5]]},
 {id:'en.1.sound',s:'en',st:1,n:'영어 소리와 사물 이름',g:[['e_look_color',{},0,1],['e_look_animal',{},0,1],['e_word_pic',{dir:'listen'},0,3],['e_match_pic',{},1,3],['e_color',{},1,3]]},
 {id:'en.2.abc',s:'en',st:2,n:'알파벳',g:[['e_letter',{set:'A-F'},1,2],['e_find_letter',{},1,3],['e_case',{},2,3],['e_letter',{set:'G-Z'},2,3]]},
 {id:'en.3.phonics',s:'en',st:3,n:'파닉스',g:[['e_phonics',{},2,4],['e_vowel',{},2,4],['e_cvc',{},2,4],['e_rhyme',{},3,4],['e_spell',{len:3},2,3]]},
 {id:'en.4.word',s:'en',st:4,n:'단어',g:[['e_word_pic',{dir:'pic'},2,4],['e_sort_cat',{},2,4],['e_numword',{max:10},2,3],['e_opp',{},3,5],['e_voc',{},4,5],['e_cal',{mode:'day'},2,4]]},
 {id:'en.5.sent',s:'en',st:5,n:'문장 만들기',g:[['e_greet',{},3,5],['e_listen_sent',{},3,4],['e_sent',{lv:'e'},4,4],['e_fill',{},4,5],['e_plural',{easy:1},3,4],['e_prep',{loc:1},3,4],['e_wh',{},4,5],['e_past',{},5,5]]},
 {id:'en.6.read',s:'en',st:6,n:'영어 읽기',g:[['e_read',{lv:0},3,3],['e_read',{lv:1},4,4],['e_read',{lv:2},5,5]]}];
const GOALBY={};GOALS.forEach(g=>GOALBY[g.id]=g);
const G2G={};GOALS.forEach(g=>g.g.forEach(e=>{if(!G2G[e[0]])G2G[e[0]]=g.id}));
for(const k of Object.keys(GEN)){const f=GEN[k];GEN[k]=function(){const q=f.apply(this,arguments);if(q&&!q.goal&&G2G[k])q.goal=G2G[k];return q}}
const goalEntries=(g,b)=>{const bi=BORD.indexOf(b);return g.g.filter(e=>bi>=e[2]&&bi<=e[3])};
/* ---------- 단원: 알반 신설 + 직접 조작 단원 ---------- */
PATHS.ko.a=[['소리와 이름 놀이','👂','k_look_word',{}],['동물 소리','🐶','k_look_sound',{}],['내 몸 이름','👃','k_look_body',{}],['그림 찾기 놀이','🔎','k_listen_pic',{}]];
PATHS.ma.a=[['하나 둘 셋','🍎','m_look_count',{}],['많다 적다 (함께)','⚖️','m_cmp_groups',{max:3}],['개수 찾기','🎈','m_count',{max:3}]];
PATHS.en.a=[['색깔 소리','🎨','e_look_color',{}],['동물 영어 소리','🐶','e_look_animal',{}],['그림 단어 듣기','👂','e_word_pic',{cat:'동물',dir:'listen'}]];
PATHS.ko.b.push(['같은 종류 모으기','🧺','k_sort_cat',{}],['그림과 낱말 잇기','🔗','k_match_pic',{}]);
PATHS.ko.k.push(['글자 숨바꼭질','🔍','k_find_jamo',{}],['낱말 분류 놀이','🧺','k_sort_cat',{}],['이야기 순서 놀이','📖','k_story_order',{}]);
PATHS.ko.e12.push(['왜 그랬을까요','💡','k_cause',{}]);
PATHS.ko.e34.push(['사건 순서 이야기','📖','k_story_order',{}],['원인과 결과','💡','k_cause',{}]);
PATHS.ma.b.push(['바구니에 담기','🧺','m_basket',{max:5,mode:'put'}],['숫자 숨바꼭질','🔍','m_find_num',{}],['개수와 숫자 잇기','🔗','m_match_num',{max:5}]);
PATHS.ma.k.push(['10까지 바구니 담기','🧺','m_basket',{max:10,mode:'put'}],['가르기 놀이','✂️','m_basket',{max:8,mode:'split'}],['작은 수 큰 수 나누기','🧺','m_sort_num',{max:10}],['같은 그림 찾기','🔍','m_find_obj',{}],['개수와 숫자 짝','🔗','m_match_num',{max:8}]);
PATHS.ma.e12.push(['가져가면 몇 개','🧺','m_basket',{max:12,mode:'take'}],['홀수 짝수 나누기','🧺','m_sort_parity',{max:30}]);
PATHS.en.b.push(['그림과 단어 잇기','🔗','e_match_pic',{}],['글자 숨바꼭질','🔍','e_find_letter',{}]);
PATHS.en.k.push(['단어 분류 놀이','🧺','e_sort_cat',{}],['알파벳 숨바꼭질','🔍','e_find_letter',{}],['가운데 소리 찾기','🎧','e_vowel',{}],['단어 만들기 CVC','🧱','e_cvc',{}]);
PATHS.en.e12.push(['끝소리 같은 단어','🎵','e_rhyme',{}],['가운데 소리 찾기','🎧','e_vowel',{}],['단어 만들기 CVC','🧱','e_cvc',{}]);
buildUnits();
