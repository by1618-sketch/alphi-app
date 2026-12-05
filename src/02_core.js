/* ===== 알파이 core: 유틸 · 상태 · 사운드 · 캐릭터 · 장면 ===== */
const $=(s,r=document)=>r.querySelector(s);
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)], rint=(a,b)=>a+rnd(b-a+1);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,k)=>shuffle(a).slice(0,k);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dago=n=>{const d=new Date();d.setDate(d.getDate()-n);return dkey(d)};
const jongOf=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172?c%28:0};
const josa=(w,a,b)=>w+(jongOf(w)?a:b);
const SUBJ={ko:{n:'한글',e:'가',c:'ko'},ma:{n:'수학',e:'π',c:'ma'},en:{n:'영어',e:'A',c:'en'}};
const YB=b=>b==='a'||b==='b';
const SEED_ICO='<svg viewBox="0 0 24 24" width="1em" height="1em" style="vertical-align:-.12em" aria-hidden="true"><path d="M12 3c5 4 6 9 3.5 13.5C14 19 10 19 8.5 16.5 6 12 7 7 12 3z" fill="#C98A4B" stroke="#6B4423" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.5 7c-1.5 3-1.5 6 0 9" fill="none" stroke="#FFE2B8" stroke-width="1.5" stroke-linecap="round"/><path d="M12 3c.5-1.2 1.6-1.8 2.8-1.6" fill="none" stroke="#5BBF6A" stroke-width="1.6" stroke-linecap="round"/></svg>';
const BANDS=[
 {id:'a',n:'알반',e:'🥚',d:'0~2세 · 보호자와 함께 보고 듣는 짧은 놀이'},
 {id:'b',n:'씨앗반',e:SEED_ICO,d:'만 3~4세 · 보호자와 함께 소리·그림 놀이'},
 {id:'k',n:'새싹반',e:'🌱',d:'5~7세 · 글자와 숫자 첫걸음'},
 {id:'e12',n:'줄기반',e:'🌿',d:'초등 1~2학년'},
 {id:'e34',n:'나무반',e:'🌳',d:'초등 3~4학년'},
 {id:'e56',n:'숲반',e:'🌲',d:'초등 5~6학년'}];
const bandOf=id=>BANDS.find(b=>b.id===id)||BANDS[1];

/* ---------- 상태 ---------- */
const KEY='alphi.v2';
const DEF=()=>({v:2,name:'',band:'',pet:'alphi',xp:0,pieces:0,streak:0,last:'',ticket:0,units:{},srs:[],
 day:{k:'',lessons:0,ok:0,rev:0,box:false},hist:{},own:{hats:['none'],pets:['alphi']},hat:'none',badges:{},
 set:{snd:true,voice:true,limit:0},seen:false,tot:{q:0,ok:0},subj:{ko:{q:0,ok:0},ma:{q:0,ok:0},en:{q:0,ok:0}},lastSubj:'ko',viewBand:'',adapt:{}});
let S;
function load(){try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(DEF(),JSON.parse(r))}catch(e){}
 if(!S)S=DEF();const d=DEF();for(const k of ['set','own','day','tot','subj'])S[k]=Object.assign({},d[k],S[k]);
 if(S.seen&&S.name&&(!/[가-힣A-Za-z]/.test(S.name)||/[ㄱ-ㅎㅏ-ㅣ]/.test(S.name)))S.fixName=true;
 if(S.day.k!==dkey())S.day={k:dkey(),lessons:0,ok:0,rev:0,box:false}}
let SAVEWARN=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!SAVEWARN){SAVEWARN=1;setTimeout(()=>{try{toast('이 기기에서는 기록을 저장할 수 없어요. 사생활 보호 모드라면 끄고 다시 열어 주세요')}catch(_){}},400)}}}
const lvOf=xp=>Math.floor(Math.sqrt(xp/30))+1, lvNeed=l=>30*l*l;

