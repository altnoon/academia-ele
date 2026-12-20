/* Shared header, footer and page behaviour for every Academia ELE page.
   Each page includes <header id="site-header" data-page="home"></header> and <footer id="site-footer">.
   The footer in the HTML holds plain links for crawlers that don't run JavaScript; this script replaces it.
   Every NAV item is a real page; the home page also carries a short summary of each. */
{
const NAV=[
  {id:'home',label:'Начало',href:'index.html',sec:'main'},
  {id:'programs',label:'Програми',href:'programi',sec:'programi'},
  {id:'cambridge',label:'Cambridge',href:'cambridge',sec:'cambridge'},
  {id:'places',label:'Локации',href:'lokacii',sec:'lokacii'}
];
const C={
  admin:'0897 09 05 75',director:'0879 59 69 69',email:'academia_ele@abv.bg',
  sofia:'ул. „Слатинска“, бл. 44, София',elin:'ул. „Никола Вапцаров“ 1, Елин Пелин',
  maps:{sofia:'https://maps.app.goo.gl/4fV1zZ7hNY5GW98f9',ep:'https://maps.app.goo.gl/NDPXzd4TEVAMCUGk8'},
  fb:'https://www.facebook.com/Academia.Ele.Bulgaria',ig:'https://www.instagram.com/academia_ele_bulgaria'
};
const tel=n=>'tel:+359'+n.replace(/\s/g,'').slice(1);
const IC={
  phone:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3h3l2 5-2.5 1.5a11 11 0 005 5L14 12l5 2v3a2 2 0 01-2 2A15 15 0 013 5a2 2 0 012-2z"/></svg>',
  fb:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.6 1.6-1.6H16.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-3.9 1.4-3.9 4v2.3H7.7v3h2.6V21z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor"/></svg>',
  up:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
};
const brand=`<a class="brand" href="index.html"><img src="assets/globe-s.webp" alt="" width="44" height="33"><span><b>academia <span>ele</span></b><small>Английски и испански за деца</small></span><span class="sr">, начало</span></a>`;
const LOCSW=`<div class="locsw" role="group" aria-label="Изберете локация"><button type="button" data-loc="sofia">София</button><button type="button" data-loc="ep">Елин Пелин</button></div>`;
/* the consultation form lives in #kontakti on the home and Локации pages; elsewhere go to Локации */
const BOOK=document.getElementById('kontakti')?'#kontakti':'lokacii#kontakti';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header + mobile menu */
const h=document.getElementById('site-header');
if(h){
  const page=h.dataset.page||'';
  h.className='site-header';
  h.innerHTML=`<div class="ubar"><div class="ubar-in">${LOCSW}<span class="u-addr"></span><a class="u-map" target="_blank" rel="noopener">Карта</a><a class="u-tel" href="${tel(C.admin)}">${IC.phone}<span>${C.admin}</span></a></div></div><div class="hdr">${brand}
  <nav class="nav" aria-label="Основна навигация">${NAV.map(n=>`<a href="${n.href}" data-sec="${n.sec}"${n.id===page?' aria-current="page"':''}>${n.label}</a>`).join('')}</nav>
  <a class="btn btn-gold" href="${BOOK}">Запази консултация</a>
  <button class="burger" type="button" aria-label="Отвори менюто" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button></div>
  <div class="mnav" id="mnav" hidden>
    <nav aria-label="Мобилна навигация">${NAV.map((n,i)=>`<a href="${n.href}" style="--i:${i}">${n.label}</a>`).join('')}</nav>
    <div class="mnav-foot">
      <a class="btn btn-gold arrow" href="${BOOK}">Запази безплатна консултация </a>
      ${LOCSW}
      <a class="mtel" href="${tel(C.admin)}">${IC.phone}<span>${C.admin}</span></a>
      <p class="m-addr"></p>
      <div class="soc"><a href="${C.fb}" aria-label="Facebook">${IC.fb}</a><a href="${C.ig}" aria-label="Instagram">${IC.ig}</a></div>
    </div>
  </div>`;
  const b=h.querySelector('.burger'),m=h.querySelector('#mnav');
  const setOpen=o=>{h.classList.toggle('open',o);m.hidden=!o;b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Затвори менюто':'Отвори менюто');document.documentElement.classList.toggle('lock',o);if(o)m.querySelector('a').focus()};
  b.addEventListener('click',()=>setOpen(!h.classList.contains('open')));
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){setOpen(false);b.focus()}});
  addEventListener('resize',()=>{if(innerWidth>1060&&h.classList.contains('open'))setOpen(false)});

  /* Sofia / Elin Pelin switch: swaps address and map, remembers the choice */
  const setLoc=(l,silent)=>{
    h.querySelectorAll('[data-loc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.loc===l));
    const addr=l==='ep'?C.elin:C.sofia;
    h.querySelector('.u-addr').textContent=addr;h.querySelector('.m-addr').textContent=addr;
    h.querySelector('.u-map').href=C.maps[l];
    try{localStorage.setItem('ele-loc',l)}catch(e){}
    if(!silent)dispatchEvent(new CustomEvent('ele:loc',{detail:l}));
  };
  let saved='sofia';try{saved=localStorage.getItem('ele-loc')||'sofia'}catch(e){}
  setLoc(saved==='ep'?'ep':'sofia',true);
  h.querySelectorAll('[data-loc]').forEach(b=>b.addEventListener('click',()=>setLoc(b.dataset.loc)));
  if(saved==='ep')setTimeout(()=>dispatchEvent(new CustomEvent('ele:loc',{detail:'ep'})),0);

  /* solid on scroll, hide while scrolling down, show on the way up */
  let last=scrollY;
  const onScroll=()=>{
    const y=scrollY;
    h.classList.toggle('solid',y>40||h.dataset.solid==='1');
    if(!h.classList.contains('open'))h.classList.toggle('away',y>last&&y>500);
    last=y;
    document.documentElement.classList.toggle('scrolled',y>700);
  };
  onScroll();addEventListener('scroll',onScroll,{passive:true});

  /* every menu item is its own page: the current page is marked from data-page, no scroll highlighting */
}

