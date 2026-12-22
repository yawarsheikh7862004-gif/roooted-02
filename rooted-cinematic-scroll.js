/* Cinematic scroll entrances; no repeated logo, no scroll hijacking. */
(()=>{'use strict';
if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function init(){
 const main=document.querySelector('main')||document.body;
 const sections=[...main.querySelectorAll('section')].filter(el=>el.getBoundingClientRect().height>140&&!el.closest('form'));
 if(!sections.length)return;
 sections.forEach((section,i)=>{
  section.classList.add('rj-cine-section');
  section.style.setProperty('--rj-cine-side',i%2?'1':'-1');
  if(i===0)section.classList.add('rj-cine-visible');
 });
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('rj-cine-visible');observer.unobserve(entry.target)}
 }),{threshold:0.08,rootMargin:'0px 0px -4% 0px'});
 sections.forEach(section=>observer.observe(section));
 document.documentElement.classList.add('rj-cine-ready');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
