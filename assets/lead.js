/* Consultation form + parent quotes, shared by index.html and kontakti.html.
   Needs the #kontakti markup (form#lead, #q-text/#q-who/#q-dots) and window.ev from the page head. */
{
const form=document.getElementById('lead');
if(form){
const body=document.getElementById('f-body'),done=document.getElementById('f-done');
const setErr=(el,id,msg)=>{el.setAttribute('aria-invalid',msg?'true':'false');document.getElementById(id).textContent=msg};
const check=()=>{
  const n=form.elements.name,ph=form.elements.phone,ok=form.elements.ok;
  const digits=ph.value.replace(/\D/g,'');
  setErr(n,'e-name',n.value.trim().length<2?'Моля, въведете името си.':'');
  setErr(ph,'e-phone',digits.length<9?'Моля, въведете телефон, например 0888 123 456.':'');
  setErr(ok,'e-ok',ok.checked?'':'Нужно е съгласието ви, за да се свържем с вас.');
  return form.querySelector('[aria-invalid=true]');
};
['name','phone'].forEach(k=>form.elements[k].addEventListener('blur',()=>{if(form.dataset.tried)check()}));
/* clear an error as soon as the field becomes valid, so the layout settles before the next click */
{const v={name:()=>form.elements.name.value.trim().length>=2,phone:()=>form.elements.phone.value.replace(/\D/g,'').length>=9,ok:()=>form.elements.ok.checked},e={name:'e-name',phone:'e-phone',ok:'e-ok'};
for(const k in v)form.elements[k].addEventListener(k==='ok'?'change':'input',()=>{if(form.dataset.tried&&v[k]())setErr(form.elements[k],e[k],'')})}
const fShown=Date.now(),fail=document.getElementById('f-fail'),send=document.getElementById('f-send'),msg=document.getElementById('f-msg'),MSG=msg.innerHTML;
const MAIL='academia_ele@abv.bg',TELA='<a href="tel:+359897090575">0897 09 05 75</a>';
const LBL={name:'Име',phone:'Телефон',age:'Възраст на детето',place:'Локация',lang:'Език',prog:'Програма',time:'Удобно време за обаждане',note:'От чат асистента'};
const mailto=d=>'mailto:'+MAIL+'?subject='+encodeURIComponent('Заявка за консултация: '+d.name)+'&body='+encodeURIComponent('Здравейте,\n\nБих искал/а безплатна консултация.\n\n'+Object.keys(LBL).filter(k=>d[k]).map(k=>LBL[k]+': '+d[k]).join('\n')+'\n');
const showDone=html=>{document.getElementById('f-who').textContent=form.elements.name.value.trim().split(' ')[0];msg.innerHTML=html;body.hidden=true;done.hidden=false;done.focus()};
form.addEventListener('submit',async e=>{
  e.preventDefault();form.dataset.tried='1';fail.hidden=true;
  const bad=check();if(bad){bad.focus();return}
  const d={};for(const k of Object.keys(LBL))d[k]=(form.elements[k]&&form.elements[k].value||'').trim();
  d.ok=form.elements.ok.checked;try{d.src=sessionStorage.getItem('ele-src')||''}catch(_){}d.website=form.elements.website.value;d.t=Date.now()-fShown;
  send.setAttribute('aria-busy','true');send.disabled=true;
  let r=null,j={};
  try{r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});j=await r.json().catch(()=>({}))}catch(_){}
  send.removeAttribute('aria-busy');send.disabled=false;
  if(r&&r.ok&&j.ok){showDone(MSG);if(window.gtag)gtag('event','generate_lead',{form:'consultation',lang:d.lang,place:d.place});return}
  if(!r||j.fallback||r.status===404||r.status>=500){
    /* sending isn't switched on (or failed): hand the request to the visitor's email app so it isn't lost */
    const href=mailto(d);ev('lead_mailto_fallback',{lang:d.lang,place:d.place});
    showDone('Остава една стъпка: натиснете „Изпрати“ в имейла, който отворихме с данните ви. Ако не се е отворил, <a href="'+href.replace(/"/g,'&quot;')+'">изпратете заявката по имейл</a> или звънете на '+TELA+'.');
    location.href=href;return}
  fail.innerHTML='Нещо не се получи. Проверете данните и опитайте отново или звънете на '+TELA+'.';fail.hidden=false;
});
document.getElementById('f-again').addEventListener('click',()=>{form.reset();form.elements.note.value='';delete form.dataset.tried;fail.hidden=true;done.hidden=true;body.hidden=false;form.elements.name.focus()});
document.querySelectorAll('[data-prog]').forEach(a=>a.addEventListener('click',()=>{form.elements.prog.value=a.dataset.prog}));
/* answers carried over from the chat or a test on the home page */
try{const p=JSON.parse(sessionStorage.getItem('ele-prefill')||'null');if(p){sessionStorage.removeItem('ele-prefill');
 for(const k in p){const el=form.elements[k];if(!el)continue;if(el.tagName==='SELECT'){const o=[...el.options].find(o=>o.value===p[k]||o.text===p[k]);if(o)el.value=o.value}else el.value=p[k]}
 setTimeout(()=>form.elements.name.focus({preventScroll:true}),400)}}catch(e){}
/* location switch keeps the form in step */
addEventListener('ele:loc',e=>{form.elements.place.value=e.detail==='ep'?'Елин Пелин':'София, ул. „Слатинска“'});
}
const sl=id=>document.getElementById(id);
if(sl('q-dots')){
/* parent quotes beside the form */
const Q=[['Преподавателите са истински професионалисти, всеотдайни и мотивиращи.','Десислава Танева, родител'],['Обучението е организирано по интересен и достъпен начин. Дъщеря ми посещава занятията с желание.','Виолета Стойнова, родител'],['Темите в лятната практика са интересни и разнообразни.','Станислава Николова, родител']];
let qi=0;const qt=sl('q-text'),qw=sl('q-who'),qd=sl('q-dots');
qd.innerHTML=Q.map((_,i)=>`<button type="button" aria-label="Отзив ${i+1}"></button>`).join('');
const showQ=i=>{qi=i;qt.style.opacity=0;setTimeout(()=>{qt.textContent='„'+Q[i][0]+'“';qw.textContent=Q[i][1];qt.style.opacity=1},reduceQ?0:250);[...qd.children].forEach((b,k)=>b.setAttribute('aria-current',k===i))};
const reduceQ=matchMedia('(prefers-reduced-motion: reduce)').matches;
[...qd.children].forEach((b,i)=>b.addEventListener('click',()=>{showQ(i);clearInterval(qT)}));
showQ(0);const qT=reduceQ?0:setInterval(()=>showQ((qi+1)%Q.length),7000);
}
}