/* ---------- 사운드 · 음성 ---------- */
let AC;
function tone(f,d,type='sine',v=.12,delay=0){if(!S.set.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+delay,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const SFX={tap(){tone(520,.05,'triangle',.06)},ok(){const c=(typeof L!=='undefined'&&L&&L.combo)||1,n=Math.min(Math.max(c-1,0),6),b=[523,587,659,784,880,1047,1175][n];tone(b,.13,'triangle',.13);tone(b*1.5,.24,'triangle',.11,.08);if(c>=3)tone(b*2,.22,'sine',.08,.16)},no(){tone(262,.16,'sine',.1);tone(196,.28,'sine',.09,.12)},
 win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.25,'triangle',.12,i*.11))},coin(){tone(1200,.08,'square',.05);tone(1600,.14,'square',.05,.07)},hit(){tone(300,.1,'square',.08);tone(120,.2,'sawtooth',.08,.05)}};
function buzz(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
/* 음성 선택: 기기에 있는 음성 중 자연스러운 것을 우선(이름 점수 + 기기 내장 우대) */
const VOICE_PREF={ko:['yuna','sun-hi','sunhi','heami','google','premium','enhanced','natural'],en:['samantha','ava','allison','aria','jenny','google us','premium','enhanced','natural']};
let VCACHE={};
function pickVoice(lang){const pre=(lang||'ko-KR').slice(0,2);if(VCACHE[pre])return VCACHE[pre];let vs=[];try{vs=speechSynthesis.getVoices()||[]}catch(e){}
 const cand=vs.filter(x=>x.lang&&x.lang.replace('_','-').toLowerCase().startsWith(pre));if(!cand.length)return null;
 const want=VOICE_PREF[pre]||[],score=v=>{const n=(v.name||'').toLowerCase();let sc=0;want.forEach((w,i)=>{if(n.includes(w))sc=Math.max(sc,want.length-i)});if(pre==='en'&&/en[-_]us/i.test(v.lang))sc+=2;if(v.localService)sc+=1;return sc};
 cand.sort((a,b)=>score(b)-score(a));return (VCACHE[pre]=cand[0])}
try{speechSynthesis.addEventListener('voiceschanged',()=>{VCACHE={}})}catch(e){}
function voiceInfo(){let n=0,ko=null;try{const vs=speechSynthesis.getVoices()||[];n=vs.filter(x=>x.lang&&/^ko/i.test(x.lang.replace('_','-'))).length;ko=pickVoice('ko-KR')}catch(e){}return {n,name:ko&&ko.name,ok:'speechSynthesis' in window}}
function say(t,lang){if(!S.set.voice||!('speechSynthesis' in window)||!t)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lang||'ko-KR';u.rate=lang==='en-US'?(/\s/.test(String(t).trim())?.8:.7):.85;u.pitch=1.05;const v=pickVoice(lang);if(v)u.voice=v;setTimeout(()=>{try{speechSynthesis.speak(u)}catch(e){}},60)}catch(e){}}

/* ---------- 캐릭터 ---------- */
const CH={
 alphi:{n:'알파이',g:'α',c:['#FFF1A8','#FFC93C','#E69A00'],top:50,fy:121,gy:0,d:'알에서 갓 깬 병아리. 배울수록 쑥쑥 자라요.',how:'처음부터 함께해요'},
 pi:{n:'파이',g:'π',c:['#BCD6FF','#4D8BFF','#2A5BD1'],top:44,fy:132,gy:0,pin:[146,96],d:'수의 바다에서 온 물방울 친구. 계산을 좋아해요.',how:'수학 첫 지역을 클리어하면 만나요'},
 delta:{n:'델타',g:'Δ',c:['#FFC1BA','#FF6B6B','#D63E3E'],top:30,fy:128,gy:0,d:'영어 숲의 불꽃 친구. 말하기를 좋아해요.',how:'영어 첫 지역을 클리어하면 만나요'},
 sigma:{n:'시그마',g:'Σ',c:['#B7F2D3','#3DCB8B','#1E9A62'],top:56,fy:118,gy:0,pin:[150,92],d:'꾸준함의 상징, 잎사귀 왕관 친구.',how:'7일 연속 학습하면 만나요'},
 omega:{n:'오메가',g:'Ω',c:['#A6AADB','#5A5EA8','#33366F'],top:34,fy:108,gy:0,d:'모든 지역을 지킨 별빛 대장.',how:'세 지역 대장을 모두 이기면 만나요'}};
