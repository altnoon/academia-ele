/* Assistant, free tests and the test chooser, shared by every page.
   On a page with the consultation form (#lead) a booking fills it and scrolls there;
   elsewhere the answers are kept in sessionStorage 'ele-prefill' and lead.js fills the form on /lokacii. */
(function(){
if(!window.ev)window.ev=function(){};
const sl=id=>document.getElementById(id);
if(!sl('bot'))document.body.insertAdjacentHTML('beforeend','<button class="test-fab" id="test-fab" type="button" aria-haspopup="dialog" aria-controls="bot"><span class="tf-ic" aria-hidden="true">✓</span><span>Безплатен тест</span></button>\n<button class="bot-fab" id="bot-fab" type="button" aria-haspopup="dialog" aria-controls="bot" aria-label="Попитайте асистента"><span class="av" aria-hidden="true"></span><span>Попитайте асистента</span></button>\n<div class="bot" id="bot" role="dialog" aria-modal="false" aria-labelledby="bot-t" hidden>\n  <div class="bot-h"><span class="av" aria-hidden="true"></span><div><b id="bot-t">Асистентът на ELE</b><small>Отговаря веднага</small></div><button type="button" id="bot-x" aria-label="Затвори асистента"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>\n  <div class="bot-log" id="bot-log" aria-live="polite"></div>\n  <div class="chipsb" id="bot-chips"></div>\n  <form class="bot-f" id="bot-f" autocomplete="off"><label class="sr" for="bot-in">Попитайте ни нещо</label><input id="bot-in" placeholder="Попитайте ни нещо…" maxlength="500" enterkeyhint="send"><button type="submit" aria-label="Изпрати"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></form>\n</div>');
const real=sl('lead');
const form=real||document.createElement('form');
if(!real)form.innerHTML='<input name="note"><input name="prog"><input name="age"><input name="lang"><input name="place">';
const goLead=()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(real){sl('kontakti').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>real.elements.name.focus({preventScroll:true}),RM?0:800);return}
 const d={};['note','prog','age','lang','place'].forEach(k=>{if(form.elements[k].value)d[k]=form.elements[k].value});
 try{sessionStorage.setItem('ele-prefill',JSON.stringify(d))}catch(e){}location.href='lokacii#kontakti'};