/* footer: one closing section on every page (brand, contacts, both academies, parent quotes, links) */
const f=document.getElementById('site-footer');
if(f){
  f.className='site-footer ft2-on';
  const st=a=>a.split(', ').slice(0,-1).join(', ');
  const Q=[['Преподавателите са истински професионалисти, всеотдайни и мотивиращи.','Десислава Танева'],['Обучението е организирано по интересен и достъпен начин. Дъщеря ми посещава занятията с желание.','Виолета Стойнова'],['Темите в лятната практика са интересни и разнообразни.','Станислава Николова']];
  const place=(name,addr,map,href)=>`<div class="ft2-col"><h4>${name}</h4><p class="ft2-addr">${st(addr)}</p><p class="ft2-more"><a href="${map}" target="_blank" rel="noopener">Карта</a><a href="${href}">За академията</a></p></div>`;
  f.innerHTML=`<div class="wrap ft2">
  <div class="ft2-top">
    <div class="ft2-brand">${brand}<p>Английски и испански за деца от 4 години и сертификати на Cambridge. В София и Елин Пелин.</p></div>
    <div class="ft2-soc"><span>Последвайте ни</span><a href="${C.fb}" target="_blank" rel="noopener" aria-label="Facebook">${IC.fb}</a><a href="${C.ig}" target="_blank" rel="noopener" aria-label="Instagram">${IC.ig}</a></div>
  </div>
  <div class="ft2-grid">
    <div class="ft2-col"><h4>Обадете се</h4><ul class="ft2-tel">
      <li><a href="${tel(C.admin)}">${C.admin}</a><small>администрация</small></li>
      <li><a href="${tel(C.director)}">${C.director}</a><small>директор</small></li>
      <li><a class="ft2-mail" href="mailto:${C.email}">${C.email}</a></li></ul></div>
    ${place('София',C.sofia,C.maps.sofia,'sofia')}
    ${place('Елин Пелин',C.elin,C.maps.ep,'elin-pelin')}
    <div class="ft2-col ft2-q"><h4>Родителите казват</h4>
      <p class="ft2-rate"><b>5,0</b><span><i aria-hidden="true">★★★★★</i>140 отзива в Google</span></p>
      <figure><blockquote id="fq-text"></blockquote><figcaption><span id="fq-who"></span><span class="qdots" id="fq-dots"></span></figcaption></figure></div>
  </div>
  <ul class="ft2-nav">${[...NAV,{href:'ispanski',label:'Испански за деца'},{href:'sofia',label:'Академията в София'},{href:'elin-pelin',label:'Академията в Елин Пелин'}].map(n=>`<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
  <div class="ft2-base"><span>© ${new Date().getFullYear()} Academia ELE. Всички права запазени.</span><span class="ft-by">Built with 🫀 by <a href="https://alternoon.com" target="_blank" rel="noopener">alternoon</a></span></div></div>`;
  const qt=f.querySelector('#fq-text'),qw=f.querySelector('#fq-who'),qd=f.querySelector('#fq-dots');let qi=0,qT=0;
  qd.innerHTML=Q.map((_,i)=>`<button type="button" aria-label="Отзив ${i+1}"></button>`).join('');
  const showQ=i=>{qi=i;qt.style.opacity=0;setTimeout(()=>{qt.textContent='„'+Q[i][0]+'“';qw.textContent=Q[i][1]+', родител';qt.style.opacity=1},reduce?0:250);[...qd.children].forEach((b,k)=>b.setAttribute('aria-current',k===i))};
  [...qd.children].forEach((b,i)=>b.addEventListener('click',()=>{showQ(i);clearInterval(qT)}));
  showQ(0);if(!reduce)qT=setInterval(()=>showQ((qi+1)%Q.length),7000);
}

/* quick contact bar on phones + back to top */
const bar=document.createElement('div');
bar.className='qbar';
bar.innerHTML=`<a href="${tel(C.admin)}" class="qcall">${IC.phone}<span>Обади се</span></a><a href="${BOOK}" class="qbook">Безплатна консултация</a>`;
document.body.appendChild(bar);
const top=document.createElement('a');
top.className='totop';top.href='#';top.setAttribute('aria-label','Към началото');top.innerHTML=IC.up;
top.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
document.body.appendChild(top);
const contact=document.getElementById('kontakti');
if(contact){const chk=()=>{const r=contact.getBoundingClientRect();document.documentElement.classList.toggle('at-contact',r.top<innerHeight*.85&&r.bottom>0)};chk();addEventListener('scroll',chk,{passive:true})}

/* gentle reveal as sections enter; everything shows anyway after a moment */
const rv=[...document.querySelectorAll('.rv')];
if(!reduce&&'IntersectionObserver' in window&&rv.length){
  document.documentElement.classList.add('rv-on');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  rv.forEach(el=>io.observe(el));
  setTimeout(()=>rv.forEach(el=>el.classList.add('in')),4000);
}
}
