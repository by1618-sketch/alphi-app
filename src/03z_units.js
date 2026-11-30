/* ===== 확장 단원 + 단원 빌드 ===== */
const P=PATHS;
P.ko.b.push(['다른 그림 찾기','🧩','k_odd',{}]);
P.ko.k.push(['끝 글자 찾기','🔚','k_last',{}],['다른 것 하나 찾기','🧩','k_odd',{}],['흉내 내는 말','🗣️','k_mimic',{}]);
P.ko.e12.push(['듣고 알맞은 그림','👂','k_listen_pic',{}],['몇 글자일까요','🔢','k_syl_count',{}],['초성 퀴즈','🔡','k_cho_quiz',{}],['은/는 · 이/가 고르기','🧷','k_josa',{}],['짧은 글 읽기','📖','k_read',{lv:1}]);
P.ko.e34.push(['조사 마스터','🧷','k_josa',{all:1}],['낱말 뜻 알기','📚','k_vocab',{}],['초성으로 낱말 맞히기','🔡','k_cho_quiz',{three:1}],['글 읽고 답하기','📖','k_read',{lv:2}],['시와 이야기 감상','🌙','k_lit',{lv:2}]);
P.ko.e56.push(['낱말 뜻 심화','📚','k_vocab',{lv:3}],['글 읽고 이해하기','📖','k_read',{lv:3}],['문학 감상','🌙','k_lit',{lv:3}]);
P.ma.k.push(['수 비교 20까지','⚖️','m_cmp_num',{max:20}],['동전 세기','🪙','m_money',{lv:0}]);
P.ma.e12.push(['홀수와 짝수','🎲','m_parity',{max:30}],['식 비교하기','⚖️','m_cmp_expr',{max:20}],['돈 계산','🪙','m_money',{lv:1}],['시계 읽기 (분)','🕑','m_clock',{mode:'min'}]);
P.ma.e34.push(['□가 있는 식 (큰 수)','❓','m_eq',{max:100}],['시간 계산','⏱️','m_elapsed',{}],['어림하기','🎯','m_round',{}],['삼각형·사각형의 각','📐','m_angle',{}],['막대그래프 읽기','📊','m_bar',{}],['가능성','🎲','m_chance',{}],['거스름돈','🪙','m_money',{lv:2}]);
P.ma.e56.push(['비례식','⚖️','m_ratio',{}],['평균 구하기','📊','m_avg',{}],['직육면체 부피','📦','m_vol',{}],['최대공약수 · 최소공배수','🧬','m_gcd',{}],['올림 · 버림 · 반올림','🎯','m_round',{adv:1}]);
P.en.b.push(['숫자 1-5 영어로','🔢','e_numword',{max:5}]);
P.en.k.push(['요일 영어로','📅','e_cal',{mode:'day'}],['몸 단어 듣기','👂','e_word_pic',{cat:'몸',dir:'listen'}]);
P.en.e12.push(['요일과 달','📅','e_cal',{mode:'both'}],['듣고 문장 고르기','🎧','e_listen_sent',{}],['복수형','🧮','e_plural',{easy:1}],['전치사 in · on · under','📍','e_prep',{loc:1}],['읽기 입문','📖','e_read',{lv:0}]);
P.en.e34.push(['과거형 동사','⏪','e_past',{}],['의문사 골라 쓰기','❓','e_wh',{}],['듣고 문장 고르기 2','🎧','e_listen_sent',{hard:1}],['짧은 글 읽기 2','📖','e_read',{lv:2}]);
P.en.e56.push(['불규칙 과거형','⏪','e_past',{irr:1}],['의문사 마스터','❓','e_wh',{}],['듣고 문장 고르기 3','🎧','e_listen_sent',{hard:1}],['긴 글 읽기','📖','e_read',{lv:3}]);
P.en.b.push(['탈것 단어','🚗','e_word_pic',{cat:'탈것',dir:'listen'}],['자연 단어','🌤️','e_word_pic',{cat:'자연',dir:'listen'}]);
P.ma.b.push(['별과 하트 도형','⭐','m_shape',{pool:5}],['10까지 세어요','🔟','m_count',{max:10}],['숫자 소리 듣기 2','👂','m_hear',{max:10}]);
P.ko.b.push(['동물 소리 맞히기','🐶','k_animal_sound',{}]);
P.en.e34.push(['전치사 더 알아보기','📍','e_prep',{}]);
P.en.e56.push(['복수형 심화','🧮','e_plural',{adv:1}]);
const UNITS={};const ORDER={};
for(const s of Object.keys(PATHS)){ORDER[s]={};for(const b of Object.keys(PATHS[s])){const raw=PATHS[s][b];
 const arr=raw.map((u,i)=>({id:`${s}.${b}.${i}`,s,b,i,t:u[0],ic:u[1],gen:u[2],p:u[3],n:u[4]||8}));
 arr.push({id:`${s}.${b}.boss`,s,b,i:arr.length,t:BOSS[s][0],ic:BOSS[s][1],gen:'mix',mix:raw.filter(u=>u[2]!=='k_trace'&&u[2]!=='e_trace').map(u=>[u[2],u[3]]),n:12,boss:true});
 ORDER[s][b]=arr;arr.forEach(u=>UNITS[u.id]=u)}}