/* assistant: guided answers from the academy's own information */
{
const fab=sl('bot-fab'),box=sl('bot'),log=sl('bot-log'),chips=sl('bot-chips'),inp=sl('bot-in');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TEL='<a href="tel:+359897090575">0897 09 05 75</a>';
const st={};let started=false,tipT;
const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const add=(html,who='b',cls='')=>{const d=document.createElement('div');d.className='msg '+who+(cls?' '+cls:'');d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
const say=(parts,next)=>{chips.innerHTML='';let i=0;const step=()=>{if(i>=parts.length){next&&next();return}const t=document.createElement('div');t.className='typing';t.innerHTML='<i></i><i></i><i></i>';log.appendChild(t);log.scrollTop=log.scrollHeight;setTimeout(()=>{t.remove();const p=parts[i++];typeof p==='string'?add(p):add(p.html,'b',p.cls);step()},RM?0:Math.min(900,350+String(parts[i].html||parts[i]).length*6))};step()};
const opts=(list)=>{chips.innerHTML='';list.forEach(([label,fn,pri])=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(pri)b.className='pri';b.addEventListener('click',()=>{add(esc(label),'u');fn()});chips.appendChild(b)});log.scrollTop=log.scrollHeight};
const MENU=[['Да намеря курс',()=>ask.age()],['Кога започва годината?',()=>ans('start')],['Изпити Cambridge',()=>ans('exam')],['Колко струва?',()=>ans('price')],['Адреси и телефон',()=>ans('where')],['Говори с човек',()=>ans('human')]];
const more=()=>opts([['Да намеря курс',()=>ask.age()],['Друг въпрос',()=>{say(['Разбира се. Изберете тема или напишете въпроса си.'],()=>opts(MENU))}],['Запази консултация',()=>book(),1]]);
const A={
 start:['Годишната програма започва на <b>15 септември</b> и продължава до края на юни. Лятната практика за мислещи деца е през юли.','И още нещо: приемаме нови ученици през цялата година, така че може да започнете и сега.'],
 exam:['Да, подготвяме за всички нива на Cambridge English: от Pre A1 Starters до C2 Proficiency.','Работим по формата на изпита от първия час и правим пробни тестове. Децата, положили успешно изпит при нас, получават сертификат за завършено ниво.'],
 price:['Първата лична консултация е <b>безплатна</b> и без ангажимент.','Таксата за обучение зависи от програмата и групата. Ще ви я кажем на консултацията или по телефона: '+TEL+'.'],
 where:['Имаме две локации:<br><b>София</b>, ул. „Слатинска“, бл. 44<br><b>Елин Пелин</b>, ул. „Никола Вапцаров“ 1','<a href="https://maps.app.goo.gl/4fV1zZ7hNY5GW98f9" target="_blank" rel="noopener">Карта София</a> · <a href="https://maps.app.goo.gl/LG52ah4YMriBTDnVA" target="_blank" rel="noopener">Карта Елин Пелин</a>','Администрация: '+TEL+'<br>Имейл: <a href="mailto:academia_ele@abv.bg">academia_ele@abv.bg</a>'],
 langs:['Преподаваме <b>английски</b> и <b>испански</b> на деца и ученици, от 4-годишна възраст нататък.','По английски подготвяме за всички изпити на Cambridge English, от Pre A1 Starters до C2 Proficiency.'],
 group:['Преди да изберем група, провеждаме лично събеседване. Освен нивото гледаме социалната зрялост и интересите на детето.'],
 human:['С удоволствие ще ви свържа с екипа. Обадете се на '+TEL+' или оставете телефон и ние ще ви потърсим в рамките на един работен ден.']
};
const ans=k=>say(A[k],k==='human'?()=>opts([['Оставям телефон',()=>book(),1],['Назад към темите',()=>opts(MENU)]]):more);
const EX=['Pre A1 Starters','Movers и Flyers','A2 Key и B1 Preliminary','B2 First и C1 Advanced','B2 First, C1 Advanced или C2 Proficiency'];
const AGE=['до 6 години','7–10 години','11–14 години','15+ / възрастен','15+ / възрастен'];
const ask={
 age:()=>say(['Чудесно. За кого търсите курс?'],()=>opts([['Дете до 6 г.',()=>{st.a=0;ask.goal()}],['Дете 7–10 г.',()=>{st.a=1;ask.goal()}],['Ученик 11–14 г.',()=>{st.a=2;ask.goal()}],['Младеж 15–18 г.',()=>{st.a=3;ask.goal()}],['За мен',()=>{st.a=4;ask.goal()}]])),
 goal:()=>say(['Каква е основната цел?'],()=>opts([['Увереност в общуването',()=>{st.g='talk';ask.loc()}],['Сертификат Cambridge',()=>{st.g='cert';ask.loc()}],['Лятна практика през юли',()=>{st.g='summer';ask.loc()}],['По-добри оценки',()=>{st.g='school';ask.loc()}]])),
 loc:()=>say(['И последно: коя локация ви е по‑удобна?'],()=>opts([['София',()=>{st.l='sofia';rec()}],['Елин Пелин',()=>{st.l='ep';rec()}]]))
};
const rec=()=>{
 const a=st.a,g=st.g;let tag,title,text;
 if(g==='summer'){tag='Лятна практика · юли';title='Занятия за мислещи деца';text='Проектно обучение изцяло на чужд език: екипна работа, изкуство, експерименти и игри.';st.p='Лятна практика (юли)'}
 else if(g==='cert'){tag='Международни сертификати';title='Подготовка за '+EX[a];text='Работа по формата на изпита от първия час, пробни тестове и спокойно влизане в изпитната зала.';st.p='Подготовка за международен изпит'}
 else if(a===0){tag='Ранно детско развитие';title='Чужд език чрез игра и истории';text='Авторска програма за най-малките, изцяло на чужд език, с часове, съобразени с възрастта.';st.p='Годишна езикова програма'}
 else if(a===4){tag='Курсове за възрастни';title='Език за работа, пътуване и сертификат';text='Малка група, с цел, която избирате заедно с преподавателя.';st.p='Годишна езикова програма'}
 else{tag='Годишна програма · 15 септември до края на юни';title='Годишна езикова програма';text='Групи според възрастта, нивото и интересите, с натоварване, съобразено с развитието на детето.';st.p='Годишна езикова програма'}
 const place=st.l==='ep'?'Елин Пелин':'София';
 if(form.elements.note)form.elements.note.value='Препоръка: '+title;
 say(['Благодаря! Ето какво бих препоръчал:',{html:`<small>${tag} · ${place}</small><strong>${title}</strong>${text}`,cls:'rcard'},'Най-добрата следваща стъпка е безплатна консултация. Да попълня формата с този избор?'],()=>opts([['Да, запази консултация',()=>book(true),1],['Започни отначало',()=>ask.age()],['Друг въпрос',()=>opts(MENU)]]));
};
const book=(fill)=>{fill=fill||!!st.p;ev('consult_click',{from:'chat',prefilled:fill?1:0});
 if(fill){form.elements.prog.value=st.p;if(st.a!=null)form.elements.age.value=AGE[st.a];if(typeof st.g==='number')form.elements.lang.value=LN[st.g];if(st.l)form.elements.place.value=st.l==='ep'?'Елин Пелин':'София, ул. „Слатинска“'}
 say([fill?'Готово, попълних данните във формата за консултация. Остава само вашето име и телефон.':'Отварям формата за консултация. Отнема по‑малко от минута.'],()=>{setTimeout(()=>{close(false);goLead()},RM?0:700)});
};
const KW=[[/тест|провер/i,()=>tests(),'тестове'],[/курс|програм|запиш|група|ниво|дете|детето|син|дъщер/i,()=>ask.age(),'курс'],[/кога|започва|старт|септ|юли|лят/i,()=>ans('start'),'начало'],[/cambridge|кеймбридж|изпит|сертиф|first|key|starters|movers|flyers|c1|c2|b2/i,()=>ans('exam'),'Cambridge'],[/цен|струва|такс|лв|евро|€|плащ/i,()=>ans('price'),'цена'],[/адрес|къде|локац|софия|елин|телефон|имейл|карта/i,()=>ans('where'),'адреси'],[/език|англ|испан|немск|френск/i,()=>ans('langs'),'езици'],[/подбир|избира|събесед/i,()=>ans('group'),'групи'],[/човек|обад|свърж|директор|админ/i,()=>ans('human'),'екип']];
/* "Попитайте ни нещо": every typed question goes to the academy's inquiry sheet, so the team sees what parents really ask */
const pageT0=Date.now();let asked=0;
const logQ=(q,topic)=>{ev('chat_question',{topic:topic||'none',len:q.length});if(++asked>8)return;let src='';try{src=sessionStorage.getItem('ele-src')||''}catch(_){}
 fetch('/api/question',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,topic:topic||'',src,t:Date.now()-pageT0}),keepalive:true}).catch(()=>{})};
