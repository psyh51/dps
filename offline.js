'use strict';
const offlineNames={
 law27:'О полиции · ст. 27', order14:'МВД № 14', msg736:'МВД № 736', msg2:'Приём · п. 14',msg4:'Решение · п. 59',
 pdd3:'ПДД • п. 3',pdd8:'ПДД • п. 8',pdd19:'ПДД • п. 19'
};
const extraProc=[
 {id:'initiating',t:'Кто вправе возбудить дело',keys:['28.1','28.3','order14'],x:'возбуждение полномочия компетенция полиция омвд протокол приказ 14',
  d:'Проверь статью и часть, полномочия органа и свою должность. Для строевых подразделений ДПС районного ОМВД см. п. 1 и подп. 1.4 приложения № 1 к приказу МВД № 14 от 26.01.2026. Нужны предусмотренный законом повод и достаточные данные о событии. Учти специальные условия ст. 28.1.'},
 {id:'police',t:'Обязанности любого полицейского',keys:['law27','28.3'],x:'полномочия полиция полицейский омвд любой сотрудник пресечение заявление рапорт',
  d:'При обращении или выявлении нарушения прими необходимые меры для защиты людей, предотвращения и пресечения нарушения, охраны места происшествия. Сообщи в ближайший орган или подразделение полиции. Право составить протокол по конкретной статье проверяй отдельно.'},
 {id:'report',t:'Приём сообщения и КУСП',keys:['msg736','msg2'],x:'736 кусп рапорт обращение дежурная часть устное письменное заявление сообщение регистрация омвд',
  d:'По общему правилу гражданин может сообщить о нарушении устно. Уполномоченный сотрудник передаёт сведения в дежурную часть для регистрации без промедления. Укажи суть, время, данные заявителя и форму обращения. Если дело уже возбуждено по нарушению, выявленному сотрудником лично, см. п. 6.4 Инструкции № 736.'},
 {id:'startcase',t:'С какого момента дело возбуждено',keys:['28.1','28.2','28.6','28.7'],x:'начало дело рапорт кусп административное расследование определение протокол мера',
  d:'Сверь ч. 4 ст. 28.1. Например, это может быть первый протокол о мере обеспечения, протокол осмотра места по КоАП, протокол о нарушении, определение о возбуждении дела и расследовании или постановление по ст. 28.6 в предусмотренных законом случаях. Одной записи в КУСП для этого недостаточно.'}
];
const brief={
 '3.4':'Предупреждение как административное наказание оформляется письменно. Проверь, допускается ли оно в конкретном случае.',
 '23.79':'По ч. 4 и 5 ст. 12.16 возможна передача полномочий региону. Проверь территорию, соглашение и способ выявления.',
 'pdd':'Общие обязанности водителей. Для проверки документов см. п. 2.1, для запретов водителю — п. 2.7.',
 'pdd3':'Применение специальных сигналов. Сопоставь обстоятельства с соответствующей частью ст. 12.17.',
 'pdd8':'Начало движения и маневрирование. Сверь подачу сигналов, положение автомобиля до поворота и приоритет участников.',
 'pdd14':'Пешеходные переходы и остановки маршрутных транспортных средств. При проверке приоритета учти определение «уступить дорогу» в п. 1.2 ПДД.',
 'pdd19':'Внешние световые приборы и звуковые сигналы. При квалификации учитывай вид прибора, время суток и условия видимости.',
 'uk264':'Для ст. 264.1 проверь п. 2 примечаний к ст. 264 УК РФ. Важны факт управления и законность требования о медосвидетельствовании.',
 'uk86':'При проверке судимости установи дату вступления приговора в силу, исполнение основного и дополнительного наказаний, погашение или снятие судимости.',
 'uk104':'Пункт «д» ч. 1 ст. 104.1 УК РФ касается автомобиля или иного ТС, принадлежащего обвиняемому и использованного им при совершении преступления по ст. 264.1, 264.2 или 264.3. Решение принимает суд.',
 'g12':'В разделе «Штрафы» собраны выбранные нарушения, размеры наказаний и сведения о том, кто рассматривает дело.',
 'check':'Памятка содержит сокращённые карточки. Полный текст КоАП РФ и новые редакции доступны по внешней ссылке.',
 '28.7':'Если экспертиза или другие процессуальные действия требуют значительного времени, проверь основания и порядок проведения административного расследования.',
 'msg4':'По результатам проверки уполномоченное лицо решает вопрос о возбуждении дела, отказе либо передаче материалов по компетенции или территории.',
 '23.3':'Для сотрудника Госавтоинспекции со специальным званием см. п. 6 ч. 2 ст. 23.3. Для руководителя и командира соответствующего подразделения — п. 5. Полномочия по составлению протокола проверяются отдельно.'
};
function outlet(k,text,cls){
 const title='КонсультантПлюс · '+(text||label(k))+'. Нужен интернет';
 return '<a class="'+cls+'" href="'+esc(urls[k])+'" title="'+esc(title)+'" aria-label="'+esc(title)+'">'+(cls==='webJump'?'':esc(text||label(k)))+icon('link',16)+'</a>'
}
function localPanel(k,name){
 localContext={key:k,title:name};
 const entry=(h,t,r)=>'<div class="entry">'+(r&&r.num?heading(r,'b',h):'<b>'+esc(h)+'</b>')+'<p>'+esc(t)+'</p>'+notePay(h,t)+'</div>';
 let html='<div class="localMark">'+icon('book',17)+'Краткая памятка · без сети</div>';
 if(brief[k])html+=entry(label(k),brief[k]);
 const relevant=rows.filter(r=>!r.hidden&&r.a===k);
 if(relevant.length){
  const hasPart=r=>r.p&&name.endsWith(' ч. '+r.p);
  relevant.sort((a,b)=>Number(hasPart(b))-Number(hasPart(a)));
  html+=relevant.map(r=>'<div class="entry'+(hasPart(r)?' focusRow':'')+'">'+heading(r,'b',(r.p?'Ч. '+r.p+' · ':'')+r.t)+
    (r.d&&r.d!==r.t+'.'?'<p>'+esc(r.d)+'</p>':'')+'<strong class="localFine">'+format(r.s)+'</strong>'+payLine(r)+(cameraFine(r)?'<p class="full">'+cameraFine(r)+'</p>':'')+'<p>Рассматривает · '+ownerText(r.o)+'</p>'+newNote(r)+
    (r.s.includes('*')?'<p>* Штраф только при неприменимости ареста.</p>':'')+
    (isDui(r)?'<p>При отсутствии признаков преступления. Проверь ст. 264.1 УК РФ.</p>':'')+localExamples(r)+'</div>').join('');
 }
 const context=[...criminal,...proc].filter(r=>!r.hidden&&r.keys.includes(k)&&(!r.num||r.keys[0]===k));
 context.sort((a,b)=>Number(name.endsWith('ч. '+b.p))-Number(name.endsWith('ч. '+a.p)));
 for(const r of context){
  if(sectionFor(r)){html+=procedureCard(r,true);continue}
  html+=entry((r.p?'Ч. '+r.p+' · ':'')+r.t,r.d,r)+newNote(r);
  if(r.costs){
   html+='<p>'+esc(r.check)+'</p><p>При управлении учитывается также невыполнение законного требования пройти медицинское освидетельствование.</p><ul>'+r.costs.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><p>Дополнительно — запрет занимать определённые должности или заниматься определённой деятельностью до '+r.ban+' лет. См. также ст. 104.1 УК РФ.</p>';
  }
 }
 for(const groupNotes of notes.slice(0,7)){
  for(const [h,t,key] of groupNotes)if(k===key)html+=entry(h,t);
 }
 html+=outlet(k,'КонсультантПлюс','modalLink')+'<p class="tiny">Для полного текста статьи в браузере нужен интернет.</p>';
 show(name||label(k),html);
}
function reader(n){
 const i=Math.max(1,Math.min(pages.length,n));
 const image='<div id="bookPage"><img alt="Страница '+i+'" src="page-'+i+'.webp">'+pages[i-1].map(([href,x,y,w,h])=>'<a class="hot" '+(href.startsWith('#')?'aria-label="Перейти на страницу '+href.slice(1)+'" href="#" data-jump="'+href.slice(1)+'"':'aria-label="КонсультантПлюс" href="'+esc(href)+'"')+' style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></a>').join('')+'</div>';
 const opts=pages.map((_,j)=>'<option '+(j+1===i?'selected':'')+' value="'+(j+1)+'">'+(j+1)+' / '+pages.length+'</option>').join('');
 show('Карманная книжка','<div class="pager"><button data-pg="'+(i-1)+'" '+(i===1?'disabled':'')+'>Назад</button><select id="bookSelect" aria-label="Страница">'+opts+'</select><button data-pg="'+(i+1)+'" '+(i===pages.length?'disabled':'')+'>Дальше</button></div>'+image+'<p class="tiny">Листай свайпом. Внешние ссылки в книжке открываются в браузере.</p>');
 write('page',i);
 const page=$('#bookPage');
 $('#bookSelect').onchange=e=>reader(+e.target.value);
 let start=null;
 page.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 page.ontouchend=e=>{
  if(!start||e.changedTouches.length===0||window.visualViewport&&window.visualViewport.scale>1.05)return;
  const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){e.preventDefault();reader(i+(dx<0?1:-1))}
 };
}
function libraryMenu(){
 show('Книжка и PDF','<p class="tiny">Издание от 14.12.2026. Обновления карточек не меняют PDF.</p><button class="modalLink" id="readHere">Читать офлайн · 32 страницы'+icon('book')+'</button><a class="modalLink" href="./DPS_A7.pdf" download="DPS_A7.pdf">Сохранить PDF · А7'+icon('save')+'</a><a class="modalLink" href="./DPS_A7_print.pdf" download="DPS_A7_print.pdf">Сохранить для печати · А4'+icon('printer')+'</a><p>Сохранённые копии PDF доступны вне приложения.</p><h3>Как собрать книжку</h3><ol><li>Печатай 4 страницы на двух листах А4. Альбомная ориентация, масштаб 100 %, двусторонняя печать с переворотом по короткому краю.</li><li>Разрежь листы по сплошным линиям. Получится восемь заготовок.</li><li>Сложи каждую по пунктиру, меньшим номером вперёд. Вложи в обложку 01 листы 03, 05, 07, 09, 11, 13 и 15. В центре будут 16 и 17.</li><li>Скрепи по сгибу.</li></ol>');
 $('#readHere').onclick=()=>reader(Number(read('page',1))||1);
}
function webHelp(){
 show('Справочник ДПС','<div class="localMark">'+icon('book',18)+'Веб-версия 1.5.0</div>'+installButtons()+'<button class="modalLink" data-indexpage="rules">ПДД · 26 разделов и указатель пунктов</button><p>Сверка 17.12.2026. В приложениях к ПДД 312 знаков и табличек, 48 обозначений разметки. Проверены основные санкции 86 карточек по главе 12 КоАП. Памятка в PDF от 14.12.2026 хранится отдельно. Дата базы относится к подписанным обновлениям.</p>'+releaseInfo()+'<p>Все '+rows.filter(r=>!r.hidden).length+' карточек штрафов, повторные нарушения, порядок оформления и книжка доступны без сети после сохранения. Полный текст пунктов ПДД открывается по ссылкам через интернет.</p><button class="modalLink" data-dps-case="4-10" data-pane="map">Схемы и бланки · ст. 12.15</button><p>Кнопка «Бланки» в карточке показывает основные документы для инспектора и дополнительные материалы. Выбери условия оформления. Отметки действуют до закрытия карточки.</p><button class="modalLink" data-feed="all">Обновления и история изменений</button><button class="modalLink" data-legend="yes">Цвета нарушений и полномочий</button><button class="modalLink" data-indexpage="signs">Знаки, разметка и темы</button><h3>Как искать</h3><p>Нажми на знак или разметку рядом с заголовком, чтобы увидеть схему крупно и перейти к связанным статьям. Остальные значки открывают подборки по теме.</p><p>В поиске попробуй «3.27», «кирпич», «зебра» или «двойная сплошная». Если номера совпадают, уточни «знак 1.1» или «разметка 1.1». Схемы служат примерами.</p><p>Введи «12,8,1», «повторные», «264.1», «полномочия» или «КУСП». Нажми на номер для краткой справки, на стрелку ↗ для перехода в КонсультантПлюс.</p><button class="modalLink" data-index="yes">Статьи и источники'+icon('book')+'</button><p class="tiny">Версия 1.5.0. Неофициальное приложение. При подключении к сети приложение проверяет новые выпуски базы. Перед применением сверь редакцию на дату события.</p>');
}
function dpsBack(){
 if(modal.open){
  if($('#details .backToSigns'))backToSigns();
  else if($('#bookPage'))libraryMenu();
  else modal.close();
  return true;
 }
 if(document.activeElement===query)query.blur();
 if(query.value){query.value='';render();window.scrollTo(0,0);return true;}
 if(tab===1&&procFilter){selectProcedure('');return true;}
 if(browseTopic){reset(0);return true;}
 if(tab||group>=0||who.value){reset(0);return true;}
 if(window.scrollY>100){window.scrollTo(0,0);return true;}
 return false;
}
document.addEventListener('click',e=>{
 const jump=e.target.closest('[data-jump]');if(jump){e.preventDefault();reader(+jump.dataset.jump);return;}
 const button=e.target.closest('button');
 if(!button)return;
 if(button.dataset.ref)localPanel(button.dataset.ref,button.textContent);
 if(button.dataset.pg)reader(+button.dataset.pg);
});
