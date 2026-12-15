import './style.css'
import './timer.css'
import {mountTimer} from './timer.js'
import {vault} from './vault.js'
import {paths} from './lessons.js'
import {solved,apply,scramble} from './cube.js'
import {viewer} from './view.js'
import {canvas,player} from './player.js'

const $=s=>document.querySelector(s)
const icon=d=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const arrow=icon('M4 12h16m-7-7 7 7-7 7')
const watch=icon('M21 14a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 5V2m-3 0h6m-3 12 3-5m4-1 2-2')
const grid=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')
const logo='<svg width="37" height="40" viewBox="0 0 36 38" aria-hidden="true"><path fill="#ffda36" d="M18 0 35 9 18 18 1 9Z"/><path fill="#fb5946" d="M0 11 17 20V38L0 28Z"/><path fill="#489aff" d="M36 11 19 20V38L36 28Z"/></svg>'
const links={top:'Trang chủ',paths:'Lộ trình',vault:'Công thức',notation:'Ký hiệu'}
$('#app').innerHTML=`<a class="skip" href="#content">Đến nội dung</a><header><div class="shell"><a class="brand" href="#top">${logo}Rubik Lab</a>
<nav>${Object.entries(links).map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
<button id="theme" aria-label="Đổi giao diện sáng tối">${icon('M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4')}</button>
<a class="btn primary" href="#practice">${watch} Luyện tập</a></div></header><main id="content" class="shell" tabindex="-1"></main><div role="status" id="notice"></div>`
const main=$('main')
$('.skip').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()}
const memory=new Map()
function read(key){
  try{return memory.get(key)??localStorage.getItem('rl-'+key)}catch{return memory.get(key)}
}
function save(key,value){
  memory.set(key,value)
  try{localStorage.setItem('rl-'+key,value)}catch{$('#notice').textContent='Trình duyệt chặn lưu dữ liệu. Tiến độ chỉ giữ trong phiên này.'}
}
function theme(light){
  document.documentElement.classList.toggle('light',light)
  $('#theme').ariaPressed=String(light)
  $('meta[name=theme-color]').content=light?'#f6f6f4':'#101114'
}
theme(read('theme')==='light')
$('#theme').onclick=()=>{const light=!document.documentElement.classList.contains('light');theme(light);save('theme',light?'light':'dark')}
const route=(p,l)=>'#learn/'+p+'/'+l
const done=(p,l)=>read(route(p,l))==='yes'
function resume(p){
  const last=Number(read('lesson-'+p))
  if(paths[p].lessons[last]&&!done(p,last))return last
  return Math.max(0,paths[p].lessons.findIndex((_,l)=>!done(p,l)))
}
function home(){
  const p=/^[0-2]$/.test(read('last'))?Number(read('last')):0
  main.innerHTML=`<section class="hero"><div><div class="kicker"><i></i>HỌC RUBIK 3×3</div>
  <h1>Giải Rubik<br><em>từng bước.</em></h1>
  <p>Từ dấu cộng trắng đầu tiên đến giải tốc độ. Xem từng bước xoay trên khối 3D và thực hành ngay trong bài học.</p>
  <div class="row"><a class="btn primary" href="${route(p,resume(p))}">${read('last')?'Học tiếp':'Bắt đầu học'} ${arrow}</a><a class="btn" href="#vault">${grid} Tra công thức</a></div></div>
  <div class="art"><div class="orbit"></div>${canvas}<div class="hint">${icon('M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4M12 2v20m-4-4 4 4 4-4M8 6l4-4 4 4')} Kéo để xoay</div>
  <button id="shuffle" aria-label="Tráo khối" title="Tráo khối">${icon('M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3')}</button></div></section>
  <section id="paths"><h2>Chọn lộ trình</h2><div class="tracks">${paths.map(({name,goal,text,lessons},i)=>{
    const count=lessons.filter((_,l)=>done(i,l)).length
    return `<a href="${route(i,resume(i))}"><div class="row"><span class="stairs">${[1,2,3].map(n=>`<i style="height:${5+n*5}px;opacity:${n<=i+1?1:.22}"></i>`).join('')}</span> CẤP 0${i+1} ${arrow}</div><h3>${name}</h3><p>${text}</p><div class="row meta">${watch}${goal}<span>${count?count+' / ':''}${lessons.length} bài học</span></div></a>`
  }).join('')}</div></section>`
  const cube=viewer($('canvas'),apply(solved(),"R U F' L2 U'"),true)
  $('#shuffle').onclick=()=>cube.set(apply(solved(),scramble()))
}
function learn(p,l){
  const {name,lessons}=paths[p]
  const [title,copy,tip,alg,group]=lessons[l]
  save('last',String(p))
  save('lesson-'+p,String(l))
  main.innerHTML=`<div class="split"><section><a class="back" href="#paths">← Lộ trình</a><div class="kicker">${name} · Bài ${l+1} / ${lessons.length}</div>
    <h1>${title}</h1><p>${copy}</p><p class="tip">${tip}</p>
    ${['OLL','PLL','F2L'].includes(group)?`<a class="back" href="#vault/${group}${p===1&&group!=='F2L'?'/basic':''}">Xem công thức ${group} →</a>`:''}
    <details><summary>Danh sách bài học</summary>${lessons.map(([t],i)=>`<a href="${route(p,i)}">${done(p,i)?'✓':i+1} · ${t}</a>`).join('')}</details>
    <div class="row"><button id="complete">${done(p,l)?'✓ Đã học':'Đánh dấu đã học'}</button><a class="btn primary" href="${l+1<lessons.length?route(p,l+1):'#paths'}">${l+1<lessons.length?'Bài tiếp':'Lộ trình'} ${arrow}</a></div></section><div class="player"></div></div>`
  $('#complete').onclick=()=>{save(route(p,l),done(p,l)?'no':'yes');render();$('#complete').focus()}
  return player($('.player'),alg,group)
}
function notation(){
  main.innerHTML=`<div class="split"><section><div class="kicker">Thực hành 3D</div><h1>Ký hiệu xoay</h1><p>Nhìn thẳng vào mặt cần xoay. R là xoay mặt phải theo chiều kim đồng hồ, R′ là xoay ngược và R2 là xoay nửa vòng.</p>
  <p><b>R L U D F B</b><br>Phải, trái, trên, dưới, trước và sau.</p><p><b>M E S</b><br>Xoay lớp giữa theo chiều L, D và F tương ứng.</p><p><b>x y z</b><br>Xoay cả khối như R, U và F. Chữ thường như r, u, f chỉ hai lớp liền nhau.</p><p class="tip">Thử nhập R U R′ U′. Trình phát tự dựng thế ban đầu bằng công thức đảo.</p></section><div class="player"></div></div>`
  return player($('.player'))
}
let cleanup
function render(){
  cleanup?.();cleanup=null
  const [page,a,b]=location.hash.slice(1).split('/')
  document.querySelectorAll('nav a').forEach(link=>link.ariaCurrent=link.hash==='#'+(page==='learn'?'paths':page||'top')?'page':'false')
  if(page==='learn'&&/^[0-2]$/.test(a)&&/^\d$/.test(b)&&paths[a].lessons[b]) cleanup=learn(+a,+b)
  else if(page==='practice'){main.innerHTML='';cleanup=mountTimer(main,a)}
  else if(page==='notation')cleanup=notation()
  else if(page==='vault')cleanup=vault(main,a,b)
  else home()
  document.title=$('h1').innerText.replaceAll('\n',' ')+' · Rubik Lab'
  main.focus({preventScroll:true})
  if(page==='paths')$('#paths').scrollIntoView()
  else window.scrollTo(0,0)
}
window.onhashchange=render
render()
