'use strict';
// Visual index. IDs are the same stable identifiers as bookmarks and signed updates.
const guidePaths={
 next:'M9 5l7 7-7 7',
 shield:'M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5z M8.5 12l2.4 2.4 4.8-5.3',
 folder:'M2 7V5a1 1 0 0 1 1-1h6l2 3h10v12H2zM2 10h19M6 14h6',
 hand:'M6 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v5l1-1q3-2 3 1l-4 7q-2 3-6 3H9q-3 0-5-4l-2-5q0-3 3-1l1 2z',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 file:'M5 2h10l4 4v16H5zM14 2v5h5M8 11h8m-8 4h8m-8 4h4',
 verify:'M3 3h14v9M3 3v18h9M7 8h6M7 12h3M14 17l2 2 5-6',
 helmet:'M3 16v-4a9 9 0 0 1 18 0v2h-9l2 3h6v3H9q-6 0-6-4ZM13 10h7M7 15h1',
 phone:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM10 5h4m-3 14h2',
 people:'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 20q0-6 6-6t6 6M16 5a4 4 0 0 1 0 7m1 3q5 0 5 5',
 child:'M14 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M4 5l1 10q0 4 5 4h9M9 10l2 5h6l4 6M5 12l12-3',
 walk:'M16 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 8l-3 6-5 7m5-7 5 3 2 5M5 13l3-4 6-1 3 5h3',
 bike:'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0M23 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 16l5-8h6l-4 8H5m7 0L9 6H7m12 10-4-12h3',
 wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M3 10q9-4 18 0M3 12q8 1 8 10m10-10q-8 1-8 10M11 12h2',
 plate:'M2 6H22V18H2zM17 6v12M5 10v4m3-4h2v4H8zm5 0h1v4',
 repair:'M20 3l-5 5 2 2 5-4a6 6 0 0 1-8 8l-7 7a3 3 0 0 1-4-4l7-7A6 6 0 0 1 20 3Z',
 glass:'M3 5q9-2 18 0l1 12q-10-2-20 0zM9 7l-4 6m9-6-4 6m9-6-4 6',
 lamp:'M14 5q8 1 8 7t-8 7q-4-7 0-14M10 6 3 8m6 2-7 2m7 2-7 2m8 2-7 2',
 merge:'M5 21V4m-3 3 3-3 3 3M19 21v-4q0-4-6-7l-2-2m0 5V8h5',
 uturn:'M19 21V9A6 6 0 0 0 7 9v8m-5-5 5 5 5-5',
 lane:'M4 22 8 2m12 20L16 2M12 3v3m0 5v3m0 5v2',
 box:'M2 7 12 2 22 7v11l-10 4-10-4zM2 7l10 5 10-5m-10 5v10M7 4.5l10 5V14',
 alertCar:'M6 17l1-7q1-3 5-3t5 3l1 7M3 17h18v4H3zM12 2v2m-9 1 2 2m16-2-2 2M10 13l.5-2',
 bus:'M5 3h14q2 0 2 3v12H3V6q0-3 2-3M3 12h18M7 15h1m8 0h1M5 18v3m14-3v3',
 stop:'M16 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0M14 13l7 7M8 8h4',
 drink:'M5 3h14l-2 8q-1 4-5 4t-5-4zM7 9h10M12 15v6M7 21h10M3 21 21 3',
 aid:'M2 7h20v14H2zM8 7V3h8v4M9 14h6m-3-3v6',
 crash:'M2 19V9l3 2 2-6 4 4 2-7 3 7 5-2-2 6 3 4-7 1M9 11v4m0 3v.2',
 rails:'M5 4q7-3 14 0v14H5zM6 7h12M6 12h12M8 15h1m6 0h1M8 18l-3 4m11-4 3 4',
 speech:'M3 4h18v13H9l-5 4v-4H3zM7 9h10M7 13h6'
};
const guideTopics=[
 ['belt','Ремни','0-1'],['helmet','Мотошлем','0-2'],['phone','Телефон','0-3'],['people','Пассажиры','0-4'],['child','Дети','0-5'],
 ['walk','Пешеходы','0-7 0-8 0-11'],['bike','Велосипеды','0-9 0-10'],['file','Документы','1-1 1-2 1-3 2-11'],['shield','ОСАГО','1-5 1-6 1-7'],
 ['wheel','Без права','1-9 1-10 1-11 1-12'],['id','Регистрация','2-1 2-2'],['plate','Номера','2-3 2-4 2-5 2-6 2-7 2-8'],
 ['repair','Неисправности','2-10 2-12'],['glass','Тонировка','2-13'],['lamp','Свет','2-14'],['speed','Скорость','3-1 3-2 3-3 3-4 3-5 3-6'],
 ['signal','Светофор','3-8 3-9 3-10'],['merge','Перекрёсток','3-11 3-12'],['rails','Переезд','3-14 3-15 3-16'],
 ['turn','Манёвры','4-1 4-2 4-3 4-4 4-5'],['lane','Полосы','4-7 4-8 4-9 4-10 4-11'],['uturn','Знаки и разметка','4-13 4-14 4-15 4-16'],
 ['box','Груз и буксировка','cargo'],['park','Парковка','5-1 5-2 5-3 5-4 5-5 5-6 5-7'],['car','Жилая зона','5-9'],
 ['bus','Маршрутные ТС','5-10 5-11'],['alertCar','Спецтранспорт','5-12 5-13'],['stop','Остановка ТС','6-1 6-2'],
 ['drink','Опьянение','6-4 6-5 6-7 6-12'],['aid','Отказ от медосвидетельствования','6-6 6-8'],['crash','ДТП','6-10 6-11 6-13 6-14']
].map(v=>({id:v[0],name:v[1],ids:v[2].split(' ')}));
// Multiple signs can illustrate one situation. They do not determine the charge.
const signsByCard={};
function signsFor(ids,numbers){ids.split(' ').forEach(id=>signsByCard[id]=numbers.split(' '))}
signsFor('0-7 5-3','5.19.1 5.19.2');
signsFor('3-1 3-2 3-3 3-4 3-5 3-6','3.24');
signsFor('3-9','6.16');
signsFor('0-8','3.10');
signsFor('0-9','3.9 4.5.2 4.5.4 4.5.5');
signsFor('3-11','1.35');
signsFor('5-11','5.16 5.17');
signsFor('2-14','3.26');
signsFor('4-9','4.2.1 4.2.2 4.2.3');
signsFor('3-12','2.4 2.1');
signsFor('3-14 3-15 3-16','1.1 1.2 1.3.1 1.3.2 2.5');
signsFor('4-5','5.1');
signsFor('4-8','4.5.1 4.4.1');
signsFor('4-10 4-11','3.20 3.22 3.1');
signsFor('4-13','3.18.1 3.2 4.1.1 3.1 2.5');
signsFor('4-14','3.18.2 3.19 4.1.1 4.1.2 4.1.4 5.15.1 5.15.2 6.3.1');
signsFor('4-15 4-16','3.1 5.5 5.7.1 5.7.2');
signsFor('5-2','8.17 6.4');
signsFor('5-4','5.16 5.17 5.18');
signsFor('5-7','3.27 3.28 3.29 3.30 8.24');
signsFor('5-9','5.21');
signsFor('5-10','5.14.1 5.11.1');
signsFor('p5','8.24 3.27 3.28 3.29 3.30');
function guideIcon(type,size){
 if(type==='signal')return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 32 40"><rect x="6" y="1" width="20" height="38" rx="6" fill="#222832" stroke="#828991"/><circle cx="16" cy="9" r="5" fill="#ff514c"/><circle cx="16" cy="20" r="4" fill="#8f7541"/><circle cx="16" cy="31" r="4" fill="#307565"/></svg>';
 if(!guidePaths[type])return icon(type,size);
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+guidePaths[type]+'"/></svg>';
}
function guideTopic(r){return guideTopics.find(t=>t.ids.indexOf(r.id)!==-1)}
function cardSigns(r){return (!r.replaced&&signsByCard[r.id])||[]}
const roadObjects=Object.assign({},trafficSigns,markings,gostSigns);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function cardMarks(r){return (!r.replaced&&marksByCard[r.id])||[]}
function picturesFor(r){return cardSigns(r).concat(cardMarks(r))}
function symbolName(n){return (roadObjects[n].gost?'ГОСТ · ':roadObjects[n].mark?'Разметка ':n.indexOf('8.')===0?'Табличка ':'Знак ')+roadObjects[n].code}
function visualNumbers(q){
 const m=q.match(/^(?:(?:дорожн(?:ый|ая)\s+)?(разметка|знак|табличка|гост ·|гост)\s*)?№?\s*(\d+\.\d+(?:\.\d+){0,2})$/);
 if(!m)return [];
 const out=[];
 if(m[1]!=='разметка'&&(own(trafficSigns,m[2])||own(gostSigns,m[2]))&&(m[1]!=='табличка'||m[2].indexOf('8.')===0))out.push(m[2]);
 if((!m[1]||m[1]==='разметка')&&own(markings,'m'+m[2]))out.push('m'+m[2]);
 return out;
}
function signMatch(r,q){
 const keys=visualNumbers(q);
 if(keys.length&&!(q==='4.6'&&r===deadlines))return keys.some(n=>picturesFor(r).includes(n));
 if(/^(?:дорожн(?:ый|ая)\s+)?(?:разметка|знак|табличка|гост ·|гост)\s*№?\s*\d+\.\d+(?:\.\d+){0,2}$/.test(q))return false;
 return null;
}
function signTerms(r){
 return picturesFor(r).map(n=>{
  const o=roadObjects[n];
  return [symbolName(n),o.title,o.short||'',o.tags].join(' ');
 }).join(' ');
}
function signButton(n,extra){
 const s=roadObjects[n];
 return '<button class="exampleSign" data-road="'+n+'" aria-label="'+symbolName(n)+' · '+esc(s.title)+'" title="'+symbolName(n)+' · '+esc(s.title)+'">'+signImage(n)+(extra?'<span>'+s.code+'</span>':'')+'</button>';
}
function namedPicture(q,keys){
 if(!q)return '';
 const numbers=visualNumbers(q);
 if(numbers.length)return keys.find(n=>numbers.includes(n))||'';
 const wanted=q.replace(/^(?:дорожн(?:ый|ая)\s+)?(?:разметка|знак|табличка|гост ·|гост)\s+/,'');
 return keys.find(n=>{
  const o=roadObjects[n];
  return norm(o.title)===wanted||norm(o.short||'')===wanted||(' '+norm(o.tags)+' ').includes(' '+wanted+' ');
 })||'';
}
const defaultPairs={
 '3-9':['6.16','m1.12'],'4-13':['3.18.1','m1.11'],'4-14':['3.18.2','3.19'],
 '4-15':['3.1','5.5'],'4-16':['3.1','5.5'],'5-2':['6.4','8.17'],'5-7':['3.27','3.28'],
 '4-8':['4.5.1','4.4.1'],'5-10':['5.14.1','m1.23.1'],'5-4':['5.16','5.18']
};
function illustratedTitle(r,chosen){
 const topic=guideTopic(r),keys=picturesFor(r);
 const selected=chosen&&keys.includes(chosen)?chosen:namedPicture(norm(query.value),keys);
 // Avoid showing the example speed limit as the amount of speeding.
 let shown=selected?[selected]:keys.length&&keys[0]!=='3.24'?(defaultPairs[r.id]||keys.slice(0,1)):[];
 if(!selected&&['0-8','0-9'].includes(r.id))shown=[];
 const picture=shown.length?'<span class="examplePair">'+shown.map(n=>signButton(n,false)).join('')+'</span>':
  topic?'<button class="topicPicture" data-browse="'+topic.id+'" aria-label="Похожие карточки · '+esc(topic.name)+'">'+guideIcon(topic.id,24)+'</button>':'';
 return '<div class="illustratedTitle">'+picture+heading(r,'h3')+'</div>';
}
let browseTopic='';
const atlasState={mode:'signs',term:'',group:'',list:false};
let atlasTrail=[],localContext=null;
const atlasModes={signs:'Знаки',markings:'Разметка',rules:'ПДД',topics:'Темы'};
const gostLink='https://protect.gost.ru/gost/details/39b75217-29bd-492b-94f4-c0dccb72b299';
const atlasKinds={signs:{...trafficSigns,...gostSigns},markings:markings,rules:pddChapters};
const roadNo=s=>s.replace(/(\d)\((\d+)\)/g,'$1.$2').toLowerCase().replace(/ё/g,'е').replace(/,(?=\d)/g,'.').replace(/\s*\.\s*/g,'.').replace(/^(?:дорожн\S*\s+)?(?:гост(?: ·)?|знак(?:и)?|разметка|табличка|пдд(?: рф)?|пункт|п\.|раздел)\s*/,'').replace(/^(?:пункт|п\.)\s*/,'').replace(/^№\s*/,'').trim();
const former={'8.23':'6.22','5.33.1':'5.39','5.34.1':'5.40'};
function atlasFits(s,q){
 const hay=norm(s.replace(/[–—-]/g,' '));
 return norm(q).split(' ').every(w=>!w||w==='и'||hay.includes(w)||w.length>=6&&hay.includes(w.replace(/(?:ому|ого|ыми|ами|ая|ые|ой|ий|ое|ую|ов|ия|ам|ом|ых|ев|ы|а|у|е)$/,'')));
}
function atlasFind(mode,text,group=''){
 const query=roadNo(text),obj=atlasKinds[mode],keys=Object.keys(obj).filter(k=>!group||(group==='std'?obj[k].gost:!obj[k].gost&&obj[k].code.startsWith(group+'.')));
 if(!query)return keys.filter(k=>mode!=='signs'||group==='std'||!obj[k].gost);
 if(mode==='rules'){
  return keys.filter(k=>query===k||Object.keys(pddPoints).some(n=>n.split('.')[0]===k&&pointFits(n,query))||(!/^\d/.test(query)&&atlasFits(obj[k].title+' '+obj[k].hint,query)));
 }
 if(/^\d[.\d]*$/.test(query)){
  const exact=(mode==='markings'?'m':'')+query;
  if(keys.includes(exact))return [exact];
  if(mode==='signs'&&keys.includes(former[query]))return [former[query]];
  return keys.filter(k=>obj[k].code.startsWith(query.replace(/\.$/,'')+'.')||!query.includes('.')&&query.length>=3&&obj[k].code.replace(/\./g,'')===query);
 }
 const matched=keys.filter(k=>atlasFits([obj[k].title,obj[k].short||'',obj[k].tags].join(' '),query));
 return matched.sort((a,b)=>Number(norm(obj[b].title)===query)-Number(norm(obj[a].title)===query));
}
function pointFits(n,q){return q===n||q===roadNo(n)||!/^\d/.test(q)&&atlasFits(pddPoints[n][0],q)}
function pointNumber(s){return Object.keys(pddPoints).find(n=>roadNo(n)===s)}
function atlasDisplay(k){
 const a=roadObjects[k];
 return a.short&&!a.mark?a.short:a.title;
}
function atlasItem(k){
 const n=roadObjects[k];
 return '<button class="atlasRow" data-road="'+k+'">'+signImage(k)+'<span><small>'+symbolName(k)+'</small>'+esc(atlasDisplay(k))+'</span>'+guideIcon('next',16)+'</button>';
}
function atlasRuleRow(i,n=''){
 return '<button class="atlasRow" data-rule="'+i+'" data-point="'+n+'"><b class="atlasNum">'+i+'</b><span><small>ПДД · '+(n?'п. '+n:'раздел '+i)+'</small>'+esc(n?pddPoints[n][0]:pddChapters[i].title)+'</span>'+guideIcon('next',16)+'</button>';
}
const marchKeys=['5.18.1','5.18.2','5.19.3','5.19.4','5.19.5','5.19.6','5.43','5.44','1.27','1.28'];
function releaseInfo(full=false){
 const stale=calendarDay()>='2027-03-01';
 return '<details class="atlasDate"'+(full||stale?' open':'')+'><summary>'+(stale?'Проверь новую редакцию ПДД':'Сверка 17.12.2026 · Что изменится')+'</summary><p>ПДД РФ, постановление № 1090, редакция от 28.08.2026. Список составлен по приложениям 1 и 2. Обозначения из ГОСТ Р 52290-2024, у которых нет отдельного номера в этом перечне, собраны в дополнительной группе.</p><p><strong>С 1 марта 2027 года</strong> по постановлению № 1622 вводятся, в частности, знаки 5.18.1–5.18.2, 5.19.3–5.19.6, 5.43–5.44 и разметка 1.27–1.28. В перечень на декабрь они не включены.</p>'+externalAtlas('https://www.consultant.ru/document/cons_doc_LAW_550062/a8feffff32bfaf32a3d0f1e5fc8c661b4360c9a7/','Изменения по постановлению № 1622')+'</details>';
}
function matchedPictures(q){
 const box=$('#matchSymbols');
 box.hidden=true;box.innerHTML='';
 if(tab!==0||!q)return;
 const t=roadNo(q),rules=/^(?:пдд|пункт|п\.|раздел)/.test(q),digital=/^[\d.]+$/.test(t);
 let html='',hits=0;
 if(rules){
  const n=pointNumber(t),idx=atlasFind('rules',q);
  if(n){html=atlasRuleRow(n.split('.')[0],n);hits=1}
  else if(idx.length){html=idx.length>2?'<button data-indexpage="rules" data-term="'+esc(t)+'">ПДД · Найдено разделов '+idx.length+guideIcon('next',18)+'</button>':idx.map(i=>atlasRuleRow(i)).join('');hits=idx.length}
 }else if((digital&&t.includes('.'))||(t.length>=3&&!digital)||(/^\d{3,4}$/.test(t)&&!['736','264'].includes(t))){
  let found=visualNumbers(q);
  if(!found.length&&(!digital||!t.includes('.')||former[t]||t.split('.').length>=3)){
   const modes=/^разметка/.test(q)?['markings']:/^(знак|табличка)/.test(q)?['signs']:['signs','markings'];
   for(const mode of modes){
    const keys=atlasFind(mode,t);
    if(keys.length>3||found.length+keys.length>4){
     html+='<button data-indexpage="'+mode+'" data-term="'+esc(t)+'">'+signImage(keys[0])+'<span><small>'+atlasModes[mode]+' · '+keys.length+'</small>Открыть подборку</span>'+guideIcon('next',18)+'</button>';
     hits+=keys.length;
    }else found=found.concat(keys);
   }
  }
  if(former[t]&&found.length)html+='<p class="atlasTip">Прежний номер '+t+' · см. '+former[t]+'</p>';
  hits+=found.length;
  html+=found.map(atlasItem).join('');
  if(!found.length&&!hits&&marchKeys.includes(t))html=releaseInfo(true);
  if(!html&&digital&&pointNumber(t)&&!own(urls,t)&&!/^12\.|^ст|^знак|^разметка/.test(q)){html=atlasRuleRow(t.split('.')[0],pointNumber(t));hits=1}
 }
 if(!html)return;
 if(visualNumbers(q).length&&+$('#total').textContent)html+='<p class="atlasSearchNotice">Карточки по теме. Для выбора статьи проверь участника и обстоятельства.</p>';
 box.innerHTML=html;box.hidden=false;
 const num=$('#total');num.textContent=String(+num.textContent+(hits||1));
}
function externalAtlas(url,label){return '<a class="modalLink" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+icon('link',16)+'</a>'}
const atlasTabs=()=>'<div class="guideTabs">'+Object.entries(atlasModes).map(([m,t])=>'<button data-indexpage="'+m+'" aria-pressed="'+(atlasState.mode===m)+'">'+t+'</button>').join('')+'</div>';
function guideIndex(mode,term='',restore=false){
 if(!restore){atlasTrail=[];Object.assign(atlasState,{mode,term,group:''})}
 const isRule=mode==='rules',isMark=mode==='markings',groups=isMark?['','Горизонтальная','Вертикальная']:atlasGroups;
 let h=atlasTabs();
 if(mode==='topics'){
  h+='<div class="topicGrid">'+guideTopics.map(t=>'<button data-browse="'+t.id+'">'+guideIcon(t.id,24)+'<span>'+esc(t.name)+'</span></button>').join('')+'</div>';
  show('Справочник',h);return;
 }
 h+='<div class="atlasBar"><label>'+icon('search',18)+'<input type="search" id="atlasQ" autocomplete="off" aria-label="Поиск в справочнике" placeholder="'+(isRule?'Пункт или тема, например 24.6':isMark?'Номер или название, например 1.11':'Номер или название, например 4.5.2')+'" value="'+esc(atlasState.term)+'"></label>';
 if(!isRule)h+='<div class="atlasControls"><select id="atlasFilter" aria-label="Группа">'+groups.map((name,i)=>'<option value="'+(i||'')+'" '+(String(i)===atlasState.group?'selected':'')+'>'+(i?i+' · '+name:'Все группы ПДД')+'</option>').join('')+(isMark?'':'<option value="std" '+(atlasState.group==='std'?'selected':'')+'>ГОСТ · дополнительно</option>')+'</select><button data-view-mode="1" id="atlasView"></button></div>';
 h+='</div><div id="atlasResult"></div>'+releaseInfo()+'<a class="atlasCredit" href="./road-credits.txt" target="_blank" rel="noopener">Иллюстрации и лицензия ↗</a>';
 show('Справочник',h);
 modal.style.setProperty('--atlasOffset',($('.modalHeader').offsetHeight-1)+'px');
 $('#atlasQ').oninput=e=>{atlasState.term=e.target.value;atlasRender()};
 $('#atlasQ').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 if(!isRule)$('#atlasFilter').onchange=e=>{atlasState.group=e.target.value;atlasRender()};
 atlasRender();
}
function atlasRender(){
 const {mode,term,group,list}=atlasState,t=roadNo(term),isRule=mode==='rules',isMark=mode==='markings',kinds=atlasKinds[mode];
 const keys=atlasFind(mode,term,group);
 const std=mode==='signs'&&(group==='std'||keys.some(k=>kinds[k].gost));
 let h='<div class="atlasMeta" role="status">'+(isRule?'Разделы ПДД':isMark?'Приложение 2':std?'ПДД и ГОСТ':'Приложение 1')+'<span>'+keys.length+' из '+(mode==='signs'&&!std?312:group==='std'?13:Object.keys(kinds).length)+'</span></div>';
 if(isRule){
  const point=pointNumber(t);
  h+=keys.map(i=>atlasRuleRow(i,point&&point.startsWith(i+'.')?point:'')).join('');
 }else{
  $('#atlasView').innerHTML=list?icon('grid',16)+' Сетка':'<span aria-hidden="true">☰</span> Список';
  if(former[t]&&!isMark)h+='<p class="atlasTip">Прежний номер '+t+' · см. '+former[t]+'</p>';
  if(std)h+='<p class="atlasTip">У помеченных «ГОСТ» обозначений нет отдельного номера в приложении 1 к ПДД на дату сверки.</p>';
  const labels=isMark?['','Горизонтальная','Вертикальная']:atlasGroups;
  const rows=list||!!t||std;
  $('#atlasView').hidden=!!t||std;
  labels.forEach((s,i)=>{
   const part=keys.filter(k=>kinds[k].code.startsWith(i+'.'));
   if(!part.length)return;
   h+='<h3 class="atlasHead">'+i+' · '+s+'<small>'+part.length+'</small></h3>';
   h+=rows?part.map(atlasItem).join(''):'<div class="signGrid">'+part.map(k=>signButton(k,true)).join('')+'</div>';
  });
 }
 if(mode==='signs'&&!group&&!t)h+='<button class="modalLink" data-gost="1">Ещё 13 обозначений ГОСТ '+guideIcon('next',16)+'</button>';
 if(!keys.length)h+=marchKeys.includes(t)?'<p class="atlasTip">Этот номер предусмотрен изменениями с 01.03.2027.</p>':'<p class="atlasTip">В этом разделе совпадений нет.</p><button class="modalLink" data-indexpage="'+mode+'">Сбросить фильтры</button>';
 $('#atlasResult').innerHTML=h;modal.scrollTop=0;
}
function pushAtlas(){
 if(!modal.open){atlasTrail=[];return}
 const a=$('#atlasPage'),index=$('#atlasResult');
 if(a)atlasTrail.push({page:a.dataset.page,point:a.dataset.at,top:modal.scrollTop});
 else if(index)atlasTrail=[{page:'index',top:modal.scrollTop}];
 else if($('#details .localMark')&&localContext)atlasTrail=[{page:'local',ctx:localContext,top:modal.scrollTop}];
 else atlasTrail=[];
 if(atlasTrail.length>32)atlasTrail.splice(1,1);
}
function atlasBack(mode){
 const prev=atlasTrail[atlasTrail.length-1];
 if(!prev)return '<div class="atlasBack"><button class="backToSigns" data-signback="1">‹ '+(mode==='rules'?'Все разделы':mode==='markings'?'Вся разметка':'Все знаки')+'</button><button data-indexpage="'+(mode==='rules'?'signs':'rules')+'">'+icon('book',16)+' '+(mode==='rules'?'Знаки':'ПДД')+'</button></div>';
 const label=prev?(prev.page==='local'?'К статье':prev.page==='index'?'К списку':'Назад'):mode==='rules'?'Все разделы':mode==='markings'?'Вся разметка':'Все знаки';
 return '<div class="atlasBack"><button class="backToSigns" data-signback="1">‹ '+label+'</button><button data-indexpage="'+mode+'">'+icon('grid',15)+' '+atlasModes[mode]+'</button></div>';
}
function backToSigns(){
 const prev=atlasTrail.pop();
 if(!prev){guideIndex($('#atlasPage').dataset.page.startsWith('r')?'rules':$('#atlasPage').dataset.page.startsWith('m')?'markings':'signs');return}
 if(prev.page==='local')localPanel(prev.ctx.key,prev.ctx.title);
 else if(prev.page==='index')guideIndex(atlasState.mode,'',true);
 else if(prev.page.startsWith('r'))openRule(prev.page.slice(1),prev.point,true);
 else openSign(prev.page,true);
 modal.scrollTop=prev.top;
}
function atlasPics(keys,label='Сравнить по рисунку'){
 return keys.length?'<h3 class="atlasHead">'+label+'</h3><div class="measureSigns atlasPics">'+keys.map(k=>signButton(k,true)).join('')+'</div>':'';
}
function openRule(i,point='',restore=false){
 if(!own(pddChapters,i))return;
 if(!restore)pushAtlas();
 const r=pddChapters[i],points=Object.keys(pddPoints).filter(n=>n.startsWith(i+'.'));
 let h='<div id="atlasPage" data-page="r'+i+'" data-at="'+point+'">'+atlasBack('rules')+'<h3 class="atlasTitle">'+esc(r.title)+'</h3><p class="atlasText">'+esc(r.hint)+'</p>';
 if(point)h+=externalAtlas(r.url+'#'+pddPoints[point][1],'Пункт '+point+' · '+pddPoints[point][0]);
 h+=atlasPics(r.images,'Знаки и разметка')+'<h3 class="atlasHead">Пункты раздела</h3><p class="tiny">Краткий указатель. Нажми на пункт, чтобы открыть текст в КонсультантПлюс через интернет.</p>';
 h+=points.map(n=>'<a class="atlasPoint '+(n===point?'active':'')+'" target="_blank" rel="noopener noreferrer" href="'+r.url+'#'+pddPoints[n][1]+'"><b>'+n+'</b><span>'+esc(pddPoints[n][0])+'</span>'+icon('link',15)+'</a>').join('');
 show('ПДД · раздел '+i,h+externalAtlas(r.url,'Раздел целиком')+releaseInfo()+'</div>');
}
function openSign(n,restore=false){
 if(!own(roadObjects,n))return;
 if(!restore)pushAtlas();
 const s=roadObjects[n],group=+s.code[0],vert=s.mark&&group===2;
 const tag=s.gost?'ГОСТ Р 52290-2024':s.mark?(vert?'Вертикальная':'Горизонтальная')+' разметка':atlasGroups[group];
 const entries=rows.concat(proc).filter(r=>!r.hidden&&picturesFor(r).includes(n));
 let h='<div id="atlasPage" data-page="'+n+'" data-at="">'+atlasBack(s.mark?'markings':'signs')+'<div class="atlasHero">'+signImage(n)+'<div><small>'+tag+'</small><h3>'+esc(atlasDisplay(n))+'</h3></div></div>';
 h+='<p class="atlasText">'+esc(s.gost?'Обозначение по ГОСТ. На дату сверки в приложении 1 к ПДД у него нет отдельного номера '+s.code+'. Проверь предписание, действующие нормы и фактическую схему организации движения.':s.hint||atlasIntro[group])+'</p>';
 if(n==='4.5.2')h+='<p class="atlasTip">Ориентир на рисунке — пешеход над велосипедом, без вертикальной черты. В 4.5.4 и 4.5.5 стороны разделены.</p>';
 if(s.short&&!s.mark&&s.short!==s.title)h+='<details class="atlasDate"><summary>Название в ПДД</summary><p>'+esc(s.title)+'</p></details>';
 const similar=[...new Set(atlasPairs.filter(a=>a.includes(n)).flat())].filter(k=>k!==n);
 if(n==='4.5.2')similar.sort((a,b)=>Number(!a.startsWith('4.5.'))-Number(!b.startsWith('4.5.')));
 if(!similar.length&&!s.mark&&!s.gost)similar.push(...Object.keys(trafficSigns).filter(k=>k!==n&&trafficSigns[k].title===s.title));
 const pts=chapterRefs[n]||[];
 if(pts.length)h+='<div class="atlasLinks">'+pts.map(p=>'<button data-rule="'+p.split('.')[0]+'" data-point="'+p+'">ПДД '+p+'</button>').join('')+'</div>';
 else{
  const topics=Object.keys(pddChapters).filter(i=>pddChapters[i].images.includes(n));
  if(topics.length)h+='<div class="atlasLinks">'+topics.map(i=>'<button data-rule="'+i+'">ПДД · раздел '+i+'</button>').join('')+'</div>';
 }
 h+=atlasPics(similar);
 if(entries.length){
  h+='<h3 class="atlasHead">По теме · '+entries.length+'</h3><p class="tiny">Для выбора статьи проверь участника, его действия, место и исключения.</p>';
  h+=entries.map(r=>'<button class="openRelated" data-related="'+r.id+'" data-chosen="'+n+'"><span>'+(r.a?esc(r.a+(r.p?' ч. '+r.p:'')):'Оформление')+'</span>'+esc(r.t)+guideIcon('next',16)+'</button>').join('');
 }
 if(s.mark&&!vert)h+='<details class="atlasDate"><summary>Если знак и разметка противоречат</summary><p>При противоречии или плохо различимой разметке руководствуются знаками, включая временные. Временная разметка имеет приоритет перед постоянной. Она оранжевая, кроме 1.4, 1.10, 1.17.1, 1.17.2 и 1.26.</p></details>';
 h+=s.gost?externalAtlas(gostLink,'Росстандарт · ГОСТ Р 52290-2024'):externalAtlas(s.mark?(vert?verticalSource:markingSource):signSources[group],'ПДД · приложение '+(s.mark?'2':'1')+' · '+tag);
 h+='<p class="tiny">Справочная иллюстрация. Числа и надписи на схемах приведены для примера. Для открытия источника нужен интернет.</p>'+releaseInfo()+'</div>';
 show(symbolName(n),h);
}
function atlasHash(){
 const m=location.hash.match(/^#(sign|mark|pdd)-(\d+(?:\.\d+){0,3})$/);
 if(!m)return;
 if(m[1]==='pdd')openRule(m[2].split('.')[0],pointNumber(m[2])||'');
 else openSign((m[1]==='mark'?'m':'')+m[2]);
 if($('#atlasPage'))history.replaceState(null,'',location.pathname+location.search);
}
window.addEventListener('DOMContentLoaded',atlasHash);
window.addEventListener('hashchange',atlasHash);

function localExamples(r){
 const line=(label,keys)=>keys.length?'<div class="localExamples"><span>'+label+'</span><div class="measureSigns">'+keys.map(n=>signButton(n,true)).join('')+'</div></div>':'';
 const signs=cardSigns(r);
 return line(signs[0]==='3.24'?'Пример ограничения':'Знаки по теме',signs)+line('Разметка по теме',cardMarks(r));
}
function showTopic(id){
 const t=guideTopics.find(a=>a.id===id);if(!t)return;
 if(modal.open)modal.close();
 tab=0;group=-1;who.value='';query.value='';browseTopic=id;procFilter='';
 render();window.scrollTo(0,0);
}
function relatedCard(id,chosen){
 const r=allItems.find(v=>v.id===id&&!v.hidden);if(!r)return;
 modal.close();
 if(!r.a){reset(1);procFilter=sectionFor(r).id;render()}
 else {reset(0);query.value=r.a+(r.p?' ч. '+r.p:'');render()}
 const block=document.querySelector('[data-save="'+r.id+'"]');
 if(block){
  const target=block.closest('article');
  const title=target.querySelector('.illustratedTitle');
  if(title&&chosen)title.outerHTML=illustratedTitle(r,chosen);
  window.scrollTo(0,Math.max(0,target.getBoundingClientRect().top+window.scrollY-64));
  target.classList.add('jumpFlash');
  setTimeout(()=>target.classList.remove('jumpFlash'),1800)
 }
}
function guideClick(b){
 const d=b.dataset;
 if(d.indexpage){guideIndex(d.indexpage,d.term||'');return true}
 if(d.gost){atlasState.group='std';guideIndex('signs','',true);return true}
 if(d.rule){openRule(d.rule,d.point||'');return true}
 if(d.viewMode){atlasState.list=!atlasState.list;atlasRender();return true}
 if(d.road){openSign(d.road);return true}
 if(d.signback){backToSigns();return true}
 if(d.chooseSymbol){query.value=symbolName(d.chooseSymbol);browseTopic='';procFilter='';render();return true}
 if(d.browse){showTopic(d.browse);return true}
 if(d.clearbrowse){reset(0);return true}
 if(d.related){relatedCard(d.related,d.chosen);return true}
 if(d.proctopic!==undefined){selectProcedure(d.proctopic);return true}
 return false;
}
