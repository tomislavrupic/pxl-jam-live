'use strict'
const $=s=>document.querySelector(s)
const views=[...document.querySelectorAll('[data-view]')]
const descriptions=[
 'Queue a scene on either side. Use the crossfader and cuts to bring it into the mix.',
 'Open the Camelot wheel to choose the next key while the other deck keeps playing.',
 'Follow the bass from its clip through 32 TRIO to the mixer. Select any channel along the bottom to see its rack.',
 'Generate a new acid line in Fruitfly Acid, then shape it with the filter while both decks play.',
 'Record a take and compare Deck A, Deck B and the stereo mix. Export the mix as a WAV.'
]
const imageDescriptions=[
 $('#screen').alt,
 'The Camelot wheel above Deck A with Deck B’s clip grid alongside it.',
 'The 32 TRIO bass synth in the A03 rack with the signal path on the left and 16 channels below.',
 'Fruitfly Acid’s glowing wings, Generate button and sound controls in the B04 synth rack.',
 'Orange and teal deck waveforms above the white stereo mix on the Timeline.'
]
let active=0
function show(i){
 active=(i+views.length)%views.length
 views.forEach((v,j)=>v.setAttribute('aria-pressed',j===active))
 const v=views[active]
 $('#screen').src='media/'+v.dataset.view+'.png'
 $('#screen').alt=imageDescriptions[active]
 $('#counter').textContent='0'+(active+1)+' / 05'
 $('#explain').textContent=descriptions[active]
}
views.forEach((v,i)=>v.onclick=()=>show(i))
$('.pager button').onclick=()=>show(active-1)
$('.pager button:last-child').onclick=()=>show(active+1)
const players=[$('#catPlayer'),$('#prism'),$('#player')], photo=$('#photo')
document.querySelectorAll('[data-play]').forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 const player=document.getElementById(a.dataset.play||'player')
 const video=player.querySelector('video')
 e.preventDefault()
 player.showModal()
 video.play().catch(()=>{})
})
for(const player of players)player.addEventListener('close',()=>player.querySelector('video').pause())
function showImage(img,label){
 $('#photo img').src=img.src
 $('#photo img').alt=img.alt
 $('#photo .bar span').textContent=label
 photo.setAttribute('aria-label',label+' screenshot')
 photo.showModal()
}
$('#enlarge').onclick=()=>showImage($('#screen'),views[active].textContent)
for(const modal of [...players,photo]){
 modal.querySelector('[data-close]').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal)modal.close()}
}
const entry=(parent,tag,text)=>{
 const el=document.createElement(tag)
 if(text)el.textContent=text
 parent.append(el)
 return el
}
// Show just the controls being discussed. Enlarge reveals the whole desk.
function showFeature(parent,group){
 const {file,alt,frame:[x,y,w,h,original]}=group.screen
 const view=entry(parent,'button')
 view.className='featureScreen'
 view.setAttribute('aria-label','Enlarge '+group.title+' screenshot')
 view.setAttribute('aria-haspopup','dialog')
 view.style.aspectRatio=w+' / '+h
 const img=entry(view,'img')
 img.alt=alt
 img.style.width=(100*original/w)+'%'
 img.style.left=(-100*x/w)+'%'
 img.style.top=(-100*y/h)+'%'
 img.src='media/'+file+'.png'
 img.onerror=()=>view.remove()
 entry(view,'span','⤢').setAttribute('aria-hidden','true')
 view.onclick=()=>showImage(img,group.title)
}
const groups=window.jamFeatures.map((group,i)=>{
 const b=entry($('#groups'),'button')
 entry(b,'small',String(i+1).padStart(2,'0'))
 b.append(group.title)
 b.onclick=()=>{
  groups.forEach(o=>o.setAttribute('aria-pressed',o===b))
  const details=$('#details')
  details.replaceChildren()
  entry(details,'p',group.intro)
  showFeature(details,group)
  const list=entry(details,'dl')
  for(const item of group.items){
   const el=entry(list,'div')
   entry(el,'dt',item.name)
   entry(el,'dd',item.body)
  }
  if(document.activeElement===b&&details.getBoundingClientRect().top<-48)
   details.scrollIntoView({block:'start',behavior:'instant'})
 }
 return b
})
groups[0].click()

// Two sets of contours share a baseline like the two sides of the desk.
const canvas=$('#signal'),ctx=canvas.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let visible=false,request=0,painted=-100,phase=0,width=0,height=0
function draw(t){
 const w=width,h=height
 ctx.clearRect(0,0,w,h)
 const x0=w*.56,y0=h*.50
 for(let y=42;y<h-36;y+=24)for(let x=14;x<w-24;x+=24){
  ctx.fillStyle='rgba(141,167,174,'+Math.max(0,.27-.72*Math.hypot((x-x0)/w*.5,(y-y0)/h))+')'
  ctx.fillRect(x,y,1.3,1.3)
 }
 for(let bank=0;bank<2;bank++){
  const sign=bank?-1:1
  const grad=ctx.createLinearGradient(0,0,w,0)
  const color=bank?'97,227,201':'255,124,62'
  grad.addColorStop(0,'rgba('+color+',0)')
  grad.addColorStop(.24,'rgba('+color+',0.18)')
  grad.addColorStop(.48,'rgba('+color+',0.98)')
  grad.addColorStop(.86,'rgba('+color+',1)')
  grad.addColorStop(1,'rgba('+color+',0.3)')
  ctx.strokeStyle=grad
  for(let i=0;i<42;i++){
   const j=i/41
   ctx.globalAlpha=.4+.6*Math.pow(1-j,0.6)
   ctx.lineWidth=i===0?2.45:Math.max(.92,Math.min(w/690,1.65))
   ctx.beginPath()
   for(let k=0;k<=280;k++){
    const u=k/280,x=w*u
    const a=10*u-1.6*j+bank*.84+t*.39
    const b=18*u+1.94*j+bank*1.25-t*.26
    const center=.61-.065*sign+.07*Math.sin(t*.25+bank)-.041*j
    const bell=Math.exp(-Math.pow((u-center)/.236,2))
    const roll=.06*Math.sin(a)+.045*Math.sin(b)+.03*Math.sin(30*u-.37*t+2*j)
    const span=.24+.075*Math.cos(a+.04*t)+.06*Math.sin(b)-j*.26
    const y=h*(.50-sign*(span*bell+roll+.12*(j-.5)*(1-bell))+.037*Math.sin(8*u-1.25*t))
    k?ctx.lineTo(x,y):ctx.moveTo(x,y)
   }
   ctx.stroke()
  }
 }
 ctx.globalAlpha=1
}
function frame(t){
 request=0
 if(!visible||document.hidden||players.some(p=>p.open)||photo.open||reduced.matches)return
 if(t-painted>=41){
  phase+=Math.min(.07,(t-painted)/1000)
  painted=t;draw(phase)
 }
 request=requestAnimationFrame(frame)
}
function resume(){if(!request)request=requestAnimationFrame(frame)}
new ResizeObserver(()=>{
 const s=Math.min(devicePixelRatio||1,2)
 width=canvas.clientWidth;height=canvas.clientHeight
 canvas.width=Math.round(width*s);canvas.height=Math.round(height*s)
 ctx.setTransform(s,0,0,s,0,0);draw(phase)
}).observe(canvas)
new IntersectionObserver(es=>{visible=es[0].isIntersecting;resume()}).observe(canvas)
document.addEventListener('visibilitychange',resume)
for(const el of [photo,...players])el.addEventListener('close',resume)
reduced.addEventListener('change',resume)
