/* Cambridge page tools: exam finder, exam format tabs, 2027 calendar (Sofia), parent checklist */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var track=function(n,p){try{window.ev&&window.ev(n,Object.assign({page:'cambridge'},p||{}))}catch(e){}};

/* ---------- exams: official Cambridge English formats (checked Dec 2026) ---------- */
var EX=[
 {n:'Pre A1 Starters',c:'Pre A1',age:'4–7 г.',min:4,yle:1,total:'около 45 мин.',
  score:'До 5 щита за всяко умение. Няма „скъсал“: всяко дете получава сертификат.',
  can:['Назовава цветове, числа и предмети около себе си','Разбира кратки указания, например „Оцвети топката в червено“','Отговаря с една-две думи на прости въпроси'],
  rows:[['Слушане','около 20 мин.','4 части · думи, имена и числа в кратки разговори'],['Четене и писане','около 20 мин.','5 части · отделни думи и кратки изречения'],['Говорене','3–5 мин.','4 части · разговор с изпитващ по картина']]},
 {n:'A1 Movers',c:'A1',age:'7–9 г.',min:7,yle:1,total:'около 1 час',
  score:'До 5 щита за всяко умение. Няма „скъсал“: всяко дете получава сертификат.',
  can:['Описва картина с кратки изречения','Разбира кратка история, разказана бавно','Пише прости думи и кратки отговори'],
  rows:[['Слушане','около 25 мин.','5 части · кратки разговори и описания'],['Четене и писане','30 мин.','6 части · кратки текстове и изречения'],['Говорене','5–7 мин.','4 части · разговор с изпитващ, разказ по картини']]},
 {n:'A2 Flyers',c:'A2',age:'9–11 г.',min:9,yle:1,total:'около 1 ч. 15 мин.',
  score:'До 5 щита за всяко умение. Няма „скъсал“: всяко дете получава сертификат.',
  can:['Разказва какво е правил вчера','Чете кратък текст и намира подробности','Пише кратка история по картинки'],
  rows:[['Слушане','около 25 мин.','5 части · разговори и указания'],['Четене и писане','40 мин.','7 части · текстове, история, кратко писане'],['Говорене','7–9 мин.','4 части · разговор с изпитващ, разказ по картини']]},
 {n:'A2 Key for Schools',a:'A2 Key',c:'A2',age:'10–12 г.',min:10,total:'около 1 ч. 40 мин.',
  score:'Скала на Cambridge English 120–139. При 100–119 детето получава сертификат за A1, при 140 и повече за B1.',
  can:['Общува в ежедневни ситуации: в магазин, в училище, на път','Разбира прости съобщения и обяви','Пише кратко съобщение или имейл до приятел'],
  rows:[['Четене и писане','1 час','7 части · 50% от оценката'],['Слушане','около 30 мин.','5 части · 25%'],['Говорене','8–10 мин.','2 части, по двойки · 25%']]},
 {n:'B1 Preliminary for Schools',a:'B1 Preliminary',c:'B1',age:'11–14 г.',min:11,total:'около 2 ч. 20 мин.',
  score:'Скала на Cambridge English 140–159. При 120–139 детето получава сертификат за A2, при 160 и повече за B2.',
  can:['Изразява мнение и обяснява защо','Чете статии и адаптирани книги','Пише имейл, статия или кратка история'],
  rows:[['Четене','45 мин.','6 части · 25%'],['Писане','45 мин.','2 части: имейл и статия или история · 25%'],['Слушане','около 30 мин.','4 части · 25%'],['Говорене','10–12 мин.','4 части, по двойки · 25%']]},
 {n:'B2 First for Schools',a:'B2 First',c:'B2',age:'13–16 г.',min:13,total:'около 3 ч. 30 мин.',
  score:'Скала на Cambridge English 160–179. При 140–159 детето получава сертификат за B1, при 180 и повече за C1.',
  can:['Спори и аргументира в разговор','Разбира филми и предавания по познати теми','Пише есе, статия или ревю'],
  rows:[['Четене и използване на езика','1 ч. 15 мин.','7 части · 40%'],['Писане','1 ч. 20 мин.','2 части: есе и текст по избор · 20%'],['Слушане','около 40 мин.','4 части · 20%'],['Говорене','14 мин.','4 части, по двойки · 20%']]},
 {n:'C1 Advanced',c:'C1',age:'15+ г.',min:15,total:'около 4 часа',
  score:'Скала на Cambridge English 180–199. При 160–179 се издава сертификат за B2, при 200 и повече за C2.',
  can:['Следи лекции и сложни текстове','Говори гладко и спонтанно','Пише ясни, добре подредени текстове'],
  rows:[['Четене и използване на езика','1 ч. 30 мин.','8 части'],['Писане','1 ч. 30 мин.','2 части по 220–260 думи'],['Слушане','около 40 мин.','4 части'],['Говорене','15 мин.','4 части, по двойки']]},
 {n:'C2 Proficiency',c:'C2',age:'17+ г.',min:17,total:'около 4 часа',
  score:'Скала на Cambridge English 200–230. При 180–199 се издава сертификат за C1.',
  can:['Разбира почти всичко, което чува и чете','Изразява тънки разлики в значението','Пише сложни текстове в подходящ стил'],
  rows:[['Четене и използване на езика','1 ч. 30 мин.','7 части'],['Писане','1 ч. 30 мин.','2 части: есе и текст по избор'],['Слушане','около 40 мин.','4 части'],['Говорене','16 мин.','3 части, по двойки']]}
];
var KEY=['','','','ket','pet','fce','cae','cpe'];

