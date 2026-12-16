'use strict';
let edition=window.DPS_BASE,lawDay='',originalRows=null,updateGroup='all',forCard='';
function calendarDay(){
 try{
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const a={};parts.forEach(p=>{a[p.type]=p.value});return [a.year,a.month,a.day].join('-')
 }catch(ignore){return new Date(Date.now()+10800000).toISOString().slice(0,10)}
}
function dmy(d){return d.split('-').reverse().join('.')}
function phase(e){return e.from>lawDay?'future':e.until&&e.until<=lawDay?'ended':'active'}
function syncDps(day){
 if(!originalRows)originalRows=allItems.map(r=>JSON.stringify(r));
 lawDay=day;
 allItems.forEach((r,i)=>{
  Object.keys(r).forEach(k=>delete r[k]);Object.assign(r,JSON.parse(originalRows[i]));
  r.updates=[];
 });
 const byId=new Map(allItems.map(r=>[r.id,r]));
 const dated=edition.entries.map((e,i)=>({e:e,i:i})).sort((a,b)=>a.e.from.localeCompare(b.e.from)||a.i-b.i);
 for(const item of dated){
  const e=item.e, status=phase(e);
  for(const id of e.targets){
   const r=byId.get(id);if(!r)continue;
   if(status!=='ended')r.updates.push(e);
   if(status!=='active')continue;
   if(e.patch&&e.patch[id]){Object.assign(r,e.patch[id]);if(e.patch[id].d)r.replaced=true;}
   r.x=(r.x||'')+' '+e.title+' '+e.act+' '+e.body;
  }
 }
 const rep=rows.filter(r=>!r.hidden&&/повтор/i.test(r.t+' '+r.d));
 repeatItems.splice(0,repeatItems.length,...criminal.slice(0,2),deadlines,...rep,...criminal.slice(2));
 if(document.querySelector('#cats button')){
  document.querySelectorAll('#cats [data-group]').forEach(b=>{
   const n=b.querySelector('span');if(n)n.textContent=rows.filter(r=>!r.hidden&&(+b.dataset.group===-1||r.k===+b.dataset.group)).length
  })
 }
}
function refreshLawDate(){
 if(!originalRows||lawDay===calendarDay())return;
 const was=document.getElementById('updatePanel');
 syncDps(calendarDay());render();
 if(modal.open){
  if(was)newsPanel(updateGroup,forCard);
  else if(!document.getElementById('bookPage')){modal.close();toast('Дата изменилась. Открой карточку заново.')}
 }
}
function newNote(r){
 if(!r.updates||!r.updates.length)return '';
 const active=r.updates.filter(e=>phase(e)==='active');
 const msg=active.length?'Изменения с '+dmy(active[active.length-1].from):'Изменится '+dmy(r.updates[0].from);
 return '<button class="newsTag '+(active.length?'enacted':'')+'" data-dossier="'+esc(r.id)+'">'+icon('repeat',15)+msg+' ›</button>';
}
function releaseStatus(){
 const old=(Date.parse(lawDay)-Date.parse(edition.issued))/86400000;
 return old>30?'Выпуску больше 30 дней. Проверь обновления и действующую редакцию.':old<0?'Дата выпуска позже даты телефона. Проверь часы устройства.':'';
}
function newsPanel(filter,card){
 updateGroup=filter||'all';forCard=card||'';
 const specific=allItems.find(r=>r.id===forCard);
 const relevant=edition.entries.filter(e=>!specific||e.targets.includes(specific.id));
 const entries=relevant.filter(e=>updateGroup==='all'||phase(e)===updateGroup);
 entries.sort((a,b)=>b.from.localeCompare(a.from));
 const status=releaseStatus();
 let h='<div id="updatePanel"><div class="editionBox"><div><b>Выпуск № '+edition.revision+' · '+dmy(edition.issued)+'</b><small>На устройстве · '+dmy(lawDay)+' МСК</small></div>'+icon('book',23)+'</div>';
 if(status)h+='<p class="aged">'+esc(status)+'</p>';
 h+=updateButtons();
 if(!specific)h+='<div class="atlasRelease"><b>Версия 1.5.0 · сверка 17.12.2026</b><p>Проверены основные санкции 86 карточек. Уточнены исключения для остановки, повторное выявление без диагностической карты и другие условия. В каталоге 312 знаков и табличек, 48 обозначений разметки и 26 разделов ПДД.</p><button class="modalLink" data-road="4.5.2">Открыть знак 4.5.2 '+guideIcon('next',16)+'</button>'+releaseInfo()+'</div>';
 if(specific)h+='<button class="newsTag" data-feed="all">‹ Все изменения</button><h3>'+esc(specific.t)+'</h3>';
 else h+='<h3>История изменений</h3>';
 h+='<div class="newsTabs">'+[['all','Все'],['active','Действуют'],['future','Вступят'],['ended','Архив']].filter(v=>v[0]!=='ended'||relevant.some(e=>phase(e)==='ended')).map(pair=>'<button aria-pressed="'+(pair[0]===updateGroup)+'" data-when="'+pair[0]+'">'+pair[1]+'</button>').join('')+'</div>';
 if(!entries.length)h+='<p>В этом выпуске таких поправок нет.</p>';
 for(const e of entries){
  const when=phase(e);
  const title=when==='future'?'Вступит с '+dmy(e.from):when==='ended'?'До '+dmy(e.until)+' (не включительно)':'Действует с '+dmy(e.from);
  h+='<section class="lawItem"><span class="lawDate '+when+'">'+title+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.body)+'</p><p class="tiny">'+esc(e.act)+'</p><a class="lawRef" href="'+esc(e.source)+'">КонсультантПлюс '+icon('link',16)+'</a></section>';
 }
 h+='<p class="tiny">Даты рассчитаны по московскому времени. Будущие поправки включаются по дате телефона. Выпуск охватывает указанные изменения. Проверяй редакцию на дату события. Книжка и PDF остаются в редакции от 14.12.2026.</p></div>';
 show('Обновления',h);
}
document.addEventListener('click',function(e){
 const b=e.target.closest('button');
 if(!b)return;
 if(b.id==='updates'||b.dataset.feed)newsPanel('all','');
 else if(b.dataset.when)newsPanel(b.dataset.when,forCard);
 else if(b.dataset.dossier)newsPanel('all',b.dataset.dossier);
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshLawDate()});
setInterval(refreshLawDate,30000);
