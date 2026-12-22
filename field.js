(()=>{
const $=s=>document.querySelector(s), motion=!matchMedia('(prefers-reduced-motion: reduce)').matches && window.gsap;
const header=$('header'),home=$('#frontier');
const links={'Home':'','Plan a safari':'#booking-form','Safari options':'#options','Zones 1–10':'#zones','Safari timings':'#at-interactive-shifts','Jeep & Canter':'#safaris','Rates & fees':'#rates','Experiences':'#services','Travel guide':'#travel-guide','Queens of Ranthambore':'#queens','Wildlife gallery':'#gallery','FAQs':'#faq','About us':'about-us.html','Contact':'contact-us.html','Facilitation fee':'facilitation-service.html','Disclaimer':'disclaimer.html'};
if(header){
 const menu=document.createElement('dialog');menu.className='fieldmenu';
 menu.innerHTML='<button aria-label="Close menu">×</button><small>ROOTED JOURNEYS / RANTHAMBORE</small><nav>'+Object.entries(links).map(([name,url])=>'<a href="'+(url.endsWith('.html')?url:'index.html'+url)+'">'+name+'</a>').join('')+'</nav>';
 document.body.append(menu);
 const btn=document.createElement('button');btn.className='eyes';btn.innerHTML='<i></i><i></i> Menu';btn.setAttribute('aria-haspopup','dialog');
 const old=$('#mobile-menu-btn');
 if(old){old.hidden=true;old.style.setProperty('display','none','important');header.append(btn)}else header.append(btn);
 btn.onclick=()=>{menu.showModal();if(motion)gsap.fromTo(menu.querySelectorAll('a'),{opacity:0,x:22},{opacity:1,x:0,stagger:.025,duration:.35})};
 menu.onclick=e=>{if(e.target.closest('a,button')||e.target===menu)menu.close()};
 if(motion)window.addEventListener('pointermove',e=>btn.style.setProperty('--look',(e.clientX/innerWidth-.5)*6+'px'));
}
const calendar=$('.season');
if(calendar){
 const winter=['07:00 – 10:30','14:00 – 17:30'],warm=['06:00 – 09:30','15:30 – 19:00'],mild=['06:30 – 10:00','14:30 – 18:00'];
 const times=[winter,mild,['06:15 – 09:45','15:00 – 18:30'],warm,warm,warm,null,null,null,mild,['06:45 – 10:15','14:15 – 17:45'],winter];
 const buttons=calendar.querySelectorAll('[data-at-month]');
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
 calendar.dataset.climate=!times[i]?'rain':i<2||i>9?'mist':'sun';
 calendar.querySelectorAll('output').forEach((o,j)=>o.textContent=times[i]?.[j]||'Confirm access');
 if(motion)gsap.fromTo('.shifts>div',{y:8,opacity:.35},{y:0,opacity:1,duration:.4,overwrite:true})
 }));
 buttons[new Date().getMonth()].click();
}
const print='<svg viewBox="0 0 48 46" fill="currentColor"><ellipse cx="7" cy="18" rx="5" ry="7" transform="rotate(-25 7 18)"/><ellipse cx="18" cy="9" rx="5" ry="8"/><ellipse cx="31" cy="9" rx="5" ry="8"/><ellipse cx="41" cy="18" rx="5" ry="7" transform="rotate(25 41 18)"/><path d="M10 32Q24 8 38 32Q45 47 29 42Q24 40 19 42Q3 47 10 32"/></svg>';
document.querySelectorAll('.weather,.reader,.subhead,#safaris,#gallery,#zones,#frontier,#about').forEach(el=>{
 const trail=document.createElement('span');trail.className='tracks';trail.setAttribute('aria-hidden','true');trail.innerHTML=print.repeat(4);el.append(trail);
 if(motion)new IntersectionObserver(([e])=>{if(e.isIntersecting)gsap.fromTo(trail.children,{opacity:0},{opacity:1,duration:.6,stagger:.32,overwrite:true})}).observe(el)
});
if(motion&&home){
 gsap.from('.stories',{opacity:0,y:24,duration:1});
 const pause=document.createElement('button');pause.className='pause';$('.pager').append(pause);
 let playing=true;
 function toggle(){pause.textContent=playing?'❚❚':'▶';pause.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')}
 toggle();pause.onclick=()=>{playing=!playing;toggle()};
 setInterval(()=>{if(playing&&!document.hidden&&home.getBoundingClientRect().bottom>0&&!home.matches(':focus-within')&&!$('dialog[open]'))$('[data-scene="1"]').click()},12000)
}
})();
