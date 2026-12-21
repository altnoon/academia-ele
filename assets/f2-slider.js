/* Founder band photo slider: crossfade, dots, arrows, swipe. Pauses on hover, focus and when off screen. */
(function(){
  var fig=document.querySelector('.f2-slider'); if(!fig) return;
  var imgs=[].slice.call(fig.querySelectorAll('.f2-slides img')); if(imgs.length<2) return;
  var cap=fig.querySelector('figcaption span'), nav=fig.parentNode.querySelector('.f2-nav'), dotsWrap=fig.parentNode.querySelector('.f2-dots');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i=0, timer=null, hover=false, seen=false, DELAY=3200;
  var dots=imgs.map(function(_,k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Снимка '+(k+1)+' от '+imgs.length);b.addEventListener('click',function(){go(k);restart()});dotsWrap.appendChild(b);return b});
  function go(n){ if(nav.classList.contains('play')){nav.classList.remove('play');void nav.offsetWidth;nav.classList.add('play')}
    n=(n+imgs.length)%imgs.length;
    var next=imgs[n]; if(next.loading==='lazy') next.loading='eager';
    imgs[i].classList.remove('on'); next.classList.add('on'); i=n;
    cap.textContent=next.getAttribute('data-cap')||'';
    dots.forEach(function(d,k){d.setAttribute('aria-current',k===i?'true':'false')}); dots[i].offsetWidth;
    var after=imgs[(i+1)%imgs.length]; if(after.loading==='lazy') after.loading='eager';
  }
  function stop(){clearInterval(timer);timer=null;nav.classList.remove('play')}
  function start(){stop(); if(!reduce&&seen&&!hover&&!document.hidden) {timer=setInterval(function(){go(i+1)},DELAY);nav.style.setProperty('--f2d',DELAY+'ms');nav.classList.remove('play');void nav.offsetWidth;nav.classList.add('play')}}
  function restart(){start()}
  nav.hidden=false; go(0);
  nav.querySelector('.f2-prev').addEventListener('click',function(){go(i-1);restart()});
  nav.querySelector('.f2-next').addEventListener('click',function(){go(i+1);restart()});
  var col=fig.parentNode;col.addEventListener('mouseenter',function(){hover=true;stop()});
  col.addEventListener('mouseleave',function(){hover=false;start()});
  col.addEventListener('focusin',function(){hover=true;stop()});
  col.addEventListener('focusout',function(){hover=false;start()});
  col.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){go(i-1)}else if(e.key==='ArrowRight'){go(i+1)}});
  var x0=null,y0=null;
  fig.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  fig.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){go(dx<0?i+1:i-1);restart()}},{passive:true});
  document.addEventListener('visibilitychange',start);
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){seen=e.isIntersecting; if(seen){var n=imgs[1]; if(n.loading==='lazy') n.loading='eager'} start()})},{threshold:.35}).observe(fig);
  } else { seen=true; start(); }
})();