/* ---------- 2026/27 sessions open to Sofia candidates: British Council Bulgaria calendar, checked 19 Dec 2026 ---------- */
/* [exam date, registration deadline] */
var KF_P=[['2026-11-21','2026-10-14'],['2027-03-27','2027-02-16'],['2027-05-08','2027-03-30'],['2027-06-05','2027-04-22'],['2027-07-10','2027-06-01'],['2027-10-09','2027-09-01'],['2027-11-06','2027-09-27']];
var KF_D=[['2026-12-04','2026-11-25'],['2027-06-25','2027-06-16'],['2027-09-25','2027-09-16']];
var CAL={
 ket:{n:'A2 Key for Schools',paper:KF_P,digital:KF_D},
 pet:{n:'B1 Preliminary for Schools',paper:KF_P,digital:KF_D},
 fce:{n:'B2 First for Schools',
  paper:[['2026-11-14','2026-10-08'],['2027-01-30','2026-12-14'],['2027-03-06','2027-01-28'],['2027-05-16','2027-04-08'],['2027-05-29','2027-04-22'],['2027-06-26','2027-05-19'],['2027-09-25','2027-08-19'],['2027-11-13','2027-10-08']],
  digital:[['2026-12-11','2026-12-01'],['2027-01-23','2027-01-14'],['2027-04-03','2027-03-25'],['2027-07-01','2027-06-21'],['2027-12-10','2027-12-01']]},
 cae:{n:'C1 Advanced',
  paper:[['2026-11-14','2026-10-08'],['2026-12-05','2026-10-29'],['2027-01-23','2026-12-14'],['2027-02-17','2027-01-13'],['2027-03-13','2027-02-04'],['2027-04-17','2027-03-10'],['2027-05-15','2027-04-07'],['2027-06-19','2027-05-12'],['2027-07-03','2027-05-27'],['2027-07-30','2027-06-24'],['2027-08-27','2027-07-22'],['2027-09-11','2027-08-05'],['2027-10-23','2027-09-16'],['2027-11-13','2027-10-06'],['2027-12-04','2027-10-27']],
  digital:[['2026-10-24','2026-10-14'],['2026-11-21','2026-11-11'],['2026-12-12','2026-12-02'],['2027-01-16','2027-01-07'],['2027-02-13','2027-02-04'],['2027-03-06','2027-02-25'],['2027-03-27','2027-03-18'],['2027-04-24','2027-04-15'],['2027-05-08','2027-04-29'],['2027-05-29','2027-05-20'],['2027-06-12','2027-06-03'],['2027-06-27','2027-06-17'],['2027-07-10','2027-07-01'],['2027-07-24','2027-07-15'],['2027-08-14','2027-08-05'],['2027-09-25','2027-09-16'],['2027-10-16','2027-10-07'],['2027-11-20','2027-11-11'],['2027-12-11','2027-12-02']]},
 cpe:{n:'C2 Proficiency',
  paper:[['2026-12-12','2026-11-05'],['2027-03-06','2027-01-28'],['2027-05-15','2027-04-08'],['2027-06-11','2027-05-05'],['2027-12-11','2027-11-04']],
  digital:[['2026-11-07','2026-10-28'],['2027-02-27','2027-02-18'],['2027-07-03','2027-06-24'],['2027-11-06','2027-10-28']]}
};

