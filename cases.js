'use strict';
// Field reference for personal detection. Never persist case selections or checklist state.
function isLaneCase(r){return r.a==='12.15'&&(r.p==='3'||r.p==='4')}
function caseTerms(r){
 if(!r.a)return '';
 return 'бланки спецпродукция оформление документы '+(isLaneCase(r)?'схема схемы сравнение сравнить встречка':'')
}
function caseTools(r){
 const action=(pane,name,symbol)=>'<button data-dps-case="'+esc(r.id)+'" data-pane="'+pane+'" aria-label="'+name+' · '+esc(r.a+(r.p?' ч. '+r.p:'')+' · '+r.t)+'">'+icon(symbol,16)+name+'</button>';
 return '<div class="caseTools">'+(isLaneCase(r)?action('map','Схема','turn')+action('compare','Сравнить','list'):'')+action('docs','Бланки','clip')+'</div>';
}
(()=>{
 const mvd='https://www.consultant.ru/document/cons_doc_LAW_451297/';
 const samples=['','29cb2e35084bf6197554e49b1a091f41fc8f69dd','448b0d3cfcb844dc016ccba2e8940303120170a4','94f95ffa192b7c0e983a62053e370218864054c1','5b172957257ee2da7c2a2bb210ce54d0ca149ba0','8d88abd67a13deda91848466cd3b88619ee7feef','2e23328cde047e156ca2e227d5c8ef8d9fa879f9','3082f3baf27287ed52c9b45f98e72f366081c65a'];
 const extra={'28.1.1':'777b1cbcecd072d6956dfe3563ec84636919491c','29.10':'758d293fd6f451b0937818626d82fbf7b6c556cd','27.10':'8378dd35f3f82ddccc736017ec9bd2968e11307e'};
 let chosen,mode,checked;
 const title=r=>r.a+(r.p?' ч. '+r.p:'');
 const part=p=>rows.find(r=>!r.hidden&&r.a==='12.15'&&r.p===p);
 const source=(url,name)=>'<a class="docURL" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" title="Открыть в КонсультантПлюс">'+esc(name)+icon('link',14)+'</a>';
 const legal=k=>source(extra[k]?'https://www.consultant.ru/document/cons_doc_LAW_34661/'+extra[k]+'/':urls[k],k==='pdd1b'?'ПДД, п. 1.2':'Ст. '+k);
 const sample=n=>source(mvd+samples[n]+'/','Образец № '+n);
 const tabBtn=(key,v,label,sel)=>'<button data-'+key+'="'+v+'" aria-pressed="'+(v===sel)+'">'+label+'</button>';
 const row=(heading,body,number)=>'<div class="docItem"><div class="docIcon">'+icon('clip',19)+'</div><div><b>'+heading+'</b><p>'+body+'</p>'+(number?sample(number):'')+'</div></div>';
 const more=(label,content)=>'<details class="docMore"><summary>'+label+'</summary>'+content+'</details>';
 const picks=(tab)=>'<div class="casePicks" role="group" aria-label="Раздел">'+[['map','Схема'],['compare','Сравнить'],['docs','Бланки']].map(([id,name])=>tabBtn('case-pane',id,name,tab)).join('')+'</div>';
 function vehicle(x,color){return `<g transform="translate(${x} 121)"><rect x="-21" y="-10" rx="6" width="44" height="24" fill="#101c2a" opacity=".4"/><rect x="-22" y="-12" rx="6" width="44" height="24" fill="${color}" stroke="#fff" stroke-width="1.3"/><path d="M7 -9 L13 -7 V7 L7 9 Z M-11 -9 L-15 -7 V7 L-11 9 Z" fill="#142939"/><rect x="-8" y="-8" width="13" height="16" rx="3" fill="#fff" opacity=".18"/><path d="M21 -8v4m0 8v4" stroke="white" stroke-width="3"/><path d="M-21 -8v5m0 6v5" stroke="#e43632" stroke-width="3"/></g>`}
 function sketch(avoid){
 const object=avoid?'<rect x="157" y="94" width="19" height="54" rx="3" fill="#ee8116" stroke="#fff" stroke-width="2"/><path d="M158 101l17 9m-17 5 17 9m-17 5 17 9" stroke="white" stroke-width="5"/>':vehicle(165,'#ef861b')+'<path d="M194 121h22l-6 -6m6 6-6 6" stroke="#ffb35e" stroke-width="3" fill="none"/>';
 return `<svg class="caseMap" viewBox="0 0 338 174" role="img" aria-label="Синий автомобиль пересекает сплошную и возвращается на свою полосу. ${avoid?'Объезд ограждения':'Обгон попутной машины'}"><rect width="338" height="174" fill="#a3b9a5"/><path d="M0 87H338" stroke="#475566" stroke-width="151"/><path d="M0 21H338M0 153H338M0 87H338" stroke="white" stroke-width="3"/>
 <path d="M64 53H24l8 -8m-8 8 8 8M313 53H273l8 -8m-8 8 8 8" stroke="#c3cedb" stroke-width="3" fill="none"/>
 <path d="M51 121 C90 121 98 53 143 53 H192 C240 53 253 121 300 121" stroke="#163b68" stroke-width="9" fill="none"/>
 <path d="M51 121 C90 121 98 53 143 53 H192 C240 53 253 121 300 121" stroke="#6edbff" stroke-width="5" fill="none"/>
 <path d="M292 111L314 121L292 131Z" fill="#6edbff"/><path d="M158 46l9 7-9 7" fill="none" stroke="#193b60" stroke-width="3"/>
 ${vehicle(36,'#0d66e5')}${object}
 <circle cx="95" cy="87" r="10" fill="#bc293d" stroke="#fff" stroke-width="2"/><path d="M91 83l8 8m0-8-8 8" stroke="white" stroke-width="2.5"/></svg>`;
 }
 function mapView(r){
  const avoid=r.p==='3';
  return '<div class="caseSwitch">'+tabBtn('case-part','4','Обгон',r.p)+tabBtn('case-part','3','Объезд',r.p)+'</div>'+sketch(avoid)+
   '<div class="caseLegend"><span>Автомобиль</span><span>'+(avoid?'Ограждение':'Попутная машина')+'</span></div>'+
   '<h3>'+(avoid?'Объезд препятствия':'Обгон через сплошную')+' · ч. '+r.p+'</h3><p>'+
   (avoid?'Полоса перекрыта неподвижным ограждением. Водитель объезжает его с запрещённым выездом на встречную полосу.':'Водитель пересекает сплошную, обгоняет движущуюся машину по встречной полосе и возвращается обратно.')+'</p>'+
   '<div class="caseTip"><b>Проверь место выезда</b><p>Красная метка показывает пересечение разметки 1.1. Сверь знаки, временную разметку и обстоятельства манёвра.</p></div>'+
   '<button class="caseNext" data-case-pane="compare">Сравнить ч. 3 и ч. 4 '+icon('list',19)+'</button>';
 }
 function compare(r){
  return '<p>Оба примера предполагают запрещённый выезд на встречную полосу. Важно, что именно объезжал водитель.</p>'+
    ['3','4'].map(n=>{
     const v=part(n);if(!v)return '';
     return '<div class="caseDiff '+(v===r?'selected':'')+'"><b>Ч. '+n+' · '+(n==='3'?'Объезд препятствия':'Иной запрещённый выезд')+'</b><p>'+
     (n==='3'?'Неподвижный объект не даёт продолжить движение по своей полосе.':'Например, обгон движущегося автомобиля. Объезд из ч. 3 сюда не входит.')+'</p>'+
     '<strong>'+format(v.s)+'</strong><button data-doc-part="'+n+'">'+icon('clip',17)+'Бланки по ч. '+n+'</button></div>'
    }).join('')+
    '<div class="caseTip"><b>Затор не считается препятствием</b><p>Это относится и к автомобилю, остановившемуся по требованиям ПДД. При повторном нарушении по ч. 4 проверь ч. 5 и основания уголовной ответственности.</p></div><div class="docSources">'+legal('12.15')+legal('pdd1b')+'</div>';
 }
 function measures(r,refs){
  const code=r.a+'/'+r.p;
  const alcohol=isDui(r)||code==='12.27/3';
  const remove=['12.3/1','12.5/2','12.7/1','12.7/2','12.7/4'].includes(code);
  const impound=remove||alcohol||['12.16/4','12.19/2','12.19/3','12.19/3.1','12.19/3.2','12.19/4'].includes(code);
  let html='';
  if(remove||alcohol){
   refs.add('27.12');
   html+=row('Отстранение от управления',(remove?'':'При наличии оснований по ч. 1 ст. 27.12. ')+'Оформи протокол или внеси предусмотренную ч. 3 запись в допустимый документ. Укажи все обязательные сведения.');
  }
  if(alcohol)html+=row('Освидетельствование','При направлении на медицинское освидетельствование нужен отдельный протокол направления. Выдай копию. Приобщи составленные акты освидетельствования, вручи их копии. Отказ от проверки на месте сам по себе не означает отказа от медицинского освидетельствования.');
  if(impound){
   refs.add('27.13');
   html+=row('Задержание ТС',(code==='12.16/4'?'Для этой части проверь запрещающий знак вместе с табличкой 8.24. ':'')+'При задержании оформи протокол либо запись по ч. 3 ст. 27.13. Без водителя нужен протокол в присутствии двух понятых или с видеозаписью.');
  }
  if(remove||alcohol)html+='<p>При отстранении, проверке на алкоголь и направлении на медицинское освидетельствование нужны двое понятых либо видеозапись.</p>';
  if(impound)html+=more('Где допустима запись вместо бланка','<p>Для задержания ТС и отстранения — в протоколе об административном правонарушении, определении о возбуждении дела либо постановлении. Для отстранения также подходят протокол о направлении на медосвидетельствование или протокол задержания ТС. Проверь полноту сведений по ч. 3 соответствующей статьи.</p>');
  if(['12.2/2.1','12.2/4','12.2/3'].includes(code)){
   refs.add('27.10');html+=row('При изъятии вещей или документов','Оформи протокол изъятия или допустимую запись по ч. 5 ст. 27.10. Уточни порядок для конкретного предмета.');
  }
  return html?'<h3>Меры и документы</h3>'+html:'';
 }
 function list(prot,order,injury){
  const items=[];
  if(injury)items.push('Проверь осмотр места, схему и стадию расследования.');
  if(order)items.push('Сверь полномочия, данные лица, обстоятельства, статью и наказание.','Проверь реквизиты при штрафе, срок и порядок обжалования.','Вручи копию постановления под расписку. При отказе от получения проверь порядок направления по ч. 1 ст. 28.6.');
  if(prot)items.push('Разъясни права и обязанности, отметь это в протоколе.','Проверь место, время, событие, статью и данные участников.','Дай ознакомиться с протоколом, приложи объяснения и замечания.','Проверь подписи. При отказе от подписи сделай запись.','Вручи копию протокола под расписку. Если есть потерпевший, проверь вручение ему копии.');
  if(order&&prot)items.push('Приобщи протокол к вынесенному постановлению.');
  if(!order)items.push('Проверь адресата, срок передачи и состав материалов по ст. 28.8. При возможности ареста протокол передаётся немедленно.');
  return '<div class="caseProgress"><b id="caseCount"></b><button data-case-reset="yes">Сбросить</button></div><div class="caseBar"><i></i></div>'+items.map((t,i)=>'<label class="caseCheck"><input type="checkbox" data-ck="'+i+'" '+(checked.has(i)?'checked':'')+'>'+t+'</label>').join('')+'<p class="caseSmall">Отметки сбрасываются при закрытии или смене сценария.</p>'
 }
 function documents(r){
  const here=r.o==='И'||r.o==='И*',injury=r.a==='12.24',order=here&&mode!=='refer',prot=!order||mode==='dispute';
  const refs=new Set([r.a,'23.3']);
  let html='<div class="caseSubject"><b>'+esc(r.t)+'</b><p>Личное выявление · взрослое физлицо на месте · без особого статуса</p></div>';
  if(r.o==='И*')html+='<div class="caseTip">Проверь, не передано ли рассмотрение региону по ст. 23.79. Действуй только в пределах полномочий.</div>';
  if(here){
   html+='<div class="caseQuestion">Если назначаешь на месте штраф'+(r.s.includes('Пред.')?' или предупреждение':'')+'</div><div class="casePicks" role="group" aria-label="Обстоятельства">'+
    tabBtn('case-mode','normal','Без спора',mode)+tabBtn('case-mode','dispute','Есть спор',mode)+'</div><button class="caseRefer" data-case-mode="refer" aria-pressed="'+(mode==='refer')+'">Рассмотрение вне моих полномочий</button>';
  }
  if(injury){
   refs.add('28.1.1');refs.add('28.7');
   html+='<h3>На месте ДТП</h3>'+row('Определение о возбуждении дела и проведении расследования','При признаках лёгкого или средней тяжести вреда и отсутствии признаков преступления по ст. 264 или 268 УК РФ. Сверь п. 93.2 Порядка МВД № 264, включая освидетельствование водителей.',7)+row('Протокол осмотра места','Составь немедленно после выявления. Приложи схему места ДТП. См. ст. 28.1.1 КоАП РФ.',1)+sample(2)+'<p>По итогам расследования — протокол либо постановление о прекращении дела (ч. 6 ст. 28.7).</p>';
  }
  if(!order)html+='<div class="caseTip"><b>Рассмотрение отдельно</b><p>'+(here?'Проверь полномочия на составление протокола и подведомственность.':'По п. 6 ч. 2 ст. 23.3 инспектор это дело не рассматривает. Решение принимает '+esc(owners[r.o].toLowerCase())+'.')+'</p></div>';
  html+='<h3>'+(injury?'Если дело продолжается после расследования':'Основные бланки')+'</h3>';
  if(order){
   refs.add('28.6');refs.add('29.10');
   html+=row('Постановление по делу',prot?'Если лицо оспаривает событие или назначенное наказание, нужен также протокол.':'Если лицо не оспаривает событие и назначенное наказание, протокол об административном правонарушении по ч. 1 ст. 28.6 не требуется.',6);
  }
  if(prot){
   refs.add('28.2');
   if(!order){refs.add('28.3');refs.add('28.8')}
   html+=row('Протокол об административном правонарушении',order?'Приобщи к вынесенному постановлению по ч. 2 ст. 28.6 КоАП РФ.':'При наличии полномочий составь протокол и передай его с материалами по подведомственности. Сверь срок по ст. 28.8.',3);
  }
  html+=measures(r,refs);
  if(alcoholOrRepeat(r))html+='<div class="caseTip">Проверь повторность и признаки преступления. Этот список относится только к административному делу.</div>';
  if(r.a==='12.27')html+='<p>При ДТП сверь также пп. 91–100 Порядка МВД № 264. Материалы зависят от последствий происшествия.</p>';
  html+=more('Дополнительные материалы',row('Объяснения','Для отдельной письменной фиксации объяснений лица, если это необходимо.',4)+row('Показания','При необходимости отдельно зафиксировать сведения потерпевшего или свидетеля.',5)+
   (injury?'':row('Рапорт и/или схема места','Когда нужны дополнительные сведения для разрешения дела. Основание — п. 104 Порядка МВД № 264.',2)));
  html+='<h3>Проверка оформления</h3>'+list(prot,order,injury)+
   more('Основания и образцы','<p>Для обычного порядка. Автофиксация, несовершеннолетние и другие особые случаи требуют отдельной проверки. Памятка не охватывает все материалы дела.</p><div class="docSources">'+[...refs].map(legal).join('')+source(mvd,'Приказ МВД № 264 · пп. 102–106')+'</div>');
  return html+'<p class="caseSmall">Номера образцов соответствуют приложениям к Порядку МВД № 264. Для внешних ссылок нужен интернет.</p>';
 }
 function alcoholOrRepeat(r){return isDui(r)||r.a==='12.7'&&r.p==='4'||r.a==='12.15'&&r.p==='5'||r.a==='12.9'&&r.p==='7'}
 function counter(){
  const n=document.querySelectorAll('.caseCheck input').length;
  if(!n)return;
  $('#caseCount').textContent='Отмечено '+checked.size+' из '+n;
  $('.caseBar i').style.width=(100*checked.size/n)+'%';
 }
 function view(pane){
  const r=chosen;if(!r||r.hidden)return;
  const lane=isLaneCase(r)&&part('3')&&part('4');
  if(!lane)pane='docs';
  show((pane==='docs'?'Бланки · '+title(r):'Встречная полоса · 12.15'),'<div id="casePanel">'+(lane?picks(pane):'')+
     (pane==='map'?mapView(r):pane==='compare'?compare(r):documents(r))+'</div>');
  counter();
 }
 function start(r,pane){if(!r||r.hidden)return;chosen=r;mode='normal';checked=new Set();view(pane)}
 document.addEventListener('change',e=>{
  if(!e.target.matches('#casePanel input[data-ck]'))return;
  const i=+e.target.dataset.ck;if(e.target.checked)checked.add(i);else checked.delete(i);counter()
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.dpsCase){start(rows.find(r=>r.id===d.dpsCase),d.pane);return}
  if(!b.closest('#casePanel'))return;
  if(d.casePane)view(d.casePane);
  if(d.casePart)start(part(d.casePart),'map');
  if(d.docPart)start(part(d.docPart),'docs');
  if(d.caseMode&&mode!==d.caseMode){mode=d.caseMode;checked.clear();view('docs')}
  if(d.caseReset){checked.clear();document.querySelectorAll('.caseCheck input').forEach(i=>i.checked=false);counter()}
 });
 function deepLink(){
  if(location.hash!=='#12.15')return;
  reset(0);query.value='12.15';render();start(part('4'),'map');
  history.replaceState(null,'',location.pathname+location.search)
 }
 window.addEventListener('hashchange',deepLink);
 window.addEventListener('DOMContentLoaded',()=>{
  modal.addEventListener('close',()=>{if(!modal.open){chosen=null;checked=null}});
  deepLink()
 });
})();
