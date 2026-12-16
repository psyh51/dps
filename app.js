'use strict';
const $=s=>document.querySelector(s), {rows,urls,notes}=DATA;
const shapes={
 save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 repeat:'M17 2l4 4-4 4M21 6H8a5 5 0 0 0-5 5m4 11-4-4 4-4M3 18h13a5 5 0 0 0 5-5',
 list:'M4 4h16v16H4z M8 9h8 M8 14h6',
 clip:'M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3 M9 3h6v4H9z M8 12h8 M8 16h6',
 mark:'M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.8L5 21V4.5a1 1 0 0 1 1-1z',
 moon:'M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 printer:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6zM17 11h1',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9v.4',
 x:'M6 6l12 12M6 18 18 6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 link:'M14 4h6v6M20 4l-9 9M10 5H4v15h15v-6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 belt:'M9 6a2.5 2.5 0 1 0 0-.1M5 19v-5q0-5 5-5h4q5 0 5 5v5M3 15l16 5M6 15 20 3',
 id:'M2 5h20v14H2zM14 10h5m-5 4h3M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 16q3-5 6 0',
 car:'M4 10l2-6h12l2 6 2 2v6H2v-6zM4 10h16M5 14h2m10 0h2M5 19v2m14-2v2',
 speed:'M3 18a10 10 0 1 1 18 0H3zM12 14l5-6M6 12l1 1M12 6v1M10 16a2 2 0 1 1 4 0',
 turn:'M6 21v-9q0-6 6-6h8m-4-4 4 4-4 4M13 21v-3q0-4-3-4',
 park:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1M9 17V7h4a3 3 0 0 1 0 6H9',
 alert:'M12 3 2 21h20L12 3Zm0 6v5m0 3v.2',
 book:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 sliders:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
};
const icon=(name,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[name]+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function read(k,d){try{return (function(v){return v==null?d:v})(JSON.parse(localStorage.getItem('dps-'+k)||'null'))}catch(unused){return d}}
function write(k,v){try{localStorage.setItem('dps-'+k,JSON.stringify(v));return true}catch(unused){return false}}
const categories=['Ремни и пассажиры','Документы и ОСАГО','Номера и состояние ТС','Скорость и проезд','Манёвры и разметка','Стоянка и приоритет','Остановка и ДТП'];
const tabNames=['Штрафы','Оформление','Избранное','Повторные'], groupNames=['Все нарушения',...categories], groupIcon=['grid','belt','id','car','speed','turn','park','alert'];
const owners={'И':'Инспектор','Р':'Руководитель','С':'Судья','Р/С':'Руководитель или суд','И*':'Инспектор*'};
const procKeys=[['23.1','23.3'],['25.1','28.2'],['28.6'],['28.8'],['27.12'],['27.13'],['4.6','plenum'],['30.3','32.2']];
const tags=['компетенция судья кто рассматривает полномочия','права объяснения ходатайство протокол','протокол на месте несогласие оспаривает','куда материалы сроки направление','опьянение понятые отстранение водитель','эвакуация задержание штрафстоянка эвакуатор','повторно повторное повторность','скидка оплата жалоба обжалование срок штраф'];
const proc=notes[7].map(([t,d],j)=>({id:'p'+j,t:t.split('•')[0].replace(/^\d+\s+/,'').trim(),d,keys:procKeys[j],x:tags[j]}));
Object.assign(urls,{
 uk264:'https://www.consultant.ru/document/Cons_doc_LAW_10699/b729b65a24b312d2cbee8543a8afdfb15ebb4046/',
 uk86:'https://www.consultant.ru/document/cons_doc_LAW_10699/f7d0d38602c1f14284898669538471d7f6b49af5/',
 uk104:'https://www.consultant.ru/document/cons_doc_LAW_10699/f22429461fc4befb140b98a33cf3521eea282f7d/',
 plenum:'https://www.consultant.ru/document/cons_doc_LAW_82656/'
});
const deadlines=proc[6];
deadlines.t='Как считать срок повторности';
deadlines.d='Проверь, вступило ли постановление в силу и когда его исполнили. По общему правилу человек считается наказанным со дня вступления постановления в силу до истечения года со дня окончания исполнения. При штрафе с лишением проверь оба наказания. Исключения указаны в ч. 2 и 3 ст. 4.6 КоАП РФ.';
deadlines.keys=['4.6','plenum','crim','uk2','uk3'];
const duiTags='повторно опьянение алкоголь отказ медосвидетельствование пьяный нетрезвый пьянка водитель управление 12.8 12.26';
const criminal=[
 {id:'uk-264-1-1',num:'264.1',p:'1',keys:['crim'],x:duiTags,
 t:'Повторное вождение в состоянии опьянения',
 d:'Водитель управлял механическим ТС в состоянии опьянения. На дату поездки он ещё считался наказанным по ч. 1 или 3 ст. 12.8 либо по ст. 12.26 КоАП РФ.',
 check:'Проверь срок по ст. 4.6 КоАП РФ и основания для ч. 2 ст. 264.1. Одной передачи руля по ч. 2 ст. 12.8 недостаточно. Часть 4 ст. 12.8 утратила силу.',
 refs:['12.8','12.26','4.6','plenum'],
 costs:['Штраф 200 000–300 000 ₽ либо доход за 1–2 года','Обязательные работы до 480 часов','Принудительные работы до 2 лет','Лишение свободы до 2 лет'],ban:3},
 {id:'uk-264-1-2',num:'264.1',p:'2',keys:['crim'],x:duiTags,
 t:'Нетрезвое вождение при судимости',
 d:'Водитель управлял механическим ТС в состоянии опьянения. На эту дату судимость по ст. 264.1 или за совершённое в опьянении преступление по ч. 2, 4 или 6 ст. 264 УК РФ ещё не погашена и не снята.',
 check:'Проверь приговор и срок судимости. Если одновременно есть основания по обеим частям ст. 264.1, применяется ч. 2.',
 refs:['uk264','uk86','plenum'],
 costs:['Штраф 300 000–500 000 ₽ либо доход за 2–3 года','Исправительные работы до 2 лет','Ограничение свободы до 3 лет','Принудительные работы до 3 лет','Лишение свободы до 3 лет'],ban:6},
 {id:'uk-264-2',num:'264.2',keys:['uk2','12.9','12.15','plenum'],x:'повтор скорость встречная полоса обгон лишение',
 t:'Превышение более чем на 60 км/ч или выезд на встречную',
 d:'Новое нарушение по ч. 4 или 5 ст. 12.9 либо ч. 4 ст. 12.15. Для ч. 1 ст. 264.2 проверь, что водитель ещё считается наказанным и лишён права управления за ч. 7 ст. 12.9 или ч. 5 ст. 12.15. Для ч. 2 нужна действующая судимость по ст. 264.2. Автоматическая фиксация исключается, в том числе по предыдущим нарушениям, на которых основана квалификация.'},
 {id:'uk-264-3',num:'264.3',keys:['uk3','12.7','uk264'],x:'повтор вождение лишен лишение без прав',
 t:'Вождение в период лишения права управления',
 d:'Водитель за рулём в период лишения. Для ч. 1 ст. 264.3 проверь, считается ли он ещё наказанным по ч. 4 ст. 12.7 КоАП РФ. Для ч. 2 нужна действующая судимость по ст. 264.3 либо по п. «в» ч. 2, 4 или 6 ст. 264 УК РФ.'}
];
const repeatRows=rows.filter(r=>/повтор/i.test(r.t+' '+r.d));
const repeatItems=[...criminal.slice(0,2),deadlines,...repeatRows,...criminal.slice(2)];
proc.splice(1,0,...extraProc);
const allItems=[...rows,...proc,...criminal];
syncDps(calendarDay());
const isDui=r=>r.a==='12.26'||(r.a==='12.8'&&r.p!=='2');
function repeatButton(){
 return '<button class="repeatJump" data-repeat="yes">'+icon('repeat',17)+'Повторно? См. ст. 264.1 УК РФ</button>'
}
function duiCard(r){
 const penalty='<details><summary>Наказание и конфискация</summary><p>Варианты основного наказания</p><ul>'+r.costs.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul><p>В каждом случае дополнительно запрещается занимать определённые должности или заниматься определённой деятельностью на срок до '+r.ban+' лет.</p><p>ТС, которое принадлежит обвиняемому и использовалось им при совершении преступления, подлежит конфискации по решению суда.</p><div class="action">'+link('uk104','УК РФ · ст. 104.1')+'</div></details>';
 return '<article class="item proc dui"><div class="prhead">'+link('crim','УК РФ · 264.1 ч. '+r.p)+star(r)+'</div>'+heading(r,'h3')+'<p>'+esc(r.d)+'</p>'+newNote(r)+'<p class="med">Учитывается и отказ водителя от медосвидетельствования по законному требованию. Одного отказа от проверки на месте недостаточно.</p><details><summary>Что проверить</summary><p>'+esc(r.check)+'</p><div class="action">'+[...new Set([...r.refs,'uk264','27.12'])].map(k=>link(k)).join('')+'</div></details>'+penalty+'</article>';
}
const query=$('#query'),cat=$('#category'),who=$('#who'),modal=$('#modal');
let tab=0,group=-1,saved=new Set(read('saved',[])),timer;
function toast(msg){const n=$('#notice');n.textContent=msg;n.hidden=false;clearTimeout(timer);timer=setTimeout(()=>n.hidden=true,1700)}
function setTheme(){const dark=document.documentElement.dataset.theme==='dark';$('#theme').innerHTML=icon(dark?'sun':'moon',21);$('#theme').setAttribute('aria-pressed',String(dark));document.querySelector('meta[name=theme-color]').content=dark?'#172338':'#ffffff'}
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('dps-theme',t)}catch(unused){}setTheme()};setTheme();
for(const [el,name] of Object.entries({lens:'search',filterIcon:'sliders',mobileIcon:'grid',print:'printer',help:'info',updates:'repeat',clear:'x',close:'x'}))$('#'+el).innerHTML=icon(name,el==='lens'?23:el==='filterIcon'?18:21);
$('#tabs').innerHTML=[0,3,1,2].map(i=>'<button data-tab="'+i+'">'+icon(['list','clip','mark','repeat'][i],19)+tabNames[i]+'</button>').join('');
$('#cats').innerHTML=groupNames.map((t,i)=>'<button class="asideBtn" data-group="'+(i-1)+'">'+icon(groupIcon[i],19)+t+'<span>'+rows.filter(r=>!r.hidden&&(!i||r.k===i-1)).length+'</span></button>').join('');
cat.innerHTML=groupNames.map((t,i)=>'<option value="'+(i-1)+'">'+(i?t:'Все категории')+'</option>').join('');
$('#who option').textContent='Полномочия';
$('#sources').innerHTML=icon('book',19)+'Статьи и источники';
const label=k=>offlineNames[k]||({uk264:'УК РФ 264',uk86:'УК РФ 86',uk104:'УК РФ 104.1',plenum:'Пленум ВС РФ № 25',pdd:'ПДД • п. 2',pdd22:'ПДД • п. 22',pdd1b:'ПДД • п. 1',pdd6:'ПДД • п. 6',pdd12:'ПДД • п. 12',pdd14:'ПДД • п. 14',uk2:'УК РФ 264.2',uk3:'УК РФ 264.3',crim:'УК РФ 264.1',case:'Обзор ВС РФ № 3 (2026), п. 42',cam:'Пленум ВС РФ № 20, раздел II',g12:'Глава 12 КоАП РФ',check:'КоАП РФ'}[k]||'Ст. '+k);
function link(k,text,cls='artLink'){
 const caption=text||label(k);
 if(!urls[k])return esc(caption);
 if(cls!=='artLink')return outlet(k,caption,cls);
 return '<span class="duo"><button class="artLink" aria-label="Офлайн · '+esc(caption)+'" data-ref="'+esc(k)+'">'+esc(caption)+'</button>'+outlet(k,caption,'webJump')+'</span>';
}
function star(r){const on=saved.has(r.id);return '<button class="square star '+(on?'on':'')+'" data-save="'+r.id+'" aria-label="'+(on?'Убрать из избранного':'В избранное')+' — '+esc(r.t)+'" aria-pressed="'+on+'">'+icon('mark',21)+'</button>'}
function format(s){
 return esc(s.replace('Пред.','Предупреждение').replace(/^ЛП/,'Лишение').replace(/ЛП/g,'лишение').replace(/ОР/g,'обяз. работы')
 .replace(/^(\d[\d –]*\d|\d)(?= или | \+ |$)/,'$1 ₽').replace(/(или \d+(?: \d{3})?)(?=\*?$)/,'$1 ₽').replace(/(\d) (\d{3})/g,'$1 $2').replace(/ ₽/g,' ₽'))
}
const norm=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/(\d),(?=\d)/g,'$1.').replace(/(^|\s)(12\.(?:8|15|26)|264\.1)\.(\d)(?=\s|$)/g,'$1$2 ч. $3').replace(/(?:товтор|повтор)[а-я]*/g,'повтор').replace(/(?:бух(?:о[йе]|ие|ая|им|их|ую)|пьян(?:ый|ые|ая|ого|ых|ым|ка|ку|ке)?|нетрезв[а-я]*|опьянен[а-я]*)/g,(m,i,s)=>i&&/[а-я]/.test(s[i-1])?m:'опьянен').replace(/[«»,;:()\-–/]/g,' ').replace(/\s+/g,' ').trim();
const norms={'ремни':'рем','ремень':'рем','тонир':'тонир','тонировка':'тонир','страховка':'страхов','парковка':'парков','лишение':'лишен','права':'прав','дети':'дет','ребенок':'ребен','пешеход':'пешеход','остановка':'останов','алкоголь':'алкогол','скорость':'скорост','повторно':'повтор','встречка':'встреч','шлем':'шлем','освидетельствование':'освидетельств','отказ':'отказ','задержание':'задержан','обгон':'обгон','пьянка':'опьянен','протокол':'протокол','отстранение':'отстранен'};
function matches(r,q){
 if(!q)return true;
 if(/^(?:пдд|пункт|п\.|раздел)/.test(q))return false;
 const bySign=signMatch(r,q);if(bySign!==null)return bySign;
 const keylist=r.num?[r.num]:r.a?[r.a]:r===deadlines?['4.6']:r.keys;
 const part=q.match(/(?:^|\s)ч(?:асть)?\.?\s*(\d+(?:\.\d+)?)/);
 const prior=r.num==='264.1'&&/(?:^|\s)12\.(?:8|26)(?=\s|$)/.test(q);
 if(prior&&part&&q.includes('12.8')&&part[1]==='2')return false;
 if(part&&!prior&&(r.a||r.p)&&r.p!==part[1])return false;
 let clean=q.replace(/(?:^|\s)ч(?:асть)?\.?\s*\d+(?:\.\d+)?/g,' ').replace(/(?:^|\s)(?:статья|ст\.?|коап|ук|рф)(?=\s|\d|$)/g,' ').trim();
 if(clean==='736'||clean==='14'||clean==='27'){
  return keylist.includes(clean==='736'?'msg736':clean==='14'?'order14':'law27');
 }
 const art=clean.match(/^(\d{1,3}\.\d+(?:\.\d+)?)(?:\s+(\d+(?:\.\d+)?))?$/);
 if(art){
  if(tab===3&&prior){
   const prevPart=(part&&part[1])||art[2];
   return !prevPart||(art[1]==='12.8'?['1','3']:['1','2']).includes(prevPart)
  }
  return keylist.includes(art[1])&&(!art[2]||r.p===art[2])
 }
 const words=norm([r.t,r.d,r.x,caseTerms(r),r.s||'',signTerms(r),(r.costs&&r.costs.join(' '))||'',...keylist].join(' '));
 return clean.split(' ').every(t=>words.includes(norms[t]||t)||words.replace(/ /g,'').includes(t));
}
function fine(r){
 const value=format(r.s);
 const ref=r.a+(r.p?' ч. '+r.p:'');
 let desc=r.d;
 if((r.a==='12.9'&&Number(r.p)<=5)||r.d===r.t+'.')desc='';
 if(isDui(r))desc+=(desc?' ':'')+'Применяется при отсутствии признаков преступления.';
 if(!r.replaced&&['1-5','1-6','1-7'].includes(r.id))desc+=' За то же нарушение в течение 24 часов с первого выявления повторно не привлекают.';
 if(!r.replaced&&r.id==='1-2')desc+=' Само непредъявление действующего е-ОСАГО под эту часть не подпадает.';
 if(cameraFine(r))desc+=(desc?' ':'')+cameraFine(r);
 const badge=r.s.includes('*')?'<span>Штраф, только если арест неприменим.</span>':'';
 return '<article class="item"><div class="norm">'+link(r.a,ref)+'</div><div class="info">'+illustratedTitle(r)+(desc?'<p>'+esc(desc)+'</p>':'')+(badge?'<p>'+badge+'</p>':'')+newNote(r)+(isDui(r)?repeatButton():'')+caseTools(r)+'</div><div class="money"><span class="cost '+(value.length>17?'long':'')+'">'+value+'</span>'+payLine(r)+'<button class="owner" data-owner="'+r.o+'">'+ownerText(r.o)+'</button></div>'+star(r)+'</article>'
}
function procedure(r){if(sectionFor(r))return procedureCard(r,false);if(r.costs)return duiCard(r);return '<article class="item proc"><div class="prhead">'+heading(r,'h3')+(r.external?'':star(r))+'</div><div class="action">'+r.keys.map(k=>link(k)).join('')+'</div><p>'+esc(r.d)+'</p>'+newNote(r)+(r===deadlines&&tab!==3?repeatButton():'')+'</article>'}
function render(){
 const q=/^(пдд|пункт|п\.|раздел)/i.test(query.value.trim())?query.value.trim().toLowerCase().replace(/,/g,'.'):norm(query.value);$('#clear').hidden=!query.value;
 $('#side').hidden=tab!==0;$('.mobile').hidden=tab!==0;
 $('.layout').classList.toggle('wide',tab!==0);$('#whoBox').hidden=tab!==0;
 $('#pageTitle').textContent=tab===0?'Штрафы ГИБДД':tabNames[tab];
 $('#subtitle time').dateTime=edition.issued;
 $('#subtitle time').textContent=dmy(edition.issued);
 $('#updates').classList.toggle('aged',!!releaseStatus());
 $('footer').firstChild.nodeValue='База № '+edition.revision+' · '+dmy(edition.issued);
 const banner=$('#atlasWarning');
 if(banner)banner.hidden=calendarDay()<'2027-03-01';
 query.placeholder=['Статья, знак, разметка или ПДД','Статья или процедура','Поиск в избранном','264.1, отказ, встречка'][tab];
 document.querySelectorAll('[data-tab]').forEach(x=>{x.classList.toggle('active',+x.dataset.tab===tab);x.setAttribute('aria-pressed',String(+x.dataset.tab===tab))});
 document.querySelectorAll('[data-group]').forEach(x=>{x.classList.toggle('active',+x.dataset.group===group);x.setAttribute('aria-pressed',String(+x.dataset.group===group))});
 cat.value=group;
 let raw=tab===0?rows.filter(r=>(group<0||group===r.k)&&(!who.value||r.o.replace('*','')===who.value)):tab===1?proc:tab===3?repeatItems:allItems.filter(r=>saved.has(r.id));
 if(tab===1&&procFilter&&!q)raw=raw.filter(r=>sectionFor(r).id===procFilter);
 if(tab===0&&browseTopic)raw=raw.filter(r=>guideTopic(r)&&guideTopic(r).id===browseTopic);
 if(q&&tab===0&&group===-1&&!who.value&&!browseTopic){
  raw=q.includes('повтор')?[...repeatItems,...allItems.filter(r=>!repeatItems.includes(r))]:raw.concat(criminal,proc);
 }
 if(tab===1&&q)raw=raw.concat(criminal);
 const items=raw.filter(r=>!r.hidden&&matches(r,q));
 if(tab===0&&q==='опьянен'){
  const rank=r=>r.id==='6-4'?0:r.num==='264.1'?1:isDui(r)?2:3;
  items.sort((a,b)=>rank(a)-rank(b));
 }
 const bare=q.replace(/^(?:статья|ст\.?)\s*/,'').trim();
 if(tab===0&&group<0&&!who.value&&items.length===0&&Object.prototype.hasOwnProperty.call(urls,bare)&&/^\d/.test(bare)){
 const tip={'23.79':'Передача полномочий региону','3.4':'Предупреждение','12.21':'Правила перевозки грузов и буксировки'};
 if(tip[bare])items.push({id:'xref-'+bare,keys:[bare],d:brief[bare]||'Открой справку по номеру статьи.',t:tip[bare],external:true})
 }
 $('#resultsTitle').textContent=q?'Результаты поиска':tab===0?groupNames[group+1]:tab===1?'Порядок действий':tab===3?'Повторные нарушения':'Сохранённые статьи';
 $('#total').textContent=items.length;
 const helper=$('#helper');helper.innerHTML='<span>Номер · офлайн &nbsp; ↗ · сайт</span><button data-legend="yes" class="legendBtn"><span class="swatches" aria-hidden="true"></span>Цвета</button>';
 renderTools(q);
 if(tab===0&&(group>=0||who.value)&&/повтор|264\.1/.test(q))helper.innerHTML='<button data-repeat="yes">'+icon('repeat',17)+'Все повторные нарушения и ст. 264.1 УК РФ</button>';
 if(items.length)$('#list').innerHTML=items.map(r=>r.a?fine(r):procedure(r)).join('');
 else if(!$('#matchSymbols').hidden){$('#list').innerHTML=''}
 else {
 const empty=tab===2&&!saved.size;
 $('#list').innerHTML='<div class="empty">'+icon(empty?'mark':'search',32)+'<h3>'+(empty?'Здесь будут избранные статьи':'Совпадений нет')+'</h3><p>'+(empty?'Нажми на закладку рядом с нужной статьёй. Избранное хранится на этом телефоне.':'Проверь номер статьи или попробуй другое слово.')+'</p><button class="cta" id="reset">'+(empty?'К штрафам':'Сбросить поиск и фильтры')+'</button></div>';
 $('#reset').onclick=()=>reset(empty?0:tab)
 }
}
function reset(n){
 tab=n;group=-1;who.value='';query.value='';browseTopic='';procFilter='';render();window.scrollTo(0,0)}
