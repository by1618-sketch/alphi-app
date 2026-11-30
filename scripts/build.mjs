// 의존성 없는 빌드: src/의 CSS·JS를 한 파일(dist/index.html)로 묶고 public/을 복사합니다.
import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync,readdirSync} from 'node:fs';
const ORDER_CSS=['01_style.css','01b_extra.css'];
const ORDER_JS=['07_assets.js','07c_art.js','02_core.js','03_data.js','03b_data2.js','03z_units.js','04_gen.js','04b_gen2.js','05_lesson.js','05b_parent.js','06_app.js','08_motion.js','09_care.js'];
const r=f=>readFileSync(new URL(`../src/${f}`,import.meta.url),'utf8');
const missing=readdirSync(new URL('../src/',import.meta.url)).filter(f=>/\.(js|css)$/.test(f)&&![...ORDER_CSS,...ORDER_JS].includes(f));
if(missing.length)console.warn('빌드 순서에 없는 파일:',missing.join(', '));
const css=ORDER_CSS.map(r).join('\n'),js=ORDER_JS.map(r).join('\n');
const pwa=process.argv.includes('--no-pwa')?'':`<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png"><link rel="icon" href="icons/favicon.png"><meta name="apple-mobile-web-app-capable" content="yes">`;
const BUILD=new Date(Date.now()+9*3600e3).toISOString().slice(0,16).replace('T',' ');
const reg=process.argv.includes('--no-pwa')?'':`<script>window.ALPHI_BUILD='${BUILD}';if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){let r0=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(r0&&!sessionStorage.getItem('alphi_rl')){sessionStorage.setItem('alphi_rl','1');location.reload()}});addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(g=>{g.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')g.update()})}).catch(()=>{}))}</script>`;
const html=`<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#EAF6FF"><title>알파이 · 글자와 숫자의 섬</title>${pwa}
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<style>${css}</style></head><body><script>
(()=>{${js}})();
</script>${reg}</body></html>`;
const out=new URL('../dist/',import.meta.url);rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
if(!process.argv.includes('--no-pwa'))cpSync(new URL('../public/',import.meta.url),out,{recursive:true});
writeFileSync(new URL('index.html',out),html);
console.log(`dist/index.html ${(html.length/1024).toFixed(0)}KB`);