let UID=0;const INK='#23264F';
function body(k,id){switch(k){
 case 'pi':return `<path d="M100 46C96 70 46 108 46 140A54 54 0 0 0 154 140C154 108 104 70 100 46Z" fill="url(#b${id})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
 case 'delta':return `<path d="M100 52Q110 52 117 64L168 150Q180 182 148 182L52 182Q20 182 32 150L83 64Q90 52 100 52Z" fill="url(#b${id})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
 case 'sigma':return `<ellipse cx="100" cy="128" rx="70" ry="54" fill="url(#b${id})" stroke="${INK}" stroke-width="5"/>`;
 default:return `<path d="M34 178Q28 56 100 56Q172 56 166 178L142 178Q134 178 134 168L134 150Q100 128 66 150L66 168Q66 178 58 178Z" fill="url(#b${id})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`}}
function orn(k){const ink=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;switch(k){
 case 'pi':return `<ellipse cx="86" cy="104" rx="9" ry="16" fill="#fff" opacity=".5" transform="rotate(24 86 104)"/>`;
 case 'delta':return `<path d="M100 56Q82 40 94 22Q96 34 106 30Q104 18 114 8Q124 30 114 46Q112 52 100 56Z" fill="#FFB020" ${ink}/><path d="M102 52Q94 44 102 34Q112 42 102 52Z" fill="#FFE27A"/>`;
 case 'sigma':return `<path d="M100 78Q74 70 70 46Q92 44 100 78Z" fill="#8FE9B8" ${ink}/><path d="M100 78Q100 46 118 36Q132 56 100 78Z" fill="#4FD79B" ${ink}/><path d="M100 80Q126 70 138 54Q116 46 100 80Z" fill="#2FBF7F" ${ink}/>`;
 case 'omega':return `<path d="M100 14l7 16 17 2-13 12 4 17-15-9-15 9 4-17-13-12 17-2z" fill="#FFD866" ${ink}/>`;
 default:return ''}}
const POSE={cheer:'up',joy:'up',wow:'up',sad:'head',think:'chin'};
/* 200 좌표계 얼굴 (친구들) */
function face(P,mood){const fy=P.fy,my=fy+16,k=INK;let eyes,mouth,ex='';
 const eye=(x,r=1)=>`<g class="blink"><ellipse cx="${x}" cy="${fy-4}" rx="${8.5*r}" ry="${10.5*r}" fill="${k}"/><circle cx="${x-2.5}" cy="${fy-8}" r="3.4" fill="#fff"/><circle cx="${x+3}" cy="${fy}" r="1.6" fill="#fff"/></g>`;
 const arc=x=>`<path d="M${x-9} ${fy-1}Q${x} ${fy-15} ${x+9} ${fy-1}" fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round"/>`;
 const sq=(x,d)=>`<path d="M${x-6*d} ${fy-10}L${x+6*d} ${fy-4}L${x-6*d} ${fy+2}" fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
 const shut=x=>`<path d="M${x-9} ${fy-4}Q${x} ${fy+4} ${x+9} ${fy-4}" fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round"/>`;
 switch(mood){
  case 'cheer':case 'joy':eyes=arc(80)+arc(120);mouth=`<path d="M82 ${my-2}Q100 ${my+32} 118 ${my-2}Z" fill="#7A2E3A" stroke="${k}" stroke-width="4.5" stroke-linejoin="round"/><ellipse cx="100" cy="${my+14}" rx="9" ry="6" fill="#FF8FA3"/>`;break;
  case 'sad':eyes=sq(80,1)+sq(120,-1);mouth=`<path d="M86 ${my+6}q7-7 14 0t14 0" fill="none" stroke="${k}" stroke-width="4.5" stroke-linecap="round"/>`;ex=`<path d="M48 ${fy-22}q-8 13 0 19q8-6 0-19Z" fill="#8EC9FF" stroke="${k}" stroke-width="3"/>`;break;
  case 'think':eyes=eye(80)+eye(120);mouth=`<circle cx="108" cy="${my+4}" r="5" fill="#7A2E3A" stroke="${k}" stroke-width="3"/>`;ex=`<path d="M110 ${fy-24}L130 ${fy-30}" stroke="${k}" stroke-width="4" stroke-linecap="round"/>`;break;
  case 'sleepy':eyes=shut(80)+shut(120);mouth=`<ellipse cx="100" cy="${my+4}" rx="4" ry="5" fill="#7A2E3A" stroke="${k}" stroke-width="3"/>`;ex=`<text class="zz" x="140" y="${fy-30}" font-family="Jua,sans-serif" font-size="22" fill="${k}">z</text>`;break;
  case 'wow':eyes=eye(80,1.2)+eye(120,1.2);mouth=`<ellipse cx="100" cy="${my+6}" rx="8" ry="10" fill="#7A2E3A" stroke="${k}" stroke-width="4"/>`;break;
  default:eyes=eye(80)+eye(120);mouth=`<path d="M88 ${my}Q100 ${my+20} 112 ${my}Z" fill="#7A2E3A" stroke="${k}" stroke-width="4.5" stroke-linejoin="round"/><ellipse cx="100" cy="${my+9}" rx="6" ry="4" fill="#FF8FA3"/>`}
 return `<ellipse cx="62" cy="${fy+10}" rx="11" ry="7" fill="#FF8FA3" opacity=".55"/><ellipse cx="138" cy="${fy+10}" rx="11" ry="7" fill="#FF8FA3" opacity=".55"/>${eyes}${mouth}${ex}`}
