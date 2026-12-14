import {apply,solved,parse,inverse,isSolved,scramble} from './cube.js'
import {viewer} from './view.js'
import {hasCross,hasXCross} from './lessons.js'

export const canvas = '<canvas width="900" height="900" tabindex="0" aria-label="Rubik 3D. Kéo hoặc dùng phím mũi tên để đổi góc nhìn."></canvas>'
const names={R:'phải',L:'trái',U:'trên',D:'dưới',F:'trước',B:'sau',M:'giữa dọc như L',E:'giữa ngang như D',S:'giữa như F',x:'cả khối như R',y:'cả khối như U',z:'cả khối như F'}
function describe(move){
  const f=move[0], side=names[f]||names[f.toUpperCase()]
  const layer='xyz'.includes(f)?side:'MES'.includes(f)?'lớp '+side:f===f.toLowerCase()?'hai lớp bên '+side:'mặt '+side
  return move+' · Xoay '+layer+(move[1]==='2'?' 180°.':move[1]==="'"?' 90° ngược chiều kim đồng hồ.':' 90° theo chiều kim đồng hồ.')
}
export function player(root,algorithm='',goal=''){
  const free=!algorithm
  let moves=parse(algorithm),start=apply(solved(),inverse(algorithm)),pos=0,timer,manual=free,history=[]
  const $=selector=>root.querySelector(selector)
  root.innerHTML=`<div class="stage">${canvas}<button class="reset" aria-label="Khôi phục góc nhìn" title="Khôi phục góc nhìn">↺</button></div>
    <div class="row modes"><button id="demo">Xem mẫu</button><button id="try">Tự xoay</button><output></output></div>
    <div id="timeline"><div id="sequence"></div><input type="range" aria-label="Tua tới bước" min="0" value="0">
    <div class="row"><button id="setup">Về đầu</button><button id="prev" aria-label="Bước trước">◀</button><button class="primary" id="play">Phát</button><button id="next" aria-label="Bước sau">▶</button>
    <select aria-label="Tốc độ"><option value="0.5">0,5×</option><option selected value="1">1×</option><option value="2">2×</option></select></div></div>
    <div id="pad"><div class="keys"></div><div class="row"><button id="undo">Hoàn tác</button><button id="again">Đặt lại</button>${free?'<button id="mix">Tráo khối</button>':''}</div><code></code></div>
    <p class="info" aria-live="polite"></p>
    ${free?`<form><label for="custom">Thử công thức của bạn</label><div class="row"><input required maxlength="240" id="custom" placeholder="R U R' U'" autocomplete="off" spellcheck="false"><button>Phát</button></div></form>`:''}`
  const view=viewer($('canvas'),start)
  $('.reset').onclick=view.home
  const slider=$('[type=range]')
  function stop(){clearTimeout(timer);timer=null;$('#play').textContent='Phát'}
  function refresh(){
    $('#pad').hidden=!manual;$('#timeline').hidden=manual
    $('#try').ariaPressed=String(manual);$('#demo').ariaPressed=String(!manual)
    $('#demo').hidden=!moves.length
    $('output').textContent=manual?history.length+' bước':pos+' / '+moves.length
    $('#undo').disabled=!history.length
    $('code').textContent=history.join(' ')
    slider.value=pos;$('#prev').disabled=!pos;$('#next').disabled=pos===moves.length
    $('#sequence').querySelectorAll('button').forEach((el,i)=>el.ariaPressed=String(i===pos-1))
    const last=manual?history.at(-1):moves[pos-1]
    $('.info').textContent=last?describe(last):'Kéo khối để xem các mặt. Chiều xoay tính khi nhìn thẳng vào mặt cần xoay.'
    if(manual&&history.length){
      const current=apply(start,history.join(' '))
      if(goal==='XCross'&&hasXCross(current)) $('.info').textContent='Đúng X-Cross! Dấu cộng trắng và cặp trước phải đã khớp.'
      else if(goal==='Cross'?hasCross(current):isSolved(current)) $('.info').textContent=goal==='Cross'?'Đúng dấu cộng trắng! '+(history.length<=8?'Đạt mục tiêu 8 bước.':'Thử lại trong 8 bước.'):'Đã giải xong khối!'
    }
  }
  function seek(index){stop();pos=index;view.set(apply(start,moves.slice(0,pos).join(' ')));refresh()}
  function setup(){
    slider.max=moves.length
    $('#sequence').innerHTML=moves.map((m,i)=>`<button data-step="${i+1}">${m}</button>`).join('')
    seek(0)
  }
  $('#sequence').onclick=e=>{if(e.target.dataset.step)seek(+e.target.dataset.step)}
  slider.oninput=()=>seek(+slider.value)
  $('#setup').onclick=()=>seek(0)
  function advance(){view.animate(moves[pos++],400/+$('select').value);refresh()}
  $('#prev').onclick=()=>{stop();view.animate(inverse(moves[--pos]));refresh()}
  $('#next').onclick=()=>{stop();advance()}
  function play(){
    if(timer)return stop()
    if(pos===moves.length)seek(0)
    function tick(){
      if(pos===moves.length)return stop()
      advance();$('#play').textContent='Tạm dừng';timer=setTimeout(tick,650/+$('select').value)
    }
    tick()
  }
  $('#play').onclick=play
  function reset(){history=[];manual=true;seek(0)}
  $('#try').onclick=reset;$('#demo').onclick=()=>{manual=false;seek(0)}
  if(free){
    $('#mix').onclick=()=>{moves=[];start=apply(solved(),scramble());reset()}
    $('form').onsubmit=e=>{
      e.preventDefault()
      try {
        const tokens=parse($('#custom').value)
        if(!tokens.length)throw Error('Hãy nhập ít nhất một bước xoay.')
        moves=tokens;start=apply(solved(),inverse(tokens.join(' ')));manual=false;setup();play()
      }catch(err){stop();$('.info').textContent=err.message}
    }
  }
  $('.keys').innerHTML=[...new Set(free?'RUFLDBMESxyzrufldb':'RUFLDB'+moves.map(m=>m[0]).join(''))].map(f=>`<div>${['',"'",'2'].map(s=>`<button>${f+s}</button>`).join('')}</div>`).join('')
  $('.keys').onclick=e=>{if(e.target.matches('button')){history.push(e.target.textContent);view.animate(history.at(-1));refresh()}}
  $('#undo').onclick=()=>{view.animate(inverse(history.pop()));refresh()}
  $('#again').onclick=()=>{if(free){start=solved();moves=[]}reset()}
  setup()
  return stop
}
