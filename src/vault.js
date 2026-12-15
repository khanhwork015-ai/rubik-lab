import {cases} from './cases.js'
import {apply,solved,inverse,parse} from './cube.js'
import {player} from './player.js'

const colors={U:'#ffda24',R:'#ff772e',F:'#13c986',D:'#f6f8ff',L:'#f44350',B:'#2581ff'}
function diagram({alg,group}){
  const state=apply(solved(),inverse(alg))
  const cell=(i,x,y,w=18,h=18)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${colors[state[i]]}"/>`
  let svg=state.slice(0,9).map((_,i)=>cell(i,11+i%3*20,11+Math.floor(i/3)*20)).join('')
  for(let i=0;i<3;i++){
    const a=11+20*i,b=51-20*i
    svg+=cell(18+i,a,72,18,7)+cell(45+i,b,1,18,7)+cell(9+i,72,b,7,18)+cell(36+i,1,a,7,18)
  }
  if(group==='PLL'){
    const positions=apply(Array.from({length:54},(_,i)=>i),inverse(alg))
    const xy=i=>[20+i%3*20,20+Math.floor(i/3)*20]
    for(let i=0;i<9;i++){
      const j=positions[i]
      if(i===j)continue
      const [x,y]=xy(i),[u,v]=xy(j)
      const r=Math.hypot(u-x,v-y),angle=Math.atan2(v-y,u-x)*180/Math.PI
      svg+=`<path transform="translate(${x} ${y}) rotate(${angle})" d="M3 0H${r-3}m-5-4 5 4-5 4" stroke="#222" fill="none" stroke-width="2"/>`
    }
  }
  return `<svg viewBox="0 0 80 80" aria-label="Thế ban đầu nhìn từ trên" role="img">${svg}</svg>`
}
const filters={group:'',level:'',shape:'',hand:'',query:''}
export function vault(main,id,mode){
  const item=cases.find(c=>c.id===id)
  if(item){
    main.innerHTML=`<div class="split"><section><a class="back" href="#vault">← Thư viện công thức</a>
      <div class="kicker">${item.shape}</div><h1>${item.name}</h1>
      <div class="pattern">${diagram(item)}<p>${item.tip}</p></div>
      <p class="tip">Đặt tâm vàng ở trên, xanh lá ở trước. Khối đã ở thế ban đầu. Chọn từng ký hiệu để xem đến bước đó.</p>
      <details><summary>Mã tạo thế từ khối đã giải</summary><code>${inverse(item.alg)}</code></details>
      <div class="row"><a class="btn primary" href="#practice/${item.id}">Luyện bấm giờ</a><a class="back" href="#notation">Tra ký hiệu xoay →</a></div></section><div class="player"></div></div>`
    return player(main.querySelector('.player'),item.alg)
  }
  if(['OLL','PLL','F2L'].includes(id))Object.assign(filters,{group:id,level:mode==='basic'?'basic':'',shape:'',hand:'',query:''})
  main.innerHTML=`<section class="vault"><h1>Thư viện công thức</h1>
    <div class="filters row">
    <input type="search" name="query" placeholder="Tìm tên hoặc chuỗi xoay…" aria-label="Tìm công thức">
    <select name="group" aria-label="Kỹ thuật"><option value="">Mọi kỹ thuật</option><option>F2L</option><option>OLL</option><option>PLL</option></select>
    <select name="level" aria-label="Cấp độ"><option value="">Tất cả cấp độ</option><option value="basic">Cơ bản / 2-Look</option><option value="advanced">Nâng cao</option></select>
    <select name="shape" aria-label="Hình dạng"></select>
    <select name="hand" aria-label="Kiểu xoay"><option value="">Mọi kiểu xoay</option><option value="R">Thiên tay phải</option><option value="L">Thiên tay trái</option><option value="OH">Một tay · RU / LU</option></select>
    <button>Xóa lọc</button></div>
    <p role="status"></p><div class="results"></div></section>`
  const form=main.querySelector('.filters')
  function update(){
    const list=cases.filter(c=>{
      if(filters.group&&filters.group!==c.group)return false
      if(filters.level&&c.basic!==(filters.level==='basic'))return false
      const sides=parse(c.alg).map(m=>m[0].toUpperCase()).join('')
      const right=sides.split('R').length-sides.split('L').length
      if(filters.hand==='R'&&right<=0||filters.hand==='L'&&right>=0)return false
      if(filters.hand==='OH'&&!/^[RU]+$|^[LU]+$/.test(sides))return false
      return [c.name,c.shape,c.alg].some(value=>value.toLowerCase().includes(filters.query.trim().replaceAll('′',"'").toLowerCase()))
    })
    const shapes=[...new Set(list.map(c=>c.shape))]
    if(!shapes.includes(filters.shape))filters.shape=''
    form.querySelector('[name=shape]').innerHTML='<option value="">Mọi hình dạng</option>'+shapes.map(s=>'<option>'+s+'</option>').join('')
    for(const key in filters)form.querySelector('[name='+key+']').value=filters[key]
    const results=list.filter(c=>!filters.shape||c.shape===filters.shape)
    main.querySelector('[role=status]').textContent=results.length?results.length+' công thức · Chọn một thế để luyện trên khối 3D.':'Không có kết quả. Thử xóa bộ lọc hoặc đổi từ khóa.'
    main.querySelector('.results').innerHTML=results.map(c=>`<a href="#vault/${c.id}">${diagram(c)}<div>
      <b>${c.name}</b>
      <small>${c.shape} · ${parse(c.alg).length} bước</small>
      <code>${c.alg}</code>
    </div></a>`).join('')
  }
  form.oninput=e=>{filters[e.target.name]=e.target.value;update()}
  form.querySelector('button').onclick=()=>{for(const key in filters)filters[key]='';update()}
  update()
}
