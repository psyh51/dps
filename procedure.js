'use strict';
let procFilter='';
const procedureSections=[
 {id:'powers',name:'Полномочия',icon:'shield',items:['p0','initiating','police']},
 {id:'casework',name:'Дело и КУСП',icon:'folder',items:['report','startcase','p1','p2']},
 {id:'measures',name:'Меры',icon:'hand',items:['p4','p5']},
 {id:'dates',name:'Сроки',icon:'time',items:['p3','p6','p7']}
];
function sectionFor(r){return procedureSections.find(item=>item.items.indexOf(r.id)>=0)}
const procedureIcons={p0:'shield',initiating:'verify',police:'id',report:'speech',startcase:'folder',p1:'book',p2:'file',p3:'time',p4:'hand',p5:'car',p6:'repeat',p7:'time'};
// Highlight only literal phrases in the bundled text. Never reconstruct legal facts from tags.
const emphasis={
 initiating:['Проверь статью и часть','полномочия органа и свою должность','повод и достаточные данные'],
 police:['Сообщи в ближайший орган или подразделение полиции','проверяй отдельно'],
 report:['сообщить о нарушении устно','для регистрации без промедления','п. 6.4 Инструкции № 736'],
 startcase:['ч. 4 ст. 28.1','первый протокол о мере обеспечения','Одной записи в КУСП для этого недостаточно'],
 p1:['Разъясни права и обязанности','сделай отметку','Вручи копию протокола под расписку'],
 p2:['вынеси постановление','вручи копию под расписку','Если оспаривают событие или наказание','составь протокол'],
 p3:['трое суток','с момента составления протокола','немедленно','реквизиты с УИН'],
 p4:['достаточные основания','с двумя понятыми или видеозаписью'],
 p5:['табличкой 8.24','Прекрати задержание на месте','до начала движения эвакуатора','причина устранена'],
 p6:['вступило ли постановление в силу','когда его исполнили','до истечения года','со дня окончания исполнения','проверь оба наказания'],
 p7:['10 дней','60 дней','Скидка 25%','75% суммы','не позднее 30 дней','отсрочке или рассрочке']
};
const lineStarts={
 initiating:['Для строевых','Нужны предусмотренный'],
 police:['Сообщи','Право составить'],
 report:['Уполномоченный сотрудник','Укажи суть','Если дело уже'],
 startcase:['Одной записи'],p1:['Дай ознакомиться','Вручи копию'],
 p2:['Если оспаривают'],p3:['Если предусмотрен','При возможном','Для суда'],
 p4:['Отстранение, проверка'],p5:['Для ч. 4','Прекрати задержание'],
 p6:['По общему','При штрафе'],p7:['Общий срок','Скидка 25%','При отсрочке']
};
function markedWords(s,list){
 let start=0,html='';
 for(const phrase of list){
  const at=s.indexOf(phrase,start);
  if(at<0)continue;
  const type=phrase==='немедленно'||phrase==='проверяй отдельно'?'urgent':phrase==='Скидка 25%'?'saving':'';
  html+=esc(s.slice(start,at))+'<strong class="'+type+'">'+esc(phrase)+'</strong>';
  start=at+phrase.length;
 }
 return html+esc(s.slice(start));
}
function procedureBody(r){
 if(r.replaced)return '<div class="procedureBody"><p>'+esc(r.d)+'</p></div>';
 if(r.id==='p0'){
  const lines=r.d.split(/ (?=Р — |С — |Р\/С — |Лишение назначает)/);
  if(lines.length===5&&lines.slice(0,4).every(s=>s.indexOf(' — ')>0)){
   const cls=['inspector','manager','court','choice'];
   return '<div class="authorityList">'+lines.slice(0,4).map((s,i)=>{
    const at=s.indexOf(' — ');
    return '<div><span class="roleKey '+cls[i]+'">'+esc(s.slice(0,at))+'</span><span class="srGrade"> — </span><span>'+esc(s.slice(at+3))+'</span></div>';
   }).join('')+'<p class="authorityNote">'+guideIcon('info',16)+esc(lines[4])+'</p></div>';
  }
 }
 const starts=lineStarts[r.id]||[],lines=[];
 let last=0;
 for(const start of starts){
  const at=r.d.indexOf(' '+start,last);
  if(at>last){lines.push(r.d.slice(last,at));last=at+1}
 }
 lines.push(r.d.slice(last));
 const signs=cardSigns(r);
 const examples=signs.length?'<div class="measureSigns">'+signs.map(n=>signButton(n,true)).join('')+'</div>':'';
 return '<div class="procedureBody">'+lines.map(line=>'<p>'+markedWords(line,emphasis[r.id]||[])+'</p>'+(line.includes('табличкой 8.24')?examples:'')).join('')+'</div>';
}
function procedureCard(r,local){
 const section=sectionFor(r);
 const head='<div class="prhead"><span class="procedureIcon">'+guideIcon(procedureIcons[r.id]||section.icon,21)+'</span><h3>'+esc(r.t)+'</h3>'+(local?'':star(r))+'</div>';
 const links=local?'':'<div class="action">'+r.keys.map(k=>link(k)).join('')+'</div>';
 const repeat=!local&&r===deadlines&&tab!==3?repeatButton():'';
 return '<'+(local?'div class="entry':'article class="item proc')+' procedureCard guide-'+section.id+'">'+head+procedureBody(r)+links+newNote(r)+repeat+(local?'</div>':'</article>');
}
function selectProcedure(id){
 procFilter=procFilter===id?'':id;query.value='';render();window.scrollTo(0,0);
}
function renderTools(q){
 matchedPictures(q);
 const topics=$('#procedureTopics'),helper=$('#helper'),bar=$('.sectionbar');
 bar.hidden=tab===1;
 topics.hidden=tab!==1||!!q;
 if(!topics.hidden){
  topics.innerHTML=procedureSections.map(t=>{
   const count=proc.filter(r=>!r.hidden&&t.items.indexOf(r.id)>=0).length;
   return '<button class="guide-'+t.id+'" data-proctopic="'+t.id+'" aria-pressed="'+(procFilter===t.id)+'">'+guideIcon(t.icon,20)+'<span>'+t.name+'</span><small>'+count+'</small></button>';
  }).join('');
 }
 if(tab===1){
  const title=procedureSections.find(s=>s.id===procFilter);
  helper.innerHTML='<span class="procedureCount" aria-live="polite">'+(q?'Найдено':title?title.name:'Все памятки')+' · '+esc($('#total').textContent)+'</span>'+
   (q||title?'<button data-proctopic="">Все памятки '+icon('x',15)+'</button>':'<button data-indexpage="signs">'+signImage('3.1')+'Знаки</button>');
 }else if(tab===0){
  helper.innerHTML='<button data-indexpage="signs">'+signImage('3.1')+'Знаки</button><button data-indexpage="markings">'+signImage('m1.3')+'Разметка</button><button data-indexpage="rules">ПДД</button><button data-indexpage="topics">'+icon('grid',15)+'Темы</button><button data-legend="yes" class="legendBtn"><span class="swatches" aria-hidden="true"></span>Цвета</button><button data-notes="true" aria-label="Примечания" title="Примечания">'+icon('info',18)+'<span>Примечания</span></button>';
  if(browseTopic){
   const t=guideTopics.find(a=>a.id===browseTopic);
   if(t)$('#resultsTitle').textContent=t.name;
   helper.innerHTML='<button data-clearbrowse="yes">'+icon('x',16)+'Все штрафы</button><button data-indexpage="topics">'+icon('grid',16)+'Темы</button><button data-indexpage="signs">'+signImage('3.1')+ 'Знаки</button><button data-indexpage="markings">'+signImage('m1.3')+'Разметка</button>';
  }
 }
}