/* ---------- date helpers (local calendar days) ---------- */
var D=function(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2])};
var today=function(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
var days=function(s){return Math.round((D(s)-today())/864e5)};
var MON=['януари','февруари','март','април','май','юни','юли','август','септември','октомври','ноември','декември'];
var WD=['неделя','понеделник','вторник','сряда','четвъртък','петък','събота'];
var fd=function(s,y){var d=D(s);return d.getDate()+' '+MON[d.getMonth()]+(y===false?'':' '+d.getFullYear()+' г.')};
var inDays=function(n){return n===0?'днес':n===1?'утре':'след '+n+' дни'};
var upcoming=function(list){return list.filter(function(r){return days(r[0])>=0})};
/* a realistic target for a child starting prep now: first session from mid-May to end of July whose registration is still open */
var target=function(k){
 var t=today(),y=t.getFullYear()+(t.getMonth()>6?1:0),from=new Date(y,4,15),to=new Date(y,6,31);
 return CAL[k].paper.filter(function(r){var d=D(r[0]);return d>=from&&d<=to&&days(r[1])>=0})[0]||null;
};

/* ---------- 01 finder ---------- */
function finder(){
 var form=$('cx-form');if(!form)return;
 var age=$('cx-age'),lad=$('cx-ladder').children,sent=false;
 function pick(){
  var A=+age.value,L=+(form.querySelector('input[name=lvl]:checked')||{value:2}).value,i,why,start=L===0;
  if(L===0)i=A<=9?0:3;
  else if(L===1)i=A<=8?0:A<=10?1:3;
  else if(L===2)i=A<=10?1:3;
  else if(L===3)i=A<=10?2:3;
  else i=L; /* 4 B1, 5 B2, 6 C1 */
  return {A:A,L:L,i:i,start:start};
 }
 function nm(i,A){return A>=18&&EX[i].a?EX[i].a:EX[i].n}
 function render(){
  var r=pick(),e=EX[r.i],k=KEY[r.i],when,note='';
  $('cx-name').textContent=nm(r.i,r.A);$('cx-cefr').textContent=e.c;
  for(var j=0;j<lad.length;j++){lad[j].className=j<r.i?'done':j===r.i?'on':''}
  $('cx-why').textContent=r.start
   ?'Детето започва от нулата. Първо изграждаме основа в малка група, а това е първият изпит, към който ще се целим.'
   :'Това е изпитът, който най-добре отговаря на описаното ниво. С подготовка по формата детето ще влезе в него спокойно и ще вземе международен сертификат.';
  if(r.start)when='Първо основа. Към изпит насочваме детето, когато е готово, и избираме сесията заедно.';
  else if(e.yle)when='Датата се уговаря с изпитния център. Удобен момент е краят на учебната година, след годишната програма (15 септември – юни).';
  else if(r.A>=18&&e.a)when='Датите за версията за възрастни уточняваме на консултацията.';
  else{var t=target(k);when=t?'Реална цел при подготовка от сега: сесията на '+fd(t[0])+' на хартия, записване до '+fd(t[1],false)+'.':'Вижте най-близките сесии в календара по-долу.'}
  $('cx-when').textContent=when;
  $('cx-next').textContent=r.i<7?nm(r.i+1,r.A)+' ('+EX[r.i+1].c+')':'C2 е най-високото ниво на Cambridge English.';
  if(r.A<e.min)note='Детето е по-малко от обичайната възраст за този изпит ('+e.age+'). Възможно е, но темите са за по-големи ученици, затова ще преценим заедно на консултацията.';
  else if(r.i<=2&&r.A>=12)note='Starters, Movers и Flyers са създадени за деца до около 12 години.';
  var n=$('cx-note');n.textContent=note;n.hidden=!note;
  var dl=$('cx-dates');dl.hidden=!k||(r.A>=18&&!!e.a);dl.dataset.e=k;
  if(sent)track('cambridge_finder',{exam:e.n,age:r.A});
  sent=true;
 }
 form.addEventListener('change',render);
 $('cx-dates').addEventListener('click',function(){if(this.dataset.e)cal.set(this.dataset.e)});
 render();
}

/* ---------- 02 format tabs ---------- */
function tabs(){
 var tl=document.querySelectorAll('.cx-tabs [role=tab]');if(!tl.length)return;
 function show(x,focus){
  var e=EX[x];
  tl.forEach(function(b,j){var on=j===x;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
  $('cx-fp').setAttribute('aria-labelledby','t-'+x);
  $('cx-fp-name').textContent=e.n;
  $('cx-fp-meta').innerHTML='<span>'+e.c+'</span><span>Обичайна възраст '+e.age+'</span><span>Общо '+e.total+'</span><span>'+(e.yle?'На хартия':'На хартия или на компютър')+'</span>';
  $('cx-fp-score').textContent=e.score;
  $('cx-fp-can').innerHTML=e.can.map(function(c){return '<li>'+c+'</li>'}).join('');
  $('cx-fp-rows').innerHTML=e.rows.map(function(r){return '<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('');
 }
 tl.forEach(function(b,j){
  b.addEventListener('click',function(){show(j)});
  b.addEventListener('keydown',function(ev){var k=ev.key,n=k==='ArrowRight'?j+1:k==='ArrowLeft'?j-1:k==='Home'?0:k==='End'?tl.length-1:null;if(n===null)return;ev.preventDefault();show((n+tl.length)%tl.length,true)});
 });
 show(1);
}

/* ---------- 03 calendar ---------- */
var cal={set:function(){}};
function calendar(){
 var box=$('cx-next-box');if(!box)return;
 var st={e:'pet',f:'paper'},chips=document.querySelectorAll('.cx-chips [data-e]'),seg=document.querySelectorAll('.cx-seg [data-f]');
 function mark(){
  chips.forEach(function(b){b.setAttribute('aria-checked',b.dataset.e===st.e)});
  seg.forEach(function(b){b.setAttribute('aria-checked',b.dataset.f===st.f)});
 }
 function render(){
  mark();
  var c=CAL[st.e],L=upcoming(c[st.f]),fmt=st.f==='paper'?'на хартия':'на компютър';
  if(!L.length){box.innerHTML='<p class="cx-nx-k">'+c.n+' · '+fmt+'</p><p class="cx-nx-e">Още няма обявени сесии.</p><p class="cx-nx-s">Обадете се и ще проверим следващите дати.</p>';$('cx-list').innerHTML='';return}
  var open=L.filter(function(r){return days(r[1])>=0}),n=open[0]||L[0],dn=days(n[0]),dr=days(n[1]);
  box.innerHTML='<p class="cx-nx-k">Следваща сесия · '+c.n+' · '+fmt+'</p>'+
   '<p class="cx-nx-n"><b>'+dn+'</b><span>'+(dn===1?'ден':'дни')+' до изпита</span></p>'+
   '<p class="cx-nx-e">'+WD[D(n[0]).getDay()]+', '+fd(n[0])+'</p>'+
   (dr>=0?'<p class="cx-nx-s">Записване до '+fd(n[1])+' · <b>'+inDays(dr)+'</b></p>':'<p class="cx-nx-s">Записването за тази сесия е приключило.</p>')+
   '<button type="button" class="btn btn-gold" data-ics="'+n[0]+'|'+n[1]+'">Добави в календара</button>';
  $('cx-list').innerHTML=L.map(function(r){var dr=days(r[1]),cl=r===n?' class="on"':dr<0?' class="closed"':'';
   return '<li'+cl+'><span class="cx-l-d">'+fd(r[0],false)+'<i>'+D(r[0]).getFullYear()+'</i></span><span class="cx-l-r">'+(dr<0?'Записването е приключило':'Записване до '+fd(r[1],false))+'</span><button type="button" class="cx-ics" data-ics="'+r[0]+'|'+r[1]+'">+ календар<span class="sr"> за '+fd(r[0])+'</span></button></li>'}).join('');
 }
 function ics(ex,reg){
  var c=CAL[st.e],fmt=st.f==='paper'?'на хартия':'на компютър',stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  var nx=function(s){var d=D(s);d.setDate(d.getDate()+1);return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')};
  var ev=function(id,s,title,desc,alarm){return ['BEGIN:VEVENT','UID:'+st.e+'-'+st.f+'-'+id+'-'+s+'@academiaele.eu','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+s.replace(/-/g,''),'DTEND;VALUE=DATE:'+nx(s),'SUMMARY:'+title,'DESCRIPTION:'+desc].concat(alarm?['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+title,'TRIGGER:-P'+alarm+'D','END:VALARM']:[]).concat(['END:VEVENT'])};
  var lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Academia ELE//Cambridge//BG','CALSCALE:GREGORIAN'];
  var desc='Проверете часа и мястото в потвърждението от изпитния център. Говоренето може да е в друг ден. Академия ЕЛЕ: 0897 09 05 75';
  if(days(reg)>=0)lines=lines.concat(ev('reg',reg,'Краен срок за записване: '+c.n,desc,7));
  lines=lines.concat(ev('exam',ex,'Изпит '+c.n+' ('+fmt+')',desc,3),['END:VCALENDAR']);
  var blob=new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='cambridge-'+st.e+'-'+ex+'.ics';document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);
  track('cambridge_calendar_add',{exam:c.n,date:ex,format:st.f});
 }
 chips.forEach(function(b){b.addEventListener('click',function(){st.e=b.dataset.e;render()})});
 seg.forEach(function(b){b.addEventListener('click',function(){st.f=b.dataset.f;render()})});
 [].forEach.call(document.querySelectorAll('.cx-chips,.cx-seg'),function(g){g.addEventListener('keydown',function(ev){
  var k=ev.key;if(k!=='ArrowRight'&&k!=='ArrowLeft'&&k!=='ArrowDown'&&k!=='ArrowUp')return;ev.preventDefault();
  var bs=[].slice.call(g.querySelectorAll('button')),i=bs.indexOf(document.activeElement),n=bs[(i+(k==='ArrowRight'||k==='ArrowDown'?1:-1)+bs.length)%bs.length];n.focus();n.click();
 })});
 $('kalendar').addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-ics]');if(!b)return;var p=b.dataset.ics.split('|');ics(p[0],p[1])});
 cal.set=function(k){st.e=k;st.f='paper';render()};
 render();
}

/* ---------- 04 checklist ---------- */
function checklist(){
 var root=$('cx-chk');if(!root)return;
 var K='ele-cx-chk',boxes=root.querySelectorAll('input[type=checkbox]'),saved=[];
 try{saved=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
 boxes.forEach(function(b){b.checked=saved.indexOf(b.value)>-1});
 function upd(){
  var on=[].filter.call(boxes,function(b){return b.checked}).map(function(b){return b.value});
  $('cx-prog-i').style.width=(on.length/boxes.length*100)+'%';
  $('cx-prog-t').textContent=on.length+' от '+boxes.length;
  try{localStorage.setItem(K,JSON.stringify(on))}catch(e){}
 }
 root.addEventListener('change',upd);
 $('cx-reset').addEventListener('click',function(){boxes.forEach(function(b){b.checked=false});upd()});
 $('cx-print').addEventListener('click',function(){
  document.documentElement.classList.add('cx-print');track('cambridge_checklist_print');window.print();
 });
 window.addEventListener('afterprint',function(){document.documentElement.classList.remove('cx-print')});
 upd();
}

finder();tabs();calendar();checklist();
})();
/* mock exam button: carries the request into the consultation form on /lokacii */
(function(){var a=document.querySelector('[data-mock]');if(!a)return;a.addEventListener('click',function(){try{sessionStorage.setItem('ele-prefill',JSON.stringify({prog:'Безплатен пробен изпит Cambridge'}))}catch(e){}if(window.gtag)gtag('event','mock_exam_click')})})();