function arms200(P,pose,col){const y=P.fy+34,a=(x,yy,r,cls='')=>`<g class="${cls}"><ellipse cx="${x}" cy="${yy}" rx="11" ry="16" fill="${col}" stroke="${INK}" stroke-width="4.5" transform="rotate(${r} ${x} ${yy})"/></g>`;
 const L0=a(38,y,25),R0=a(162,y,-25);
 switch(pose){case 'up':return a(34,y-56,-30)+a(166,y-56,30);case 'head':return L0+a(150,P.fy-34,40);case 'chin':return L0+a(124,P.fy+30,-50);case 'wave':return L0+a(168,y-50,30,'wave');case 'point':return L0+a(176,y-14,-75);default:return L0+R0}}
/* 알파이(병아리) — 이미지 + 액세서리 오버레이 */
const AMOOD={happy:'happy',cheer:'cheer',joy:'cheer',sad:'sad',think:'think',sleepy:'sleepy',wow:'wow',wave:'wave',thumbs:'thumbs',love:'love',trophy:'trophy',read:'read',write:'write',hooray:'hooray'};
const stageOf=()=>{const l=lvOf(S.xp);return l<3?1:l<8?2:3};
function hatA(h,key){const m=ALMAIN[key];if(!m||h==='none'||key==='s1')return '';
 const w=m[2]-m[0],hh=m[3]-m[1],cx=(m[0]+m[2])/2,sc=w/200,top=m[1],ey=top+hh*(key==='s3'?.33:key==='cheer'?.42:.445),ny=top+hh*(key==='s3'?.62:.63);
 const ink=`stroke="${INK}" stroke-width="${3.2*sc+.6}" stroke-linejoin="round" stroke-linecap="round"`;
 switch(h){
 case 'crown':return `<g transform="translate(${cx} ${top+(key==='s3'?16:24)*sc}) scale(${sc*1.0})"><path d="M-30 4L-34-26-14-10 0-34 14-10 34-26 30 4Z" fill="#FFD23F" ${ink}/><circle cx="-18" cy="-6" r="4" fill="#FF6B6B" stroke="${INK}" stroke-width="3"/><circle cx="18" cy="-6" r="4" fill="#4D8BFF" stroke="${INK}" stroke-width="3"/></g>`;
 case 'ribbon':return `<g transform="translate(${cx+w*.27} ${top+hh*(key==='s3'?.14:.2)}) rotate(18) scale(${sc*.8})"><path d="M0 0L-26-16V16Z M0 0L26-16V16Z" fill="#FF6B9A" ${ink}/><circle r="7" fill="#FF3D7F" stroke="${INK}" stroke-width="3"/></g>`;
 case 'star':return `<g transform="translate(${cx-w*.27} ${top+hh*(key==='s3'?.16:.2)}) rotate(-14) scale(${sc*.95})"><path d="M0-16l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FFE27A" ${ink}/></g>`;
 case 'glasses':return `<g ${ink} fill="rgba(160,210,255,.28)"><circle cx="${cx-w*.2}" cy="${ey}" r="${w*.13}"/><circle cx="${cx+w*.2}" cy="${ey}" r="${w*.13}"/><path d="M${cx-w*.05} ${ey}Q${cx} ${ey-4*sc} ${cx+w*.05} ${ey}" fill="none"/></g>`;
 case 'phones':return `<g ${ink} fill="none"><path d="M${cx-w*.45} ${ey-hh*.02}Q${cx-w*.42} ${top-hh*.04} ${cx} ${top-hh*.04}Q${cx+w*.42} ${top-hh*.04} ${cx+w*.45} ${ey-hh*.02}"/><rect x="${cx-w*.52}" y="${ey-hh*.1}" width="${w*.12}" height="${hh*.24}" rx="${w*.05}" fill="#8B6CFF"/><rect x="${cx+w*.4}" y="${ey-hh*.1}" width="${w*.12}" height="${hh*.24}" rx="${w*.05}" fill="#8B6CFF"/></g>`;
 case 'cap':return `<g transform="translate(${cx} ${ny+hh*.02}) scale(${sc*1.3})" ${ink}><path d="M0 0L-30-16V16Z M0 0L30-16V16Z" fill="#FF6B6B"/><rect x="-7" y="-8" width="14" height="16" rx="4" fill="#D63E3E"/></g>`;
 case 'scarf':return `<g ${ink}><path d="M${cx-w*.34} ${ny-hh*.03}Q${cx} ${ny+hh*.1} ${cx+w*.34} ${ny-hh*.03}L${cx+w*.3} ${ny+hh*.06}Q${cx} ${ny+hh*.18} ${cx-w*.3} ${ny+hh*.06}Z" fill="#4D8BFF"/><path d="M${cx+w*.14} ${ny+hh*.1}L${cx+w*.2} ${ny+hh*.24}L${cx+w*.07} ${ny+hh*.22}Z" fill="#79AAFF"/></g>`;
 default:return ''}}
