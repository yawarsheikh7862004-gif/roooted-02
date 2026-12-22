/* Additive visual enhancement: booking, pricing, consent and existing interactions untouched. */
(function(){'use strict';
const ready=()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const home=document.body.classList.contains('home');if(!home)return;
 // Use ONE branded opening: no counter, no second logo intro, no repeated overlay.
 const oldOpening=document.getElementById('opening');if(oldOpening){oldOpening.hidden=true;oldOpening.setAttribute('aria-hidden','true');}
 const intro=document.createElement('div');intro.className='rj-intro';intro.setAttribute('aria-label','Rooted Journeys opening');
 intro.innerHTML='<div class="rj-intro-inner"><span class="rj-paw rj-paw-one" aria-hidden="true">🐾</span><span class="rj-paw rj-paw-two" aria-hidden="true">🐾</span><span class="rj-paw rj-paw-three" aria-hidden="true">🐾</span><img class="rj-intro-logo" src="rooted-journeys-logo-v2.webp" alt="Rooted Journeys"><div class="rj-intro-line"></div></div><button class="rj-intro-skip" type="button">Skip</button>';
 const close=()=>{intro.classList.add('rj-intro-done');setTimeout(()=>intro.remove(),650)};
 intro.querySelector('button').addEventListener('click',close);document.body.appendChild(intro);setTimeout(close,reduce?100:2100);
 // Keep native carousel controls; avoid replacing any existing photos or slider logic.
 const target=document.querySelector('#safaris');if(target&&!document.querySelector('.rj-photo-triptych')){
 const strip=document.createElement('div');strip.className='rj-photo-triptych';strip.setAttribute('aria-label','Ranthambore safari photography');
 [['wild-1.webp','Illustrative tiger in Ranthambore'],['wild-28.webp','Safari jeep'],['wild-25.webp','Ranthambore landscape']].forEach(([src,alt])=>{const img=document.createElement('img');img.src=src;img.alt=alt;img.loading='lazy';strip.appendChild(img)});
 target.insertBefore(strip,target.firstElementChild?.nextSibling||null);
 }
 // Current quota: only Canter. Do not change the advance, Tatkal or Premium Tatkal offers.
 document.querySelectorAll('a[data-package="Gypsy-Current"]').forEach(el=>el.remove());
 const zone=document.getElementById('zones');if(zone&&!zone.querySelector('.rj-zone-note')){const note=document.createElement('p');note.className='rj-zone-note';note.textContent='Illustrative zone presentation only — not an official forest map. Routes, gates and zone allotments depend on the Forest Department.';zone.insertBefore(note,zone.firstChild)}
 const candidates=document.querySelectorAll('#options .intro,#options .blade,#quote-guide>*,#services>*,#safaris>*,#safari-packages>*,#rates>div>*,#how-to-plan>*,#zones>div,#gallery>div,#booking-guides>div,#faq>div,#about>div');
 if(!reduce&&'IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rj-visible');obs.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});candidates.forEach((el,i)=>{el.classList.add('rj-reveal');obs.observe(el)});/* Leave all content visible; cinematic transitions handle motion. */}
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