const askUs=()=>{say(['Напишете въпроса си в полето отдолу. Ще го предам на екипа, а ако знам отговора, ще ви кажа веднага.'],()=>{opts(MENU.filter(m=>m[0]!=='Попитайте ни нещо'));inp.focus({preventScroll:true})})};
let told=0;const unknown=q=>{if(form.elements.note)form.elements.note.value=('Въпрос: '+q).slice(0,300);
 say(told++?['Благодаря, предадох и този въпрос на екипа.']:['Благодаря за въпроса! Предадох го на екипа на академията.','Ако искате да ви отговорим лично, оставете телефон и ще ви се обадим до един работен ден. Или звънете сега на '+TEL+'.'],()=>opts([['Оставям телефон',()=>book(),1],['Ще звънна',()=>{ev('phone_click',{where:'chat_question'});location.href='tel:+359897090575'}],['Към темите',()=>opts(MENU)]]))};
sl('bot-f').addEventListener('submit',e=>{e.preventDefault();const v=inp.value.trim().slice(0,500);if(!v)return;inp.value='';add(esc(v),'u');const hit=KW.find(([r])=>r.test(v));logQ(v,hit&&hit[2]);if(hit)hit[1]();else unknown(v)});

/* tests inside the assistant */
const T={
 kids:{name:'Малкият откривател',age:1,prog:'Годишна езикова програма',
  intro:['Здравей, малки откривателю! 🌟 Ще ти покажа пет картинки и думи на английски.','Родителите могат да четат въпросите на глас. Няма грешни опити, само игра. Готови ли сте?'],
  q:[['Кое е <b lang="en">apple</b>? 🍎🐶🚗',['🍎','🐶','🚗'],0],['Какъв цвят е <b lang="en">blue</b>?',['червен','син','жълт'],1],['Колко са <b lang="en">three</b> звезди?',['⭐⭐⭐','⭐','⭐⭐⭐⭐⭐'],0],['Как казваме „котка“ на английски?',['dog','cat','bird'],1],['Довърши: <b lang="en">I ___ a girl.</b>',['am','is','are'],0]],
  res:s=>s<=1?['Pre A1','Първи думи','Чудесно начало! Детето тепърва се запознава с езика и ще се забавлява с игри, песни и истории.']:s<=3?['Pre A1 Starters','Уверени първи стъпки','Детето вече познава думи и цветове. Готово е за подготовка към Cambridge Starters.']:['A1 Movers','Малък познавач','Браво! Детето разпознава думи и прости изречения. Подходящо е за ниво Movers.']},
 level:{name:'Тест за ниво по английски',age:2,prog:'Подготовка за международен изпит',
  intro:['Започваме теста за ниво. Осем въпроса, всеки малко по-труден от предишния.','Изберете отговора, който ви звучи правилно. Ако не сте сигурни, просто предположете.'],
  q:[['She ___ two brothers and a sister.',['have','has','is'],1],['We ___ to the seaside last summer.',['go','gone','went'],2],['There isn\'t ___ milk left in the fridge.',['some','any','many'],1],['If it rains tomorrow, we ___ at home.',['will stay','stayed','would stayed'],0],['I have been learning English ___ 2019.',['for','since','from'],1],['The report ___ by the time the meeting started.',['had been finished','has finished','was finishing'],0],['I\'d rather you ___ smoke in here.',['don\'t','didn\'t','won\'t'],1],['Hardly ___ the room when the phone rang.',['I had entered','had I entered','I entered'],1]],
  res:s=>[['A1','Начално ниво','Основите са на място. Следващата стъпка е увереност в ежедневното общуване.'],['A1','Начално ниво','Основите са на място. Следващата стъпка е увереност в ежедневното общуване.'],['A2','Flyers / Key','Общувате в ежедневни ситуации. Подходящо за първия сериозен сертификат.'],['A2','Key','Общувате в ежедневни ситуации. Подходящо за първия сериозен сертификат.'],['B1','Preliminary','Самостоятелност: четете, пишете и спорите на английски.'],['B1+','Preliminary / First','Стабилно B1, с първи крачки към B2.'],['B2','First','Отлично ниво. Сертификатът First отваря врати към университети.'],['C1','Advanced','Впечатляващо! Следва подготовка за Advanced.'],['C1+','Advanced / Proficiency','Изключителен резултат. Може да мислите за Proficiency.']][s]},
 tiny:{name:'Готово ли е детето за първи език?',age:0,prog:'Годишна езикова програма',self:1,
  intro:['Този тест е за родители на деца на 4–6 години. Пет кратки въпроса за детето ви.','Няма правилни и грешни отговори. Просто изберете най-близкото.'],
  q:[['Обича ли детето песни, стихчета и игри с думи?',['Много','Понякога','Не особено'],0],['Може ли да се съсредоточи върху една игра 15–20 минути?',['Да','Почти','Още не'],0],['Чувства ли се спокойно в група с други деца?',['Да','След малко време','Предпочита да е само с нас'],0],['Знае ли вече думи на чужд език, например от песни или анимации?',['Да, няколко','Една-две','Не'],0],['Колко години е детето?',['6','5','4'],0]],
  res:s=>s>=4?['Готово','Може да започне още тази есен','Детето е любопитно и спокойно в група. Подходяща е нашата програма с игри, песни и истории в малка група.']:s>=2?['Почти','Нежен старт','Чудесен момент за първа среща с езика. Започваме с кратки занимания и много игра, без натиск.']:['Първо игра','Стъпка по стъпка','Нека детето опознае езика чрез игра. На консултацията ще ви кажем кой е най-подходящият момент за старт.']},
 lang:{name:'Английски или испански?',prog:'Годишна езикова програма',pick:1,
  intro:['Да изберем езика! Пет кратки въпроса за детето и целите ви.','Изберете отговора, който ви звучи най-близко.'],
  q:[['Каква е основната цел?',['Сертификат Cambridge и бъдещо образование','Втори език и нови хоризонти'],[0,1]],['Учи ли детето вече английски?',['Още не','Да, търсим втори език'],[0,'x']],['Коя дестинация ви привлича?',['Лондон или Ню Йорк','Мадрид или Буенос Айрес'],[0,1]],['Кой поздрав звучи най-приятно?',['Hello','¡Hola!'],[0,1]],['Как учи детето най-добре?',['С книжки, филми и истории','С песни, танци и разговори'],[0,1]]],
  res:g=>[[LN[g],'Езикът на света','Отваря врати към образование навсякъде. Започваме от нивото на детето, с Cambridge сертификат като цел.'],[LN[g],'Топлина и ритъм','Испанският се учи бързо и с удоволствие и е чудесен втори език. Говорят го над 500 милиона души по света.']][g]},
 es:{name:'Първа проверка по испански',prog:'Годишна езикова програма',g:1,
  intro:['Бърза проверка по испански. Пет кратки въпроса, които може да направите заедно с детето.','Ако не знаете отговора, просто предположете. Готови ли сте?'],
  q:[['Как е „благодаря“ на испански?',['Gracias','Por favor','Hola'],0],['Довършете: <b lang="es">Yo ___ estudiante.</b>',['soy','eres','es'],0],['Кое значи „котка“?',['el perro','el gato','la casa'],1],['Довършете: <b lang="es">Nosotros ___ en Sofía.</b>',['vivimos','viven','vivo'],0],['Довършете: <b lang="es">Ayer ___ al cine.</b>',['voy','fui','iré'],1]],res:s=>EU(s)},
 ready:{name:'Готови ли сте за изпита?',age:2,prog:'Подготовка за международен изпит',self:1,
  intro:['Да проверим колко сте готови за изпита на Cambridge. Пет въпроса за четирите умения и за самия изпит.','Отговорете честно, тук няма оценки. 🙂'],
  q:[['Колко уверено четете текстове на нивото на изпита?',['Спокойно','Бавно, но разбирам','Трудно ми е'],0],['А слушането: разбирате ли записите от първия път?',['Почти винаги','Често ми трябва второ слушане','Губя се'],0],['Писането на есе или писмо в зададеното време?',['Справям се','Не ми стига времето','Не съм пробвал'],0],['Говорите ли свободно с непознат събеседник?',['Да','С малко притеснение','Много се притеснявам'],0],['Правили ли сте пробен изпит по формата?',['Да, повече от един','Един','Още не'],0]],
  res:(s,w)=>s>=4?['Готови','Почти на финала','Изглеждате готови за изпита. Един пробен тест при нас ще потвърди нивото и ще ви успокои.']:s>=2?['Почти','Още малко работа','Добра основа! Малко фокус върху <b>'+w+'</b> и пробен изпит ще направят голяма разлика.']:['Начало','Време е за план','Има какво да се подготви, особено <b>'+w+'</b>. Ще направим план стъпка по стъпка, без стрес.']}
};
const LN=['Английски','Испански'];
const EU=s=>s<=1?['A0','От нулата','Започвате начисто, а това е най-хубавото: правилните навици още от първия урок.']:s<=3?['A1','Първи думи','Познавате основите. Ще ви поставим в група, която продължава точно оттам.']:['A1+','Уверено начало','Добра основа! Вероятно сте готови за ниво A2.'];
const SK=['четенето','слушането','писането','говоренето','изпитната обстановка'];
const runTest=k=>{const t=T[k];ev('test_start',{test:k});let i=0,s=0;const weak=[],tally=[0,0,0,0];
 if(t.sub){say(t.intro,()=>opts(t.sub.map(([l,g,kk])=>[l,()=>{st.g=g;const u=T[kk];i=0;s=0;say(['Чудесно! Започваме.'],()=>runQ(kk))}])));return}
 say(t.intro,()=>opts([['Да започваме!',()=>runQ(k),1],['Друг тест',()=>tests()]]))};
