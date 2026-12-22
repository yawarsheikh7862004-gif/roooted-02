(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const play=(el,frames,duration=750,delay=0)=>{if(el&&!reduce.matches&&el.animate)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.18,.7,.22,1)',fill:'backwards'})}
const rise=(el,d=0)=>play(el,[{opacity:.15,translate:'0 36px'},{opacity:1,translate:'0 0'}],820,d)
const turns=all('.queen')
turns.forEach(b=>b.addEventListener('click',()=>{
 turns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 $('#lineage b').textContent=b.querySelector('strong').textContent+' · '+b.querySelector('span').textContent
 $('#lineage p').textContent=b.querySelector('template').content.textContent
 rise($('#lineage'))
}))
for(const arch of all('.arch:has(.vista)')){
 if(!arch.querySelector('.image-stamp'))arch.insertAdjacentHTML('beforeend','<small class="image-stamp">AI illustration</small>')
}
const season=$('.season')
if(season){
 const cycle=$('.sun-cycle'),switches=all('.switches button'),sun=$('.sky i'),outputs=all('.shifts output')
 let afternoon=false,use12=true,auto=!reduce.matches,visible=false,tid,raw=[],flight
 const format=t=>t.replace(/(\d\d):(\d\d)/g,(_,h,m)=>use12?(Number(h)%12||12)+':'+m+(Number(h)<12?' AM':' PM'):h+':'+m)
 function arm(){
  clearTimeout(tid)
  if(visible&&auto&&!document.hidden&&!reduce.matches)tid=setTimeout(()=>select(!afternoon),5500)
 }
 function select(pm){
  afternoon=pm
  cycle.classList.toggle('pm',pm)
  flight?.cancel()
  sun.style.left=pm?'83%':'17%'
  flight=play(sun,[{left:pm?'17%':'83%',top:'36%'},{left:'50%',top:'16%'},{left:pm?'83%':'17%',top:'36%'}],1350)
  outputs.forEach((out,i)=>{
   out.textContent=format(raw[i]||'Confirm access')
   const active=Boolean(i)===pm
   out.parentElement.classList.toggle('chosen-time',active)
   switches[i].setAttribute('aria-pressed',active)
  })
  const title=$('.sky span')
  title.textContent=(pm?'Afternoon':'Morning')+' · '+outputs[+pm].textContent
  play(title,[{opacity:.2,scale:'.8'},{opacity:1,scale:'1'}])
  arm()
 }
 function state(){
  switches[2].textContent=auto?'Ⅱ':'▶'
  switches[2].setAttribute('aria-label',(auto?'Pause':'Play')+' shift animation')
  arm()
 }
 function month(){
  raw=outputs.map(x=>x.textContent)
  select(false)
  rise($('#at-month-title'))
  play($('.weather'),[{clipPath:'inset(0 28% 0 0 round 48px)'},{clipPath:'inset(0 0% 0 0 round 0px)'}],900)
 }
 all('[data-at-month]').forEach(el=>el.addEventListener('click',month))
 switches.slice(0,2).forEach((b,i)=>b.onclick=()=>{auto=false;state();select(Boolean(i))})
 switches[2].onclick=()=>{auto=!auto;state();if(auto)select(!afternoon)}
 $('#format-toggle').onclick=e=>{
  use12=!use12;e.currentTarget.textContent=use12?'12 hr':'24 hr';e.currentTarget.setAttribute('aria-pressed',use12)
  select(afternoon)
 }
 month();state()
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;arm()}).observe(cycle)
 document.addEventListener('visibilitychange',arm)
}
if(reduce.matches)return
const buttons='button:not(:disabled),a.btn,a.cta,.packages a,.blade a,.float a,#top a,#services a,a[href*="booking-form"],a[href*="wa.me"]'
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest(buttons)
 if(b)play(b,[{scale:'1'},{scale:'.91'},{scale:'1.05'},{scale:'1'}],450)
},{passive:true})
document.addEventListener('focusin',e=>{if(e.target.matches(buttons)&&e.target.matches(':focus-visible'))rise(e.target)})
const viewer=new IntersectionObserver(entries=>{
 for(const e of entries){
  const el=e.target
  if(!e.isIntersecting)continue
  if(el.matches('.rj-ex-card')){
   const dir=el.matches(':nth-child(even)')?1:-1
   play(el,[{opacity:.25,translate:'0 95px',scale:'.91'},{opacity:1,translate:'0 0',scale:'1'}],1000)
   play(el.querySelector('.service-shot'),[{clipPath:dir>0?'inset(0 0 0 95%)':'inset(0 95% 0 0)'},{clipPath:'inset(0 0 0 0)'}],1250)
   play(el.querySelector('img'),[{scale:'1.28'},{scale:'1'}],1950)
   ;[...el.querySelector('.service-copy').children].forEach((x,i)=>rise(x,90*i+110))
  }else if(el.matches('.queen,.costs article')){
   const index=[...el.parentNode.children].indexOf(el)
   play(el,[{opacity:.18,translate:'0 72px',rotate:(index%2?-5:5)+'deg',scale:'.86'},{opacity:1,translate:'0 0',rotate:'0deg',scale:'1'}],1000,index%4*110)
  }else if(el.matches('.weather,.rj-stay-photos img,.subhead .vista')){
   play(el,[{clipPath:'circle(9% at 50% 55%)'},{clipPath:'circle(80% at 50% 55%)'}],1300)
  }else if(el.matches('.months')){
   ;[...el.children].forEach((b,i)=>rise(b,i*55))
  }else if(el.matches('.subhead h1,.journal-heading h2,.rj-ex-head h2')){
   play(el,[{opacity:.1,translate:'0 36px',clipPath:'inset(0 0 100% 0)'},{opacity:1,translate:'0 0',clipPath:'inset(0 0 0% 0)'}],960)
  }else rise(el)
 }
},{rootMargin:'0px 0px -5% 0px'})
all('.subhead h1,.subhead .vista,.reader section:not(.breakdown),.reader>p,.reader>details,.reader>.cta,.rj-ex-head h2,.rj-ex-card,.journal-heading h2,.costs article,.queen,.weather,.months,.shifts,.sun-cycle,.closures,#safari-packages article,#rates tr,#how-to-plan li,#booking-guides a,#faq details,#faq .rj-faq-item,#about h2,.rj-stay-photos img,.outro h2,.rj-footer-social,.ai-footer,.travel-card,.rj-tile,#booking-form .booking-note').forEach(el=>viewer.observe(el))
const meter=document.createElement('div');meter.className='scroll-line';meter.setAttribute('aria-hidden','true');document.body.append(meter)
let waiting=false
function progress(){
 if(waiting)return
 waiting=true
 requestAnimationFrame(()=>{meter.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';waiting=false})
}
addEventListener('scroll',progress,{passive:true});progress()
})();
