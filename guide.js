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
signsFor('0-9','3.9');
signsFor('3-12','2.4 2.1');
signsFor('3-14 3-15 3-16','1.1 1.2');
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
signsFor('5-10','5.14.1');
signsFor('p5','8.24 3.27 3.28 3.29 3.30');
function guideIcon(type,size){
 if(type==='signal')return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 32 40"><rect x="6" y="1" width="20" height="38" rx="6" fill="#222832" stroke="#828991"/><circle cx="16" cy="9" r="5" fill="#ff514c"/><circle cx="16" cy="20" r="4" fill="#8f7541"/><circle cx="16" cy="31" r="4" fill="#307565"/></svg>';
 if(!guidePaths[type])return icon(type,size);
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+guidePaths[type]+'"/></svg>';
}
function guideTopic(r){return guideTopics.find(t=>t.ids.indexOf(r.id)!==-1)}
function cardSigns(r){return (!r.replaced&&signsByCard[r.id])||[]}
const roadObjects=Object.assign({},trafficSigns,markings);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function cardMarks(r){return (!r.replaced&&marksByCard[r.id])||[]}
function picturesFor(r){return cardSigns(r).concat(cardMarks(r))}
function symbolName(n){return (roadObjects[n].mark?'Разметка ':n.indexOf('8.')===0?'Табличка ':'Знак ')+roadObjects[n].code}
function visualNumbers(q){
 const m=q.match(/^(?:(?:дорожн(?:ый|ая)\s+)?(разметка|знак|табличка)\s*)?№?\s*(\d+\.\d+(?:\.\d+)?)$/);
 if(!m)return [];
 const out=[];
 if(m[1]!=='разметка'&&own(trafficSigns,m[2])&&(m[1]!=='табличка'||m[2].indexOf('8.')===0))out.push(m[2]);
 if((!m[1]||m[1]==='разметка')&&own(markings,'m'+m[2]))out.push('m'+m[2]);
 return out;
}
function signMatch(r,q){
 const keys=visualNumbers(q);
 if(keys.length)return keys.some(n=>picturesFor(r).includes(n));
 if(/^(?:дорожн(?:ый|ая)\s+)?(?:разметка|знак|табличка)\s*№?\s*\d+\.\d+(?:\.\d+)?$/.test(q))return false;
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
function matchedPictures(q){
 const box=$('#matchSymbols'),keys=visualNumbers(q);
 box.hidden=keys.length===0;
 box.innerHTML=keys.map(n=>{
  const s=roadObjects[n],action=keys.length===1?'data-road':'data-choose-symbol';
  return '<button '+action+'="'+n+'">'+signImage(n)+'<span><small>'+symbolName(n)+'</small>'+esc(s.title)+'</span>'+guideIcon('next',17)+'</button>';
 }).join('');
}
function namedPicture(q,keys){
 if(!q)return '';
 const numbers=visualNumbers(q);
 if(numbers.length)return keys.find(n=>numbers.includes(n))||'';
 const wanted=q.replace(/^(?:дорожн(?:ый|ая)\s+)?(?:разметка|знак|табличка)\s+/,'');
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
function guideIndex(mode){
 const tabs=[['signs','Знаки'],['markings','Разметка'],['topics','Темы']];
 let h='<div class="guideTabs">'+tabs.map(t=>'<button data-indexpage="'+t[0]+'" aria-pressed="'+(mode===t[0])+'">'+t[1]+'</button>').join('')+'</div>';
 if(mode==='topics'){
  h+='<div class="topicGrid">'+guideTopics.map(t=>'<button data-browse="'+t.id+'">'+guideIcon(t.id,24)+'<span>'+(t.id==='aid'?'Отказ от медосвиде&shy;тельство&shy;вания':esc(t.name))+'</span></button>').join('')+'</div>';
 }else if(mode==='markings'){
  h+='<p class="guideHint">Выбери разметку, чтобы перейти к связанным карточкам.</p><div class="markGrid">';
  h+=Object.keys(markings).map(k=>'<button data-road="'+k+'">'+signImage(k)+'<span><small>'+markings[k].code+'</small>'+esc(markings[k].short)+'</span></button>').join('')+'</div>';
 }else{
  h+='<p class="guideHint">Нажми на знак, чтобы увидеть его название и связанные карточки.</p>';
  const labels=['','Предупреждающие','Знаки приоритета','Запрещающие','Предписывающие','Особые предписания','Информационные','','Таблички'];
  labels.forEach((name,i)=>{
   const keys=Object.keys(trafficSigns).filter(k=>+k.split('.')[0]===i);
   if(keys.length)h+='<h3 class="signSection">'+name+'</h3><div class="signGrid">'+keys.map(k=>signButton(k,true)).join('')+'</div>';
  });
 }
 show('Поиск по картинке',h);
}
function localExamples(r){
 const line=(label,keys)=>keys.length?'<div class="localExamples"><span>'+label+'</span><div class="measureSigns">'+keys.map(n=>signButton(n,true)).join('')+'</div></div>':'';
 const signs=cardSigns(r);
 return line(signs[0]==='3.24'?'Пример ограничения':'Знаки по теме',signs)+line('Разметка по теме',cardMarks(r));
}
let guideScroll=0,previousArticle=null,localContext=null,previousGrid='signs';
function openSign(n,fromIndex){
 const s=roadObjects[n];if(!s)return;
 previousArticle=modal.open&&!fromIndex&&document.querySelector('#details .localMark')?localContext:null;
 previousGrid=s.mark?'markings':'signs';
 if(fromIndex||previousArticle)guideScroll=modal.scrollTop;
 const entries=rows.concat(proc).filter(r=>!r.hidden&&picturesFor(r).includes(n));
 const notes={
  '2.5':'Учитывай место установки знака и другие обстоятельства.',
  '3.24':'На схеме 60 км/ч — пример ограничения. В карточках указано, на сколько превышена скорость.',
  '8.24':'Табличка применяется со знаками 3.27–3.30. Условия задержания приведены в разделе «Оформление».',
  '3.1':'Проверь, куда выехал водитель и было ли на дороге одностороннее движение.',
  '3.20':'Учитывай исключения из запрета и другие ограничения обгона.',
  '6.3.1':'Возможность разворота здесь не разрешает поворот налево.',
  '5.15.1':'Направления стрелок приведены для примера.',
  '5.15.2':'Направления стрелок приведены для примера.'
 };
 const hint=s.hint||notes[n]||'Для выбора статьи важны обстоятельства нарушения.';
 let h='<div class="signOverview">'+(fromIndex?'<button class="backToSigns" data-signback="yes">‹ '+(s.mark?'Вся разметка':'Все знаки')+'</button>':previousArticle?'<button class="backToSigns" data-signback="yes">‹ К статье</button>':'')+signImage(n)+'<h3>'+esc(s.title)+'</h3>'+
 '<p class="guideHint">'+esc(hint)+'</p></div><h3 class="signSection">Связанные карточки</h3>';
 h+=entries.map(r=>'<button class="openRelated" data-related="'+r.id+'" data-chosen="'+n+'"><span>'+(r.a?esc(r.a+(r.p?' ч. '+r.p:'')):'Оформление')+'</span>'+esc(r.t)+guideIcon('next',16)+'</button>').join('');
 if(!entries.length)h+='<p class="guideHint">В этой редакции нет связанных карточек.</p>';
 h+='<a class="modalLink" href="'+esc(s.mark?markingSource:signSources[n.split('.')[0]])+'">ПДД · КонсультантПлюс '+icon('link',17)+'</a><p class="tiny">Схема для ориентира. Для перехода на сайт нужен интернет.</p>';
 show(symbolName(n),h);
}
function backToSigns(){
 if(previousArticle)localPanel(previousArticle.key,previousArticle.title);
 else guideIndex(previousGrid);
 previousArticle=null;
 modal.scrollTop=guideScroll;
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
 if(d.indexpage){guideIndex(d.indexpage);return true}
 if(d.road){openSign(d.road,!!b.closest('.signGrid,.markGrid'));return true}
 if(d.signback){backToSigns();return true}
 if(d.chooseSymbol){query.value=symbolName(d.chooseSymbol);browseTopic='';procFilter='';render();return true}
 if(d.browse){showTopic(d.browse);return true}
 if(d.clearbrowse){reset(0);return true}
 if(d.related){relatedCard(d.related,d.chosen);return true}
 if(d.proctopic!==undefined){selectProcedure(d.proctopic);return true}
 return false;
}
