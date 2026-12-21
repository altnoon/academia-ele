/* Shared behaviour for inner pages: swipe-row dots on phones, the "how we start" timeline, the walkthrough video.
   Copied from the home page scripts so inner pages behave the same. */
{
/* phones: dots under every swipe row */
document.querySelectorAll('.how ol,.camb ol:not(.steps),.diff .cards,.progs,.who .cols,.places .grid,.gal,.reviews .grid,.sch,.rw,.camp-strip,.ev,.ig-grid,.tgrid').forEach(row=>{
 const items=[...row.children],dots=document.createElement('div');dots.className='sw-dots';dots.setAttribute('aria-hidden','true');
 items.forEach(li=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.addEventListener('click',()=>row.scrollTo({left:li.offsetLeft-items[0].offsetLeft,behavior:'smooth'}));dots.append(b)});
 row.after(dots);
 const mark=()=>{const x=row.scrollLeft;let k=0,best=1e9;items.forEach((li,j)=>{const d=Math.abs(li.offsetLeft-items[0].offsetLeft-x);if(d<best){best=d;k=j}});if(row.scrollLeft+row.clientWidth>=row.scrollWidth-4)k=items.length-1;[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',j===k))};
 row.addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark()});

/* how we start: scroll-driven timeline (Des, 2026-12-16) */
(()=>{const sec=document.querySelector('.how'),ol=sec&&sec.querySelector('ol');if(!ol||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const li=[...ol.children],wide=matchMedia('(min-width:761px)');sec.classList.add('how-js');let raf=0;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const tick=()=>{raf=0;const vh=innerHeight;
  if(wide.matches){const r=ol.getBoundingClientRect(),p=cl((vh*.82-r.top)/(vh*.62),0,1),n=li.length;
   li.forEach((e,i)=>{e.style.setProperty('--f',cl(p*n-i,0,1).toFixed(3));e.classList.toggle('on',p>0&&p*n>=i);
    const f=e.querySelector('figure').getBoundingClientRect();e.style.setProperty('--py',cl(((f.top+f.height/2)-vh/2)/vh*-34,-16,16).toFixed(1))})}
  else li.forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty('--py',0);e.style.setProperty('--f',1);if(r.top<vh*.85&&r.bottom>0&&r.left<innerWidth*.8&&r.right>innerWidth*.2)e.classList.add('on')})};
 const req=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);ol.addEventListener('scroll',req,{passive:true});tick()})();

/* walkthrough video: loads only near view; desktop autoplays muted, phones get a vertical 4:5 cut and tap to play.
   No controls bar: tapping the video plays or pauses it (Des, 2026-12-19). */
(function(){var f=document.querySelector('.tour');if(!f)return;var v=f.querySelector('video'),b=f.querySelector('.tour-play'),chip=f.querySelector('.tour-chip');
var c=navigator.connection||{},phone=matchMedia('(max-width:760px)').matches,big=matchMedia('(min-width:900px) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var auto=big&&!calm&&!c.saveData,src=phone?v.dataset.vert:(big&&!c.saveData)?v.dataset.hd:v.dataset.sd,seen=false,resume=false;
v.poster=phone?v.dataset.vposter:v.dataset.poster;if(phone&&chip)chip.textContent='Видео · '+(v.dataset.vdur||'0:45');
function load(){if(!v.src){v.src=src;}}
function play(){load();f.classList.add('started','playing');var p=v.play();if(p&&p.catch)p.catch(function(){f.classList.remove('playing')})}
v.addEventListener('play',function(){f.classList.add('playing')});
v.addEventListener('pause',function(){f.classList.remove('playing')});
b.addEventListener('click',function(){if(!v.paused){v.pause();if(window.ev)ev('tour_pause',{})}else{play();if(window.ev)ev('tour_play',{auto:false,vertical:phone})}});
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){if(auto&&!seen){seen=true;play()}else if(resume){resume=false;play()}}
  else if(!v.paused){resume=true;v.pause()}
})},{threshold:.35}).observe(f)}
})();
}
