/* One-shot animations only when sections are visible. No scroll locking, no hidden content. */
(()=>{'use strict';const init=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
const sections=[...document.querySelectorAll('main section')];
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rj-cine-enter');observer.unobserve(e.target)}}),{threshold:.04,rootMargin:'0px 0px -12% 0px'});
sections.forEach(el=>{el.classList.add('rj-cine-section');observer.observe(el)});
const cards=[...document.querySelectorAll('#options article,#travel-guide .rj-tile,#safaris article,#services article,#rates article,#safari-packages article')];
const cardsObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rj-cine-enter');cardsObserver.unobserve(e.target)}}),{threshold:.05});
cards.forEach(el=>{el.classList.add('rj-cine-item');cardsObserver.observe(el)});
document.documentElement.classList.add('rj-cine-ready');};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init,{once:true}):init();})();
