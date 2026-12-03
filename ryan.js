(function(){
  var root=document.documentElement,$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* menu */
  var menu=document.getElementById('menu'),burger=document.getElementById('burger'),icon=burger.querySelector('i');
  function setMenu(open){menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);icon.className=open?'fa-solid fa-xmark':'fa-solid fa-bars'}
  burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  /* theme */
  document.getElementById('theme').addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme',dark?'light':'dark');
  });
  document.getElementById('yr').textContent=new Date().getFullYear();

  /* header shadow */
  var header=document.querySelector('header');
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>8)}
  onScroll();addEventListener('scroll',onScroll,{passive:true});

  /* active nav link */
  var links=$('nav a.link');
  var spy=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)});
  })},{rootMargin:'-45% 0px -50% 0px'});
  $('section[id]').forEach(function(s){spy.observe(s)});

  /* count-up */
  function countUp(el){
    var to=+el.dataset.to;if(reduce){el.textContent=to;return}
    var t0=null;(function step(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now());
  }
  $('.pips i').forEach(function(s,i){s.style.setProperty('--i',i)});

  /* scroll reveal */
  var targets=$('.about-grid>*,.award,.timeline li,.skill,.card,section h2,.lead,.about-more h3,.contact .btn,.socials');
  targets.forEach(function(el){
    el.classList.add('reveal');
    var sibs=Array.prototype.slice.call(el.parentNode.children);
    el.style.setProperty('--d',Math.min(sibs.indexOf(el),8));
  });
  if(reduce||!('IntersectionObserver' in window)){targets.forEach(function(el){el.classList.add('in')});$('.count').forEach(countUp);return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    e.target.classList.add('in');io.unobserve(e.target);
    $('.count',e.target).forEach(countUp);
  })},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  targets.forEach(function(el){io.observe(el)});
})();
