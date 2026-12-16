'use strict';
const publicAddress=new URL('./',location.href).href;
const feedStore='dps-feed:'+new URL('./',location.href).pathname;
const homeMode=!!navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const appleMobile=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
let offlineState='loading',registration,checking=false,lastChecked=0,feedStatus='Проверяем доступность обновлений…',firstNotice=true;
function cacheCaption(){
 if(offlineState==='ready')return 'Сохранено для работы без интернета';
 if(offlineState==='loading')return 'Сохраняем справочник на устройстве…';
 return 'Офлайн-копия пока не готова. Проверь подключение.';
}
function installButtons(){
 return '<button class="modalLink" data-install="yes">'+icon('save',20)+'Установка и QR-код</button><p class="cacheState" data-cache-state></p>';
}
function updateButtons(){
 return '<button id="takeUpdate" type="button" data-check="yes">Проверить обновления</button><p class="cacheState" data-feed-status role="status">'+esc(feedStatus)+'</p>'+
 '<button type="button" class="webLink" data-import="yes">Выбрать файл обновления JSON</button><p class="tiny">При запуске с интернетом справочник проверяет, вышел ли новый подписанный выпуск. Для обновления вручную выбери последний файл.</p>';
}
function redrawStatus(){
 document.documentElement.dataset.offline=offlineState;
 document.querySelectorAll('[data-cache-state]').forEach(n=>{n.textContent=cacheCaption();n.classList.toggle('ok',offlineState==='ready')});
 document.querySelectorAll('[data-feed-status]').forEach(n=>n.textContent=feedStatus);
 if($('#takeUpdate'))$('#takeUpdate').disabled=checking;
 const box=$('#webStatus');
 const installHint=appleMobile&&!homeMode&&sessionStorageSafe('hint')!=='off';
 if(registration&&registration.waiting&&navigator.serviceWorker.controller){
  box.innerHTML='<span>Готова новая версия приложения</span><button data-reload="yes">Обновить</button>';
 }else if(offlineState==='failed'){
  box.innerHTML='<span>'+cacheCaption()+'</span><button data-retry="yes">Повторить</button>';
 }else if(installHint){
  box.innerHTML='<button data-install="yes">Добавить на экран «Домой»</button><button aria-label="Скрыть" data-dismiss="yes">'+icon('x',18)+'</button>';
 }else if(firstNotice){
  box.innerHTML='<span>'+cacheCaption()+'</span>';
 }else box.innerHTML='';
 box.hidden=!box.innerHTML;
}
function sessionStorageSafe(k,v){
 try{if(v)sessionStorage.setItem(feedStore+k,v);return sessionStorage.getItem(feedStore+k)}catch(ignore){return null}
}
function installView(){
 const steps=appleMobile?
  '<li>Открой страницу в Safari.</li><li>Нажми «Поделиться», затем «На экран Домой». Если есть переключатель «Открыть как веб-приложение», включи его.</li><li>Нажми «Добавить» и открой значок ДПС, пока есть связь.</li>':
  '<li>На iPhone открой ссылку в Safari. Нажми «Поделиться» и «На экран Домой».</li><li>В Chrome на Android открой меню и выбери установку приложения или «Добавить на главный экран».</li>';
 const how=homeMode?'<p>Справочник уже запущен с главного экрана.</p>':'<ol class="webHow">'+steps+'</ol>';
 show('Установка и QR-код','<div class="webBox"><b>'+(homeMode?'На этом устройстве':'Установка на телефон')+'</b>'+how+
 '<p class="cacheState" data-cache-state></p></div><p>Перед первым выездом открой справочник с главного экрана, дождись сохранения и проверь запуск в авиарежиме.</p><h3>Поделиться справочником</h3>'+
 createQR(publicAddress)+'<span class="publicURL">'+esc(publicAddress)+'</span><div class="qrActions">'+(navigator.share?'<button data-share="yes">Поделиться</button>':'')+'<button data-copy="yes">Копировать ссылку</button></div><p class="tiny" id="copyStatus" role="status"></p>'+
 '<p class="tiny">Избранное остаётся на этом устройстве. Очистка данных сайта удалит его и офлайн-копию. Для повторной загрузки потребуется интернет.</p>');
 redrawStatus();
}
function setCache(state){
 offlineState=state;redrawStatus();
 if(state==='ready')setTimeout(()=>{firstNotice=false;redrawStatus()},3500);
}
async function cacheCheck(){
 const worker=navigator.serviceWorker.controller;
 if(!worker)return;
 const chan=new MessageChannel();
 const timeout=setTimeout(()=>setCache('failed'),20000);
 chan.port1.onmessage=e=>{clearTimeout(timeout);setCache(e.data==='ready'?'ready':'failed');chan.port1.close()};
 worker.postMessage('cache-check',[chan.port2]);
}
let reloadRequested=false;
async function prepareOffline(){
 if(!window.isSecureContext||!('serviceWorker' in navigator)||!('caches' in window)){console.warn('DPS: offline storage unavailable');setCache('failed');return}
 try{
  navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.offlineError)console.warn('DPS cache:',e.data.offlineError)});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   if(reloadRequested){location.reload();return}
   cacheCheck();
  });
  registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
  function listen(){
   const w=registration.installing;
   if(w)w.addEventListener('statechange',()=>{
    if(w.state==='redundant'&&!navigator.serviceWorker.controller)setCache('failed');
    if(w.state==='installed')setTimeout(redrawStatus,100);
   });
  }
  registration.addEventListener('updatefound',listen);listen();redrawStatus();
  if(navigator.serviceWorker.controller)cacheCheck();
  else navigator.serviceWorker.ready.then(()=>cacheCheck());
 }catch(err){console.warn('DPS offline:',err.message);setCache('failed')}
}
async function acceptFeed(raw,restore=false){
 const next=await decodeEdition(raw,allItems);
 if(!newerEdition(next,edition))return next.revision===edition.revision?'Установлен последний выпуск № '+edition.revision+'.':'На устройстве уже есть более свежая база.';
 if(!restore){
  try{localStorage.setItem(feedStore,raw)}catch(err){return 'Не удалось сохранить выпуск. Проверь свободное место.'}
 }
 edition=next;syncDps(calendarDay());render();
 if(modal.open){
  if($('#updatePanel'))newsPanel(updateGroup,forCard);
  else if(!$('#bookPage'))modal.close();
 }
 if(!restore)toast('Установлен выпуск № '+next.revision);
 return 'Установлен выпуск № '+next.revision+' от '+dmy(next.issued)+'.';
}
async function checkFeed(manual){
 if(checking||(!manual&&Date.now()-lastChecked<120000))return;
 checking=true;feedStatus='Проверяем обновления…';redrawStatus();
 let downloaded=false;
 const limit=new AbortController(),timer=setTimeout(()=>limit.abort(),12000);
 try{
  const response=await fetch('./latest.json',{cache:'no-store',redirect:'error',credentials:'omit',signal:limit.signal});
  if(!response.ok||Number(response.headers.get('content-length'))>524288)throw new Error();
  const raw=await response.text();
  downloaded=true;
  feedStatus=await acceptFeed(raw);
  lastChecked=Date.now();
 }catch(ignore){
  feedStatus=downloaded?'Проверка выпуска не пройдена. База сохранена.':'Нет связи с источником. Доступен выпуск № '+edition.revision+'.';
 }finally{clearTimeout(timer);checking=false;redrawStatus()}
}
async function bootFeed(){
 try{const local=localStorage.getItem(feedStore);if(local)await acceptFeed(local,true)}catch(ignore){feedStatus='Сохранённый файл не прошёл проверку.'}
 await checkFeed(true);
}
$('#feedFile').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>524288)throw new Error();feedStatus=await acceptFeed(await f.text())}
 catch(err){feedStatus='Файл не принят. Проверь подпись, размер и формат. Предыдущая база сохранена.'}
 redrawStatus();
};
document.addEventListener('click',async e=>{
 const link=e.target.closest('a[href]');
 if(link&&link.origin!==location.origin){link.target='_blank';link.rel='noopener noreferrer'}
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.install)installView();
 if(d.dismiss){sessionStorageSafe('hint','off');firstNotice=false;redrawStatus()}
 if(d.check){checkFeed(true);if(registration)registration.update().catch(()=>{})}
 if(d.import)$('#feedFile').click();
 if(d.copy){
  try{await navigator.clipboard.writeText(publicAddress);$('#copyStatus').textContent='Ссылка скопирована.'}
  catch(ignore){if($('#copyStatus'))$('#copyStatus').textContent='Нажми и удерживай адрес под QR-кодом, чтобы скопировать его.'}
 }
 if(d.share&&navigator.share)try{await navigator.share({title:'Справочник ДПС',url:publicAddress})}catch(ignore){}
 if(d.reload&&registration&&registration.waiting){reloadRequested=true;registration.waiting.postMessage('activate')}
 if(d.retry){if(navigator.serviceWorker&&navigator.serviceWorker.controller)cacheCheck();else location.reload()}
 if(b.id==='help'||b.id==='updates'||d.feed||d.when)redrawStatus();
});
window.addEventListener('online',()=>{checkFeed(true);if(offlineState!=='ready'&&registration)cacheCheck()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkFeed(false);if(registration)cacheCheck()}});
window.addEventListener('pageshow',e=>{if(e.persisted)checkFeed(false)});
setInterval(()=>{if(!document.hidden)checkFeed(false)},3600000);
setTimeout(()=>{if(offlineState==='loading')setCache('failed')},60000);
prepareOffline();bootFeed();
