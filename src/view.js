import { apply, solved } from './cube.js'

const palette = {U:'#ffda24',F:'#13c986',R:'#ff772e',L:'#f44350',D:'#f6f8ff',B:'#2581ff'}
const rad = Math.PI / 180
const dot = (p,q) => p.reduce((n,x,i)=>n+x*q[i],0)
function rotate(point, axis, angle) {
  const p = [...point], a=(axis+1)%3, b=(axis+2)%3
  p[a]=point[a]*Math.cos(angle)-point[b]*Math.sin(angle)
  p[b]=point[b]*Math.cos(angle)+point[a]*Math.sin(angle)
  return p
}
const stickers = solved().map((face,i)=>{
  const u=i%3-1, v=Math.floor(i/3)%3-1
  const center={U:[u,1,v],R:[1,-v,-u],F:[u,-v,1],D:[u,-1,-v],L:[-1,-v,u],B:[-u,-v,-1]}[face]
  const axis=['RL','UD','FB'].findIndex(pair=>pair.includes(face))
  return {center,axis,i}
})
// Exterior stickers and dark inner surfaces revealed during a slice turn.
const surfaces=stickers.map(({center,axis,i})=>({center,axis,i,sign:center[axis]}))
for(const {center} of stickers.filter(({center,axis})=>center.findIndex(x=>x!==0)===axis)){
  for(let a=0;a<3;a++) for(const sign of [-1,1]) {
    if(center[a]!==sign) surfaces.push({center,axis:a,sign,i:-1})
  }
}
function rotation(move,progress){
  const f=move[0], axis=['RLrlMx','UDudEy','FBfbSz'].findIndex(s=>s.includes(f))
  const side='LDBldbME'.includes(f)?-1:1
  const angle=-side*progress*rad*(move[1]==='2'?180:move[1]==="'"?-90:90)
  return p=> 'xyz'.includes(f)||('MES'.includes(f)?p[axis]===0:f===f.toLowerCase()?p[axis]!==-side:p[axis]===side)
    ? q=>rotate(q,axis,angle) : q=>q
}
export function viewer(canvas, initial=solved(),hero=false){
  const c=canvas.getContext('2d')
  let yaw, pitch, drag, frame, state=initial, turn=null
  const reset=()=>{yaw=hero?36:-36;pitch=29}
  reset()
  function draw(){
    const size=canvas.width
    c.clearRect(0,0,size,size)
    const view=p=>rotate(rotate(p,1,yaw*rad),0,pitch*rad)
    const spin=turn?rotation(turn.move,turn.progress):null
    const items=[]
    for(const {center,axis,sign,i} of surfaces){
      if(!turn && i<0) continue
      const transform=spin?spin(center):p=>p
      const point=(x,y)=>{
        const p=[...center]
        p[axis]+=sign*.5
        p[(axis+1)%3]+=x
        p[(axis+2)%3]+=y
        return view(transform(p))
      }
      const n=[0,0,0];n[axis]=sign
      const normal=view(transform(n)), middle=point(0,0)
      if(normal[2]*13<=dot(normal,middle)) continue
      items.push({point,z:middle[2],light:normal[1],i})
    }
    for(const {point,light,i} of items.sort((a,b)=>a.z-b.z)){
      function project(x,y){
        const [a,b,z]=point(x,y), k=size*2.36/(13-z)
        return [size/2+a*k,size*.49-b*k]
      }
      function square(r,corner,fill){
        c.beginPath()
        c.moveTo(...project(-r+corner,-r))
        for(const [a,b] of [[1,-1],[1,1],[-1,1],[-1,-1]]){
          c.lineTo(...project(a*(r-(a!==b?corner:0)),b*(r-(a===b?corner:0))))
          c.quadraticCurveTo(...project(a*r,b*r),...project(a*(r-(a===b?corner:0)),b*(r-(a!==b?corner:0))))
        }
        c.closePath();c.fillStyle=fill;c.fill()
      }
      square(.508,.066,'#0b0e14')
      if(i<0) continue
      square(.461,.105,palette[state[i]])
      const shine=c.createLinearGradient(0,size*.15,0,size*.87)
      shine.addColorStop(0,'rgba(255,255,255,.16)')
      shine.addColorStop(1,'rgba(0,0,22,'+(light>0?.09:.26)+')')
      c.fillStyle=shine;c.fill();c.lineWidth=size*.0028;c.strokeStyle='#ffffff36';c.stroke()
    }
  }
  function set(next){cancelAnimationFrame(frame);turn=null;state=next;draw()}
  function animate(move,ms=390){
    if(turn) set(apply(state,turn.move))
    const start=performance.now()
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return set(apply(state,move))
    function step(t){
      const f=Math.min(1,Math.max(0,(t-start)/ms))
      if(f===1) return set(apply(state,move))
      turn={move,progress:f*f*(3-2*f)}
      draw();frame=requestAnimationFrame(step)
    }
    step(start)
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
  canvas.onlostpointercapture=()=>{drag=null}
  canvas.onpointermove=e=>{
    if(!drag)return
    yaw=drag[2]+(e.clientX-drag[0])*.55
    pitch=drag[3]-(e.clientY-drag[1])*.55
    draw()
  }
  canvas.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return
    e.preventDefault()
    yaw+=({ArrowRight:15,ArrowLeft:-15}[e.key]||0)
    pitch+=({ArrowUp:15,ArrowDown:-15}[e.key]||0)
    draw()
  }
  draw()
  return {set,animate,home(){reset();draw()}}
}