const runQ=k=>{const t=T[k];let i=0,s=0;const weak=[],tally=[0,0,0,0];
 const q=()=>{const x=t.q[i];say([{html:'<span class="qprog">Въпрос '+(i+1)+' от '+t.q.length+'</span>'+x[0],cls:''}],()=>opts(x[1].map((o,j)=>[o,()=>{
  let fb=[];
  if(t.pick){const c=x[2][j];if(c==='x')tally[0]-=3;else tally[c]+=1}
  else{const ok=j===x[2];if(ok)s++;else weak.push(SK[i]);if(!t.self)fb=[ok?'✓ Вярно!':'Почти. Верният отговор е „'+x[1][x[2]]+'“.']}
  i++;say(fb,i<t.q.length?q:done)}])))};
 const done=()=>{let r;if(t.pick){const g=tally.indexOf(Math.max(...tally));st.g=g;r=t.res(g)}else r=t.res(s,weak[0]||'практиката');
  if(t.age!=null)st.a=t.age;if(t.g!=null)st.g=t.g;st.p=t.prog;
  const sc=t.self||t.pick?'':' · '+s+' от '+t.q.length+' верни';
  if(form.elements.note)form.elements.note.value=t.name+sc+': '+r[0]+' · '+r[1];
 ev('test_complete',{test:k});say(['Готово! Ето резултата:',{html:'<small>'+t.name+sc+'</small><strong>'+r[0]+' · '+r[1]+'</strong>'+r[2],cls:'rcard'},t.pick?'Искате ли да обсъдим първите стъпки на безплатна консултация?':'Резултатът е ориентировъчен. Точното ниво определяме на безплатното събеседване. Да запазя час?'],()=>opts([['Да, запази консултация',()=>book(true),1],['Друг тест',()=>tests()],['Към темите',()=>opts(MENU)]]))};
 q()};