function hatSvg(h,P){const t=P.top,ink=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;switch(h){
 case 'crown':return `<g transform="translate(100 ${t+6})"><path d="M-30 4L-34-26-14-10 0-34 14-10 34-26 30 4Z" fill="#FFD23F" ${ink}/><circle cx="-18" cy="-6" r="4" fill="#FF6B6B" stroke="${INK}" stroke-width="3"/><circle cx="18" cy="-6" r="4" fill="#4D8BFF" stroke="${INK}" stroke-width="3"/></g>`;
 case 'cap':return `<g transform="translate(100 ${t+8})"><path d="M-38 0Q-36-34 0-34 36-34 38 0Z" fill="#4D8BFF" ${ink}/><path d="M10 -2H58Q56 8 40 8H10Z" fill="#2A5BD1" ${ink}/></g>`;
 case 'glasses':return `<g ${ink} fill="rgba(160,210,255,.35)"><circle cx="81" cy="${P.fy-4}" r="17"/><circle cx="119" cy="${P.fy-4}" r="17"/><path d="M98 ${P.fy-6}Q100 ${P.fy-10} 102 ${P.fy-6}" fill="none"/></g>`;
 case 'ribbon':return `<g transform="translate(138 ${t+18}) rotate(18)"><path d="M0 0L-26-16V16Z M0 0L26-16V16Z" fill="#FF6B9A" ${ink}/><circle r="7" fill="#FF3D7F" stroke="${INK}" stroke-width="3"/></g>`;
 case 'phones':return `<g ${ink} fill="none"><path d="M44 ${P.fy-10}Q44 ${t-4} 100 ${t-4}Q156 ${t-4} 156 ${P.fy-10}"/><rect x="34" y="${P.fy-24}" width="20" height="34" rx="9" fill="#8B6CFF"/><rect x="146" y="${P.fy-24}" width="20" height="34" rx="9" fill="#8B6CFF"/></g>`;
 case 'scarf':return `<g ${ink}><path d="M56 ${P.fy+34}Q100 ${P.fy+54} 144 ${P.fy+34}L140 ${P.fy+52}Q100 ${P.fy+70} 60 ${P.fy+52}Z" fill="#4D8BFF"/><path d="M122 ${P.fy+54}L128 ${P.fy+86}L146 ${P.fy+80}L140 ${P.fy+50}Z" fill="#79AAFF"/></g>`;
 case 'star':return `<g transform="translate(66 ${t+18}) rotate(-14)"><path d="M0-16l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FFE27A" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
 default:return ''}}
function mascot(kind='alphi',o={}){const P=CH[kind]||CH.alphi,id=++UID,mood=o.mood||'happy',hat=o.hat||'none',lock=o.locked,pose=o.pose||POSE[mood]||'rest';
 const sz=o.size?`width="${o.size}" height="${o.size}"`:'',at=o.at||'',cls=`mascot m-${mood} ${o.bob?'bob':''} ${lock?'lk':''}`;
 if(kind==='alphi'&&!lock){const stg=o.stage||2,key=stg===1?'s1':stg===3?'s3':(AMOOD[mood]||'happy'),m=ALMAIN[key],mw=(m[2]-m[0])*.42;return `<svg class="${cls}" viewBox="0 0 320 360" ${sz} ${at} role="img" aria-label="${P.n}"><ellipse cx="160" cy="352" rx="${mw}" ry="7" fill="rgba(35,38,79,.15)"/><use href="#al-${key}"/>${hatA(hat,key)}</svg>`}
 const fy=kind==='delta'?184:kind==='omega'?178:kind==='sigma'?180:186;
 const feet=`<ellipse cx="72" cy="${fy}" rx="16" ry="8" fill="${P.c[2]}" stroke="${INK}" stroke-width="4"/><ellipse cx="128" cy="${fy}" rx="16" ry="8" fill="${P.c[2]}" stroke="${INK}" stroke-width="4"/>`;
 const pin=P.pin&&!lock?`<g transform="translate(${P.pin[0]} ${P.pin[1]}) rotate(14)"><circle r="17" fill="#fff" stroke="${INK}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="24" font-weight="700" fill="${P.c[2]}">${P.g}</text></g>`:'';
 const hides=(hat==='crown'||hat==='cap');
 return `<svg class="${cls}" viewBox="0 -8 200 208" ${sz} ${at} role="img" aria-label="${lock?'잠긴 친구':P.n}"><defs><radialGradient id="b${id}" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="${P.c[0]}"/><stop offset=".5" stop-color="${P.c[1]}"/><stop offset="1" stop-color="${P.c[2]}"/></radialGradient></defs>
 <ellipse cx="100" cy="193" rx="62" ry="7" fill="rgba(35,38,79,.16)"/>${feet}${hides?'':orn(kind)}${body(kind,id)}
 <ellipse cx="${kind==='delta'?86:70}" cy="${kind==='sigma'?106:kind==='delta'?110:kind==='pi'?118:92}" rx="16" ry="8" fill="#fff" opacity=".42" transform="rotate(-28 70 90)"/>
 ${lock?'':arms200(P,pose,P.c[1])}${lock?'':face(P,mood)}${pin}${lock?'':hatSvg(hat,P)}</svg>`}

const MEM={alphi:{c:'#FFC93C'},pi:{c:'#4D8BFF'},delta:{c:'#FF6B6B'},sigma:{c:'#3DCB8B'},omega:{c:'#5A5EA8'}};
/* ---------- 아이콘 ---------- */
const IC={
 piece:`<svg viewBox="0 0 32 32"><path d="M16 4L28 24Q16 30 4 24Z" fill="#FFD866" stroke="#23264F" stroke-width="2.4" stroke-linejoin="round"/><path d="M4 24Q16 30 28 24L27 26.5Q16 32 5 26.5Z" fill="#E69A00" stroke="#23264F" stroke-width="2" stroke-linejoin="round"/><circle cx="13" cy="17" r="1.5" fill="#23264F"/><circle cx="19" cy="19" r="1.5" fill="#23264F"/><circle cx="16" cy="12" r="1.3" fill="#23264F"/></svg>`,
 fire:`<svg viewBox="0 0 32 32"><path d="M16 3Q22 11 24 17A8.5 8.5 0 1 1 8 17Q9 13 12 10Q12 15 15 15Q13 9 16 3Z" fill="#FF8A3D" stroke="#23264F" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 15Q21 20 19.5 24A3.5 3.5 0 0 1 12.5 24Q12 20 16 15Z" fill="#FFE27A"/></svg>`,
 lock:'🔒'};
/* ---------- 섬 장면 (등대 단계 1~5) ---------- */
function scene(stage,o={}){const lit=Math.max(0,Math.min(5,stage));const L=lit/5;
 const win=[0,1,2,3,4].map(i=>`<rect x="${171}" y="${74+i*0}" width="0" height="0"/>`).join('');
 const beamOp=(.08+L*.5).toFixed(2);
 const pet=mascot(o.pet||'alphi',{mood:o.mood||'happy',stage:o.stage,hat:o.hat||'none',bob:true,at:'x="36" y="74" width="124" height="140"'});
 const friend=o.friend?mascot(o.friend,{mood:'joy',bob:true,at:'x="244" y="132" width="78" height="78"'}):'';
 return `<svg class="sc" viewBox="0 0 360 230" aria-hidden="true"><defs>
 <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L>.4?'#8EC9FF':'#7E8FC4'}"/><stop offset="1" stop-color="${L>.4?'#EAF6FF':'#C9D4F0'}"/></linearGradient>
 <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5BB7F0"/><stop offset="1" stop-color="#3C8DE0"/></linearGradient>
 <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FE6A8"/><stop offset="1" stop-color="#4FC27E"/></linearGradient>
 <linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF3A6" stop-opacity=".95"/><stop offset="1" stop-color="#FFF3A6" stop-opacity="0"/></linearGradient>
 <radialGradient id="sn" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C2"/><stop offset="1" stop-color="#FFD866" stop-opacity="0"/></radialGradient></defs>
 <rect width="360" height="230" fill="url(#sk)"/>
 ${L>.4?'<circle cx="300" cy="46" r="44" fill="url(#sn)"/><circle cx="300" cy="46" r="18" fill="#FFE27A" stroke="#23264F" stroke-width="3"/>':'<circle cx="300" cy="46" r="26" fill="#fff" opacity=".18"/><path d="M304 32a14 14 0 1 0 6 26a11 11 0 1 1-6-26z" fill="#FFF6D6" stroke="#23264F" stroke-width="3" stroke-linejoin="round"/>'}
 ${L<=.4?'<g fill="#fff" opacity=".8"><circle cx="40" cy="30" r="2"/><circle cx="110" cy="18" r="1.6"/><circle cx="200" cy="40" r="2"/><circle cx="260" cy="20" r="1.4"/></g>':''}
 <g fill="#fff" stroke="#23264F" stroke-width="3" stroke-linejoin="round"><path d="M30 70q4-20 26-18 8-14 26-6 18-2 20 18-4 10-24 8-12 6-26 0-20 4-22-2z"/><path d="M230 104q4-14 20-12 6-10 20-4 14 0 16 14-4 8-18 6-10 4-20 0-14 2-18-4z" opacity=".95"/></g>
 <polygon points="176,66 360,${34-L*10} 360,${112+L*10}" fill="url(#bm)" opacity="${beamOp}" style="animation:beam 3s infinite"/>
 <rect y="150" width="360" height="80" fill="url(#se)"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M10 176q12-8 24 0t24 0"/><path d="M270 196q12-8 24 0t24 0"/><path d="M130 214q12-8 24 0t24 0"/></g>
 <ellipse cx="180" cy="200" rx="150" ry="30" fill="#F5D58A" stroke="#23264F" stroke-width="4"/><path d="M40 190Q90 150 180 150Q270 150 320 190Q270 214 180 214Q90 214 40 190Z" fill="url(#gr)" stroke="#23264F" stroke-width="4" stroke-linejoin="round"/>
 <g transform="translate(176 0)"><path d="M-22 156L-14 66H14L22 156Z" fill="#fff" stroke="#23264F" stroke-width="4" stroke-linejoin="round"/><path d="M-19 132L-17 112H17L19 132Z M-15 92L-14 74H14L15 92Z" fill="#FF6B6B" stroke="#23264F" stroke-width="3" stroke-linejoin="round"/>
 <rect x="-18" y="52" width="36" height="16" rx="4" fill="#4A4F85" stroke="#23264F" stroke-width="3.5"/><rect x="-12" y="53" width="24" height="14" rx="3" fill="${L>0?'#FFE27A':'#6B6FA3'}"/>
 <path d="M-22 52L0 34 22 52Z" fill="#FF6B6B" stroke="#23264F" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="31" r="4" fill="#FFD23F" stroke="#23264F" stroke-width="3"/>
 <rect x="-5" y="136" width="10" height="20" rx="3" fill="#8A5A3C" stroke="#23264F" stroke-width="3"/></g>
 <g stroke="#23264F" stroke-width="3" stroke-linejoin="round"><path d="M296 168q0-24 14-30 4 20-4 36z" fill="#3DCB8B"/><rect x="302" y="168" width="5" height="16" fill="#8A5A3C"/><ellipse cx="46" cy="176" rx="18" ry="9" fill="#C8D2E8"/></g>
 ${pet}${friend}</svg>`}
function pie(n,d,sz=120){let s='';for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2,x0=60+52*Math.cos(a0),y0=60+52*Math.sin(a0),x1=60+52*Math.cos(a1),y1=60+52*Math.sin(a1);s+=d===1?`<circle cx="60" cy="60" r="52" fill="${n?'#FFC93C':'#fff'}" stroke="#23264F" stroke-width="3.5"/>`:`<path d="M60 60L${x0.toFixed(1)} ${y0.toFixed(1)}A52 52 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${i<n?'#FFC93C':'#fff'}" stroke="#23264F" stroke-width="3.5" stroke-linejoin="round"/>`}return `<svg viewBox="0 0 120 120" width="${sz}" height="${sz}">${s}</svg>`}
function clock(h,m,sz=150){let t='';for(let i=1;i<=12;i++){const a=i*Math.PI/6,x=60+43*Math.sin(a),y=60-43*Math.cos(a)+4;t+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="12" fill="#23264F" font-family="Jua,sans-serif">${i}</text>`}
 const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;return `<svg viewBox="0 0 120 120" width="${sz}" height="${sz}"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#23264F" stroke-width="4"/>${t}<line x1="60" y1="60" x2="${(60+26*Math.sin(ha)).toFixed(1)}" y2="${(60-26*Math.cos(ha)).toFixed(1)}" stroke="#23264F" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="${(60+39*Math.sin(ma)).toFixed(1)}" y2="${(60-39*Math.cos(ma)).toFixed(1)}" stroke="#FF6B6B" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#23264F"/></svg>`}
const SHAPES={
 '동그라미':'<circle cx="50" cy="50" r="38"/>','네모':'<rect x="14" y="14" width="72" height="72" rx="4"/>','세모':'<path d="M50 12L90 84H10Z" stroke-linejoin="round"/>',
 '직사각형':'<rect x="8" y="24" width="84" height="52" rx="4"/>','별':'<path d="M50 8l11 27 29 3-22 19 7 29-25-15-25 15 7-29L10 38l29-3z" stroke-linejoin="round"/>','하트':'<path d="M50 88C10 58 12 24 32 22 44 21 50 32 50 32S56 21 68 22C88 24 90 58 50 88Z" stroke-linejoin="round"/>',
 '마름모':'<path d="M50 8L90 50 50 92 10 50Z" stroke-linejoin="round"/>','오각형':'<path d="M50 8L92 39 76 88H24L8 39Z" stroke-linejoin="round"/>','육각형':'<path d="M28 12H72L94 50 72 88H28L6 50Z" stroke-linejoin="round"/>','타원':'<ellipse cx="50" cy="50" rx="42" ry="26"/>'};
function shapeSvg(n,col='#FFC93C',sz=130){if(SHAPEMAP[n])return `<img class="shp" src="${ART[SHAPEMAP[n]]}" width="${sz}" height="${sz}" alt="" draggable="false">`;return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" fill="${col}" stroke="#23264F" stroke-width="4">${SHAPES[n]}</svg>`}
const fr=(a,b)=>`<span class="fr"><b>${a}</b><i>${b}</i></span>`;
const dots=(n,e,sm)=>`<div class="dots ${sm?'sm':''}" aria-label="${n}개">${Array.from({length:n},()=>`<span>${emi(e)}</span>`).join('')}</div>`;
