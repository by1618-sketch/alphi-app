/* ===== 알파이 세계: 과목별 세계 지도 · 탭 아이콘 · 화면 분위기 ===== */
const ICO={
 home:'<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.8l8 6.4V19a1.6 1.6 0 0 1-1.6 1.6h-3.4V15H9v5.6H5.6A1.6 1.6 0 0 1 4 19z"/></svg>',
 map:'<svg viewBox="0 0 24 24"><path d="M9 5 3.5 7v12L9 17l6 2 5.5-2V5L15 7z"/><path d="M9 5v12M15 7v12"/></svg>',
 loop:'<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/></svg>',
 face:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6"/><path d="M8.4 14.2c1 1.6 2.2 2.4 3.6 2.4s2.6-.8 3.6-2.4"/><circle cx="9.2" cy="10" r=".9" fill="currentColor"/><circle cx="14.8" cy="10" r=".9" fill="currentColor"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 3.4 5 6v5.6c0 4.2 2.9 7.3 7 9 4.1-1.7 7-4.8 7-9V6z"/><path d="M9.2 12.2l2 2 3.6-4"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" fill="currentColor" stroke="none"/></svg>'};
['home','map','loop','face','shield'].forEach((k,i)=>{TABS[i][1]=ICO[k]});
/* 과목별 세계 일러스트 (배너) */
const FLOATS={ko:['ㄱ','ㅏ','ㅂ','ㅎ','ㅗ','ㅁ','ㅅ'],ma:['1','2','+','7','π','5','−'],en:['A','b','C','d','E','g','F']};
const LORE={ko:'🌲 글자 요정들이 숲에 조각을 숨겼대요',ma:'🌊 숫자 물고기들이 파도 속에 숨었어요',en:'⛰️ 영어 별똥별이 언덕에 떨어졌어요'};
function regionArt(s){const W=360,H=168,fl=FLOATS[s].map((g,i)=>`<text class="fl f${i%4}" x="${22+i*52}" y="${44+(i*29)%70}" font-size="${20+(i*7)%12}">${g}</text>`).join('');
 const sc={
 ko:`<defs><linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD6C4"/><stop offset="1" stop-color="#FFF3E8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#rk)"/><circle cx="296" cy="44" r="26" fill="#FFE9B0" opacity=".95"/>
  <path d="M-10 128Q70 84 150 112T370 96V170H-10Z" fill="#9BE3BB"/><path d="M-10 146Q90 112 190 136T370 126V170H-10Z" fill="#6FD3A0"/>
  ${[[52,110,1],[118,120,.8],[250,112,1.1],[318,124,.85]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-4" y="-6" width="8" height="30" rx="3" fill="#B98558"/><circle cx="0" cy="-16" r="22" fill="#47C48B"/><circle cx="-14" cy="-6" r="15" fill="#5DD29C"/><circle cx="14" cy="-8" r="15" fill="#3DB57D"/><circle cx="-6" cy="-22" r="3" fill="#FF8D7C"/><circle cx="10" cy="-14" r="3" fill="#FFD166"/></g>`).join('')}`,
 ma:`<defs><linearGradient id="rm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE3FF"/><stop offset="1" stop-color="#EDF5FF"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#rm)"/><circle cx="64" cy="40" r="22" fill="#FFF0B8"/>
  <path d="M-10 104Q40 88 90 104T190 104T290 104T380 100V170H-10Z" fill="#8DB8FF"/><path d="M-10 126Q50 108 110 126T230 126T370 120V170H-10Z" fill="#5E90FF"/><path d="M-10 148Q60 134 130 148T270 148T380 144V170H-10Z" fill="#4678F0"/>
  <g transform="translate(262 98)"><ellipse cx="0" cy="12" rx="40" ry="10" fill="#F6D88F"/><path d="M-6 8V-26" stroke="#B98558" stroke-width="5" stroke-linecap="round"/><path d="M-6-26q-24 2-30 20 16-4 30-4zM-6-26q24 2 30 20-16-4-30-4z" fill="#3FC488"/></g>
  <g fill="#fff" opacity=".7"><circle cx="150" cy="118" r="5"/><circle cx="168" cy="108" r="3"/><circle cx="26" cy="132" r="4"/></g>`,
 en:`<defs><linearGradient id="re" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CBF3E4"/><stop offset="1" stop-color="#F0FFF9"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#re)"/>
  <g fill="#fff" opacity=".95"><path d="M30 52q4-14 20-12 6-10 18-4 14 0 14 12-2 8-16 6-8 4-18 0-12 2-18-2z"/><path d="M238 40q4-12 18-10 6-8 16-3 12 0 13 10-2 7-14 5-7 3-15 0-10 2-18-2z"/></g>
  <path d="M-10 118Q80 62 190 108T370 92V170H-10Z" fill="#8FE7C4"/><path d="M-10 142Q110 98 230 134T370 124V170H-10Z" fill="#52D1A4"/>
  <g transform="translate(86 78)"><path d="M-9 36 -5 6h10l4 30z" fill="#fff"/><path d="M-11 6h22l-11-12z" fill="#FF8D7C"/><g transform="translate(0 0)" fill="#FFD166"><path d="M0 -2L-30 -22 -22 -28zM0 -2L30 -22 22 -28zM0-2L-30 18-22 24zM0-2L30 18 22 24z" opacity=".95"/></g></g>`};
 return `<svg class="rart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sc[s]}<g fill="#fff" fill-opacity=".85" font-family="Jua,sans-serif">${fl}</g></svg>`}
const DECOR={
 ko:[`<g><rect x="-3" y="2" width="6" height="14" rx="2" fill="#B98558"/><circle cx="0" cy="-4" r="13" fill="#4FC98F"/><circle cx="-8" cy="2" r="9" fill="#66D6A2"/></g>`,`<g><path d="M0 16V2" stroke="#4FC98F" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-3" r="7" fill="#FF8D7C"/><circle cx="0" cy="-3" r="3" fill="#FFE29A"/></g>`,`<g><path d="M-12 12a12 12 0 0 1 24 0z" fill="#FF8D7C"/><rect x="-3.5" y="12" width="7" height="8" rx="2" fill="#FFF3E0"/><circle cx="-4" cy="7" r="1.8" fill="#fff"/><circle cx="4" cy="6" r="1.5" fill="#fff"/></g>`],
 ma:[`<g><path d="M-14 14c0-14 8-24 14-24s14 10 14 24z" fill="#FFB2A0"/><path d="M-6 14V2M0 14V-4M6 14V2" stroke="#fff" stroke-opacity=".6" stroke-width="2"/></g>`,`<g><path d="m0-10 3.2 7 7.6.8-5.7 5.1 1.7 7.5L0 6.4l-6.8 4 1.7-7.5-5.7-5.1 7.6-.8z" fill="#FFC857"/></g>`,`<g><circle r="9" fill="#fff" fill-opacity=".7"/><circle cx="-3" cy="-3" r="2.4" fill="#fff"/></g>`],
 en:[`<g><circle cx="0" cy="-2" r="12" fill="#FF8D7C"/><path d="M-5-2q5-10 10 0" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/><path d="M-4 10h8l-1 6h-6z" fill="#B98558"/></g>`,`<g fill="#fff"><path d="M-14 8q0-9 8-8 4-8 12-2 8-2 8 8 0 4-6 4h-18q-4 0-4-2z"/></g>`,`<g><path d="M0 16V4" stroke="#3FC488" stroke-width="3" stroke-linecap="round"/><g fill="#FFC857"><circle cx="0" cy="-8" r="5"/><circle cx="7" cy="-3" r="5"/><circle cx="-7" cy="-3" r="5"/><circle cx="4" cy="3" r="5"/><circle cx="-4" cy="3" r="5"/></g><circle cx="0" cy="-2" r="4" fill="#FF8D7C"/></g>`]};
const ROW=152,OFFS=[0,54,80,54,0,-54,-80,-54];
VIEWS.path=function(){const s=cur.s||S.lastSubj,b=curBand(),R=REGION[s],list=unitList(s,b),cs=`s-${s}`,n=list.length,H=n*ROW+30,xs=list.map((_,i)=>180+OFFS[i%8]),ys=list.map((_,i)=>i*ROW+ROW/2-8);
 const segs=list.slice(1).map((u,i)=>{const done=starsOf(list[i].id)>=1,x0=xs[i],y0=ys[i],x1=xs[i+1],y1=ys[i+1],my=(y0+y1)/2;return `<path d="M${x0} ${y0}C${x0} ${my} ${x1} ${my} ${x1} ${y1}" class="${done?'seg done':'seg'}"/>`}).join('');
 const decor=list.map((u,i)=>{if(i%2)return '';const left=xs[i]>180?-1:1,dx=180+left*(112+((i*13)%22)),dy=ys[i]+34;const g=DECOR[s][(i/2|0)%3];return `<g transform="translate(${dx} ${dy}) scale(${1.15+((i*7)%4)*.12})" opacity=".92">${g}</g>`}).join('');
 const nodes=list.map((u,i)=>{const lk=!unlocked(u),stz=starsOf(u.id),isCur=!lk&&stz<1,pr=stz/3;const dash=289;
  return `<div class="node2 ${lk?'lock':''} ${isCur?'cur':''} ${u.boss?'boss':''}" style="--x:${OFFS[i%8]}px;top:${i*ROW}px"><button class="nb2" data-act="start" data-id="${u.id}" aria-label="${u.t}"><svg class="ring" viewBox="0 0 100 100"><circle class="trk" cx="50" cy="50" r="46"/><circle class="prg" cx="50" cy="50" r="46" stroke-dasharray="${dash}" stroke-dashoffset="${Math.round(dash*(1-pr))}"/></svg><span class="disc">${lk?ICO.lock:emi(u.ic)}</span>${isCur?'<span class="here">여기!</span>':''}</button>
  <div class="nt2">${u.t}</div>${stz?`<div class="st2">${[1,2,3].map(k=>`<i class="${k<=stz?'on':''}">${ICO.star}</i>`).join('')}</div>`:''}</div>`}).join('');
 return `${HUD()}<div class="seg">${['ko','ma','en'].map(x=>`<button class="s-${x} ${x===s?'on':''}" data-act="goPath" data-s="${x}">${SUBJ[x].n}</button>`).join('')}</div>
 <div class="bands">${BANDS.map(x=>`<button class="${x.id===b?'on':''}" data-act="band" data-b="${x.id}">${x.e} ${x.n}</button>`).join('')}</div>
 <div class="region2 ${cs}">${regionArt(s)}<div class="rtxt"><small>${bandOf(b).n} · ${bandOf(b).d}</small><b>${R.t}</b><span>${R.d}</span><em class="lore">${LORE[s]||''}</em></div></div>
 ${list.some(u=>starsOf(u.id)<1)?`<button class="btn gh sm jumpb" data-act="jump" data-s="${s}" data-b="${b}">🚀 이미 알아요! 점프 테스트로 건너뛰기</button>`:''}
 <div class="pathw2 ${cs}" style="height:${H}px"><svg class="trail" viewBox="0 0 360 ${H}" preserveAspectRatio="none" aria-hidden="true">${decor}${segs}</svg>${nodes}</div>`};
/* 학습 화면 분위기: 과목마다 배경 색 */
{const _r=render;render=function(){_r();const v=$('#view');['th-ko','th-ma','th-en'].forEach(c=>v.classList.remove(c));if(cur.v==='lesson'&&L&&L.u)v.classList.add('th-'+(L.q&&L.q.sub||L.u.s))}}