function show(t,s){$('#modalHead').textContent=t;$('#details').innerHTML=s;if(!modal.open)modal.showModal();modal.scrollTop=0}
function noteView(k){
 const all=notes.slice(0,7).map((arr,i)=>(k!==-1&&i!==k)?'':'<h3>'+categories[i]+'</h3>'+arr.map(([h,d,key])=>'<div class="entry"><b>'+esc(h)+'</b><p>'+esc(d)+'</p>'+notePay(h,d)+link(key,null,'noteLink')+(key==='pdd1b'?' · '+link('pdd14',null,'noteLink'):key==='case'?' · '+link('pdd',null,'noteLink'):'')+'</div>').join('')).join('');
 show('Примечания',all)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(guideClick(b))return;
 if(d.repeat){reset(3);return}
 if(d.tab!==undefined){reset(+d.tab);return}
 if(d.group!==undefined){browseTopic='';group=+d.group;query.value='';render();window.scrollTo(0,0);return}
 if(d.save){
 const id=d.save,was=saved.has(id);
 if(was)saved.delete(id);else saved.add(id);
 const ok=write('saved',[...saved]);toast(!ok?'Избранное доступно до закрытия страницы':was?'Убрано из избранного':'Сохранено в избранном');
 if(tab===2)render();else{b.outerHTML=star(allItems.find(r=>r.id===id))}
 return}
 if(d.legend){legend();return}
 if(d.index){sources();return} if(d.notes){let a=[...new Set(rows.filter(r=>!r.hidden&&matches(r,norm(query.value))).map(r=>r.k))];noteView(group>=0?group:a.length===1?a[0]:-1);return}
 if(d.owner)show('Кто рассматривает дело','<p>'+notes[7][0][1]+'</p><div class="action">'+link('23.3')+link('23.1')+'</div>'+(d.owner==='И*'?'<p>'+notes[5][2][1]+'</p>'+link('23.79'):''))
});
$('#home').onclick=()=>reset(0);cat.onchange=()=>{browseTopic='';group=+cat.value;render()};who.onchange=render;
query.oninput=()=>{browseTopic='';procFilter='';render()};query.onkeydown=e=>{if(e.key==='Enter')query.blur()};$('#clear').onclick=e=>{e.preventDefault();query.value='';render();query.focus()};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&document.activeElement!==query&&!e.metaKey&&!e.ctrlKey){e.preventDefault();query.focus()}});
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){const t=modal.getBoundingClientRect();if(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)modal.close()}};
$('#print').onclick=libraryMenu;
function sources(){show('Статьи и источники','<p>Нажимай номер для просмотра справки. Стрелка ↗ открывает в браузере КонсультантПлюс. К некоторым документам доступ ограничен расписанием.</p>'+link('check',null,'modalLink')+link('g12',null,'modalLink')+'<h3>КоАП РФ</h3><div class="action">'+Object.keys(urls).filter(k=>/^\d/.test(k)).sort((a,b)=>a.localeCompare(b,'ru',{numeric:true})).map(k=>link(k)).join('')+'</div><h3>УК РФ</h3><div class="action">'+['uk86','uk104','uk264','crim','uk2','uk3'].map(k=>link(k)).join('')+'</div><h3>ПДД и судебная практика</h3>'+link('plenum',null,'modalLink')+['pdd1b','pdd','pdd3','pdd6','pdd8','pdd12','pdd14','pdd19','pdd22','case','cam'].map(k=>link(k,({pdd3:'ПДД • п. 3',pdd8:'ПДД • п. 8',pdd19:'ПДД • п. 19'})[k]||label(k),'modalLink')).join(''))}
$('#sources').onclick=sources;
$('#help').onclick=webHelp;
render();