const tests=()=>say(['Кой тест да пуснем?'],()=>opts([['Ниво по английски (11+)',()=>runTest('level')],['Малкият откривател (7–10 г.)',()=>runTest('kids')],['Първи език (4–6 г.)',()=>runTest('tiny')],['Готови ли сте за Cambridge?',()=>runTest('ready')],['Английски или испански?',()=>runTest('lang')],['Първа проверка по испански',()=>runTest('es')]]));
MENU.splice(1,0,['Тест за ниво',()=>tests()]);MENU.push(['Попитайте ни нещо',()=>askUs()]);
if('IntersectionObserver' in window){const on=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));document.documentElement.classList.toggle('at-tests',on.size>0)});['testove','site-footer'].forEach(id=>sl(id)&&io.observe(sl(id)))}
/* test chooser pop-up: opens automatically once per visitor (~7s after scrolling past the cover, or 15s), and from the floating button */
{let done=false;try{done=localStorage.getItem('ele-tinv2')}catch(e){}
 const root=document.documentElement,t0=Date.now();let armed=0,iv=0;
 const L=[['level','Ученици 11+ и възрастни','Ниво по английски','Осем въпроса по граматика и лексика, всеки по-труден от предишния. Показва нивото ви по CEFR.','8 въпроса · 3 мин.',1],
  ['kids','Деца 7–10 г.','Малкият откривател','Пет забавни въпроса с думи и емоджи. Направете го заедно с детето.','5 въпроса · 2 мин.'],
  ['tiny','Родители на деца 4–6 г.','Готово ли е за първи език?','Пет въпроса за детето ви. Ще разберете кога и как е най-добре да започне.','5 въпроса · 2 мин.'],
  ['ready','Преди изпит Cambridge','Готови ли сте за изпита?','Самооценка на четене, слушане, писане и говорене. Ще видите кое умение има нужда от работа.','5 въпроса · 2 мин.'],
  ['lang','Родители, които избират','Английски или испански?','Пет въпроса за детето и целите ви. Асистентът ще предложи по-подходящия език.','5 въпроса · 2 мин.'],
  ['es','Испански от нулата','Първа проверка по испански','Пет кратки въпроса, които може да направите заедно с детето. Ще разберете откъде да започне.','5 въпроса · 2 мин.']];
 const blocked=()=>!!document.querySelector('.ck')||!box.hidden||root.classList.contains('at-contact')||root.classList.contains('lock')||sl('tinv');
 const inv=(auto)=>{if(sl('tinv')||!box.hidden)return;if(auto){if(done||blocked())return}
  done=true;try{localStorage.setItem('ele-tinv2','1')}catch(e){}ev('test_chooser_open',{auto:auto?1:0});
  removeEventListener('scroll',chk);clearInterval(iv);clearTimeout(tipT);sl('bot-tip')?.remove();const prevFocus=document.activeElement;
  const bg=document.createElement('div');bg.className='tinv-bg';bg.id='tinv';
  bg.innerHTML='<div class="tinv" role="dialog" aria-modal="true" aria-labelledby="ti-t"><button type="button" class="ti-x" aria-label="Затвори">×</button><div class="ti-h"><img src="assets/globe-s.webp" alt="" width="46" height="46"><p><b>Асистентът на ELE</b><i>Безплатни тестове · 2–3 минути</i></p></div><div class="ti-in"><small>'+(auto?'Преди да продължите…':'Безплатни тестове')+'</small><strong id="ti-t">Проверете нивото си <em>за минути</em></strong><p>Изберете тест и асистентът ще ви води въпрос по въпрос, направо в чата. Резултатът е веднага, без регистрация.</p><ul class="ti-list">'+L.map(([k,w,t,d,m,f])=>'<li><button type="button" class="ti-t'+(f?' feat':'')+'" data-k="'+k+'"><em>'+w+'</em><b>'+t+'</b><span>'+d+'</span><i>'+m+'</i></button></li>').join('')+'</ul></div></div>';
  document.body.appendChild(bg);root.classList.add('lock-tinv');
  requestAnimationFrame(()=>requestAnimationFrame(()=>bg.classList.add('in')));
  if(matchMedia('(hover:hover)').matches)setTimeout(()=>bg.querySelector('.ti-t').focus({preventScroll:true}),RM?0:400);
  const bye=(back=true)=>{bg.classList.remove('in');root.classList.remove('lock-tinv');removeEventListener('keydown',key);bg.id='';setTimeout(()=>bg.remove(),RM?0:450);if(back&&prevFocus&&prevFocus.focus)prevFocus.focus({preventScroll:true})};
  const key=e=>{if(e.key==='Escape')bye();if(e.key==='Tab'){const f=[...bg.querySelectorAll('button')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}};
  addEventListener('keydown',key);
  bg.addEventListener('click',e=>{if(e.target===bg)bye()});
  bg.querySelector('.ti-x').addEventListener('click',()=>bye());
  bg.querySelectorAll('.ti-t').forEach(btn=>btn.addEventListener('click',()=>{const k=btn.dataset.k;bye(false);const first=!started;started=true;open();
   if(first)say(['Здравейте! Аз съм дигиталният асистент на Академия ЕЛЕ.'],()=>runTest(k));else{add(esc(T[k].name),'u');runTest(k)}}));
 };
 sl('test-fab').addEventListener('click',()=>inv(false));
 const chk=()=>{if(!armed&&scrollY>innerHeight*.8){armed=setTimeout(()=>inv(true),7000)}};
 if(!done){addEventListener('scroll',chk,{passive:true});chk();iv=setInterval(()=>{if(Date.now()-t0>15000)inv(true)},1000)}
}
document.querySelectorAll('[data-test]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.test;const first=!started;started=true;open();if(first)say(['Здравейте! Аз съм дигиталният асистент на Академия ЕЛЕ.'],()=>runTest(k));else{add(esc(T[k].name),'u');runTest(k)}}));
const open=()=>{if(box.hidden)ev('chat_open');clearTimeout(tipT);sl('bot-tip')?.remove();box.hidden=false;document.documentElement.classList.add('bot-open');fab.setAttribute('aria-expanded','true');
 if(!started){started=true;say(['Здравейте! Аз съм дигиталният асистент на Академия ЕЛЕ.','Мога да ви помогна да изберете курс, да отговоря на въпроси или да запазя безплатна консултация. С какво да започнем?'],()=>opts(MENU))}
 setTimeout(()=>(innerWidth>760?inp:sl('bot-x')).focus({preventScroll:true}),50)};
const close=(ret=true)=>{box.hidden=true;document.documentElement.classList.remove('bot-open');fab.setAttribute('aria-expanded','false');if(ret)fab.focus()};
fab.setAttribute('aria-expanded','false');
fab.addEventListener('click',open);sl('bot-x').addEventListener('click',()=>close());
addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)close()});
document.querySelectorAll('[data-bot]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open()}));
let seen=false;try{seen=sessionStorage.getItem('ele-tip')}catch(e){}
if(!seen)tipT=setTimeout(()=>{if(!box.hidden||sl('tinv')||document.querySelector('.ck'))return;const t=document.createElement('div');t.className='bot-tip';t.id='bot-tip';t.innerHTML='Здравейте! Търсите подходящ курс? Попитайте ме, отговарям веднага.<button type="button" aria-label="Скрий">×</button>';t.addEventListener('click',e=>{t.remove();if(e.target.tagName!=='BUTTON')open()});document.body.appendChild(t);const ft=document.getElementById('site-footer'),cta=document.getElementById('kontakti'),gone=()=>{t.remove();removeEventListener('scroll',chk)},chk=()=>{for(const el of [ft,cta]){if(el&&el.getBoundingClientRect().top<innerHeight)return gone()}};addEventListener('scroll',chk,{passive:true});chk();setTimeout(gone,12000);try{sessionStorage.setItem('ele-tip','1')}catch(e){}},9000);
}
})();
