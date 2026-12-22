(()=>{
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
const animate=!!window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches
const hero=$('#frontier'),cards=all('.blade')
function expand(target){
 if(target.classList.contains('expanded'))return
 for(const card of cards){
  let open=target===card
  card.classList.toggle('expanded',open)
  card.querySelector('button').setAttribute('aria-expanded',open)
  card.querySelector('div').hidden=!open
 }
 if(animate){
  gsap.fromTo(target.querySelector('img'),{scale:1.28},{scale:1,duration:1.4,ease:'power3.out',overwrite:true})
  gsap.fromTo(target.querySelectorAll('div>*'),{opacity:0,y:18},{opacity:1,y:0,duration:.5,delay:.2,stagger:.08,overwrite:true})
 }
}
cards.forEach(card=>card.addEventListener('click',()=>expand(card)))
if(hero){
 $('.quick a[href="#options"]').onclick=()=>expand(cards[1])
 const logo=$('#top img')
 if(logo)$('.fieldmenu').insertAdjacentHTML('afterbegin','<img src="'+logo.getAttribute('src')+'" alt="Rooted Journeys" width="65" height="65">')
}
if(!animate)return
gsap.registerPlugin(ScrollTrigger)
function reveal(selector,style){
 all(selector).forEach((el,i)=>{
 gsap.fromTo(el,style,{opacity:1,y:0,rotation:0,scale:1,clipPath:'inset(0% 0% 0% 0% round 0px)',duration:1.05,delay:(i%3)*.075,ease:'power3.out',clearProps:'transform,clipPath,opacity',scrollTrigger:{trigger:el,start:'top 95%',toggleActions:'play none none reset'}})
 })
}
reveal('.reader .arch,.subhead .arch,.rj-field figure,.gallery-item,.wildstrip button,.blade,#safaris .shadow-card,.packages a',{opacity:.25,scale:.91,y:42,clipPath:'inset(0% 0% 32% 0% round 25px)'})
reveal('.reader h2,#options h2,#zones h2,#rates h2,#safaris h2,.seasonbody h2,.rj-field h2,#gallery h2',{opacity:.25,y:35})
if(!hero)return
const ring=$('.scenes')
gsap.timeline().fromTo(ring,{scale:.55,rotation:-12,opacity:0},{scale:1,rotation:0,opacity:1,duration:1.45,ease:'back.out(1.3)'}).fromTo('.story:first-child .quick a',{scale:.9,y:9},{scale:1,y:0,stagger:.09,duration:.42,clearProps:'transform'},.15)
gsap.to('.drive svg',{x:()=>Math.max(0,document.documentElement.clientWidth-106),ease:'none',scrollTrigger:{trigger:hero,start:'top 20%',end:'bottom 10%',scrub:.65,invalidateOnRefresh:true}})
gsap.to('.drive svg',{y:-3,duration:.23,repeat:-1,yoyo:true})
gsap.fromTo('.weather',{backgroundPosition:'40% 50%'},{backgroundPosition:'65% 50%',scrollTrigger:{trigger:'.season',start:'top bottom',end:'bottom top',scrub:1}})
const sceneChange=new MutationObserver(()=>{
 const active=$('.story:not([hidden])')
 if(active)gsap.fromTo(active.children,{opacity:0,y:20},{opacity:1,y:0,duration:.62,stagger:.085,overwrite:true})
})
sceneChange.observe($('.stories'),{attributes:true,attributeFilter:['hidden'],subtree:true})
const zone=$('#zoneImage')
new MutationObserver(()=>{
 gsap.fromTo(zone,{scale:1.18,clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',scale:1,duration:.95,ease:'power3.out',overwrite:true})
 gsap.fromTo('#zoneTitle',{x:35,opacity:0},{x:0,opacity:1,duration:.65,overwrite:true})
}).observe(zone,{attributes:true,attributeFilter:['src']})
all('[data-filter]').forEach(b=>b.addEventListener('click',()=>requestAnimationFrame(()=>gsap.fromTo(all('.gallery-item').filter(x=>x.offsetWidth),{scale:.85,opacity:.4},{scale:1,opacity:1,stagger:.08,duration:.5,overwrite:true}))))
// Refract narrow strips of the photographed water as a wave passes through.
const img=ring.querySelector('img'),c=document.createElement('canvas')
c.setAttribute('aria-hidden','true');c.width=c.height=640;ring.append(c)
const ctx=c.getContext('2d'),still=document.createElement('canvas')
still.width=still.height=640
let visible=false,ready=false,last=0,hit=0,x=256,y=477,raf
function prepare(){
 if(!img.naturalWidth)return
 const h=img.naturalHeight
 still.getContext('2d').drawImage(img,(img.naturalWidth-h)*.89,0,h,h,0,0,640,640)
 ready=true
}
if(img.complete)prepare();else img.addEventListener('load',prepare)
function draw(now){
 if(!visible)return
 raf=requestAnimationFrame(draw)
 if(now-last<40||!ready||!img.classList.contains('active'))return
 last=now
 if(now-hit>3200){hit=now;x=182+Math.random()*235;y=458+Math.random()*56}
 const t=(now-hit)/1000
 ctx.clearRect(0,0,640,640)
 for(let j=446;j<640;j+=3){
 const dx=Math.sin(j*.24+now*.003)*2.6+Math.sin(j*.075-now*.002)*2
 const dy=Math.sin(j*.12+now*.003)*1.8
 ctx.drawImage(still,3,j+dy,634,3,3+dx,j,634,3)
 }
 ctx.save();ctx.translate(x,y)
 if(t<.62){
 const top=-280*(1-(t/.62)**2)
 ctx.fillStyle='#ffefbf';ctx.shadowColor='#fff1be';ctx.shadowBlur=9;ctx.beginPath();ctx.ellipse(0,top,4,8,0,0,7);ctx.fill()
 }else for(let k=0;k<4;k++){
 const a=(t-.62-k*.21)/1.9
 if(a<=0||a>=1)continue
 const r=8+175*Math.pow(a,.72)
 ctx.beginPath();ctx.ellipse(0,0,r,r*.23,0,0,Math.PI*2)
 ctx.lineWidth=3-a*2;ctx.strokeStyle='rgba(255,232,179,'+(.87*(1-a))+')';ctx.stroke()
 ctx.translate(0,3);ctx.strokeStyle='rgba(20,28,22,'+(.65*(1-a))+')';ctx.stroke();ctx.translate(0,-3)
 }
 ctx.restore()
}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(raf);if(visible){hit=performance.now();raf=requestAnimationFrame(draw)}}).observe(ring)
ring.addEventListener('pointerdown',e=>{const rect=c.getBoundingClientRect();x=Math.max(120,Math.min(510,640*(e.clientX-rect.left)/rect.width));y=470;hit=performance.now()-610})
window.addEventListener('load',()=>ScrollTrigger.refresh())
})();
