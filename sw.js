'use strict';
const ROOT=self.registration.scope;
const prefix='dps-pwa:'+new URL(ROOT).pathname+':';
const release=prefix+'6f60bcb38e6d352f';
const digests={
 "DPS_A7.pdf": "30f556f6895d0ef16533531444af1faa92a8a7abce34f73cc82258223f9b04cb",
 "DPS_A7_print.pdf": "d885077a81d653b68c35338bd60cd71137ebd8c95fcfc7c0bc928df52266f970",
 "app.js": "3e4b5304e7d7267e914f718efc154015fecc09c0b5258c8f3466805d44bf1139",
 "atlas.css": "736af8b346a27bb16817869864df98ffbe2bea19aa3b32b7e5bcbbf456a45013",
 "baseline.js": "49bf4bb2ed1db6a8db78956804e65efa0fee6ac3eecc43c64f0c62a388ba2983",
 "boot.js": "cff58811b3b553b9b575c01b8adea09a65288d94aeee3f9718dfe6e9c3c23207",
 "bulletin.js": "ee7e9f6a5cd43a8de40cb9245b6963fa4794d33b4a56788f7aecfcf5638ac240",
 "cases.css": "0d99f723f13e22b3115fb44f49261e6fcd43120c2e1100a2d010e83668c8bfd5",
 "cases.js": "3f18b7e4bb5fb9a3ab36bfbe2df5bad476d898d1ecf36cad07a0024f1ead1969",
 "data.js": "ddab86a52f36316e9225587f4305c29cd7adc7b92c2bc5b560917f3de63f4ce4",
 "graphite.css": "fd00dd434e91ad737d1d690b4812fad7bba61c4d3e54562117791441e50ca03a",
 "guide.css": "4105c42d67f90163c3acf0a166c40fea4dc4abba9ef628e3eae9fe48e3dd12fe",
 "guide.js": "9c2ccb7aafdb814018eda92eca75274daeb0d9d22201763dd63afa31c24ae655",
 "icon-180.png": "7be84c40c3efbb6ba7ae4a3178560a383a2c0e1698b955bde636fa6ebcb27b2c",
 "icon-192.png": "c1a0a50c87727933ea4143fa02e4fa27676b993f7fac95e594cdbc0c0127dab9",
 "icon-512.png": "201ba6a2b7a8df161423ce130d137cee76ac15dd388c1d00ca6c447411ba4607",
 "icon.svg": "09954f849590a20e87519ca37a78372b46db9efcbd800454d201ff2c0ff86b32",
 "index.html": "b2cca3b0611b02e525527ad3992e6608575df92d85cea5fc08ec0064d9a3a24a",
 "manifest.webmanifest": "60fda0dcf479b3c96a9a0e25c6cd9ada2061bdf6b93e130d2df9be4a29984d35",
 "markings.js": "e20404aa46b7c38df81ba5c86f34587960db820a769148c230deb4074355917d",
 "offline.css": "88126e289b7345ff27f79132fd4593c61ecadcdc7c0ae2edeb5f29b7bfffcdb1",
 "offline.js": "83aac8d62aeaa26a8bfad1e58356b7888516bca030e25301aa5f8c795dca2e50",
 "page-1.webp": "d0156736e1e67c4a6384ab2be7a2580da5e2ad90ce7dca36ec8392ceccedc8bf",
 "page-10.webp": "c875d4d48ea202ff4daacccce936ce21ef6a531e5af03d199e63b7fdc111c4c9",
 "page-11.webp": "8ccced9b28d3512f65a17b0bb71665d55b5a992a50bfc2c7c5e919d12fed808e",
 "page-12.webp": "8b13b783666c7f644af4458e3f8f1099177f472279d417c16c6d195b635b4d23",
 "page-13.webp": "cb0c0db6552fd83a13997e82828f488deb659df1fd63d3461d9ba26c95ceadc5",
 "page-14.webp": "e4b8500334881324425cc417fb2d6080d0e181e9461e782f22beee5de7e9e060",
 "page-15.webp": "34de895f8d28228c119c9f9ee72104530f65fbff5a5fb7dbce66a097e6ab814f",
 "page-16.webp": "2a2a06b82c2450f63906e1cb28974142db92afe87b7e74e2496c3ff1ab4ec6ee",
 "page-17.webp": "f0627928fbc797d7c4b0dfd7a3d45ded70eee62aeacf37f736b7e0f537ee8fe7",
 "page-18.webp": "4c032f2f4bcf6457d664eb7a459b406403d79808c2944e637d2d953163db3f2c",
 "page-19.webp": "07d0871f3e6609feac88280609c201670eade4603f61c7c7838fac2b901a9da3",
 "page-2.webp": "4af7cbf19715e1f940e82b618a7a1ea351f449389d1fd253e43b788e1e2fb1b3",
 "page-20.webp": "63dc4952d6a925918b98d18876ca08986c0f2aab798e540f31c52c9780d80a9b",
 "page-21.webp": "4a0c3ba8a75a1614125b367bae49df36839873ce92d8e3c51031852de8763f52",
 "page-22.webp": "f57468d2a94d1a6de2f700b265c96ba664da59d76f3a96dee2c18d8d893ab50d",
 "page-23.webp": "ff9c4e83b2c68c23943c442a0086df5297448e3ff30a30e341e329691951347d",
 "page-24.webp": "31bb50e42e844420fa1d19a5dc5351090b68678aaa72555ebe00562fd04b3116",
 "page-25.webp": "51043e2e7354565f1396f1cd16f0194aa278747d839b496f54948a875b9f9bca",
 "page-26.webp": "7b9417f2f882d676a06925e5bc484417c4ab2050e938df6d97ee33def2c3f230",
 "page-27.webp": "585d8158956ca7fa793fa9d0237472fb9810b6b12fa664e1ae08c5393696a7fc",
 "page-28.webp": "0ee57bef262781aebb03b052dae237eafd0782801fa193b4baf012c8ac84c287",
 "page-29.webp": "ab16dff9a5309c5632cd40c80811f5a5ae159ca40c81a8627024166a418ddd7b",
 "page-3.webp": "eeb71dbe6e85dd66a9c82829a20f04152570b3971a97ac8b7fbd470c02363512",
 "page-30.webp": "44602ac67d54e3664636f66c5f151b763890b87b411644fde3c0375255d9d021",
 "page-31.webp": "058a09a44d6fca0e3f08e56575ffc6108d7ba7bc663f0150149cafe20e90d383",
 "page-32.webp": "8de5af2c6483aac23701dcf5d7a5f9927e08bbb5f889824fcbbfe20575df24f1",
 "page-4.webp": "4b8b5622aa9aaebff18ef2d085a92afc4e523effb4470f9f72be045acd584f92",
 "page-5.webp": "648c73fbcf4b2a12d6a0234ff1ae6ada53329dd94243fd43decbc25460132d4d",
 "page-6.webp": "61c274e880c0eb72dc23332d3e23813b9d2b00dae09f4f3cefe7cd41cb78b173",
 "page-7.webp": "4ca113e9a157bd32cd7316459e2e3acd0551b7fc4f7b64c971cb70d701b3aa00",
 "page-8.webp": "5efde28411e1a6cfade1673cb3ecf25696efe995212f8a5d5388048cea030bfd",
 "page-9.webp": "55e91be2f79c3179d91d6f8480ae9c0efb2367a920d4766492e666c07ad22b78",
 "pages.js": "c367e65808628a6aa2cff40d8b2adc7cb069235a1aca3f59d190e837d277641f",
 "payment.js": "040488dfbb4119747972f7b9f0f73de1eb6885a3040a937c94556b31c4fa6511",
 "procedure.js": "dc934ae4e2e837155cd3ae3d0649c358b15d831b6302eea12479eb6c114d1347",
 "qr.js": "adec83c6db30cefec457640eda2a51262a4aa31016ce1fbba4b342d76203e56a",
 "road-credits.txt": "8f72e282bee249b85fa89b035b7cfd1934da4ff11b2d413076cfb59c9d027e3b",
 "rules.js": "1f0c425e59557568af6acf70761bd75b0a48785c53afe736564a6af0065cd62f",
 "style.css": "d2ea0c86ce6e7495670302e18671e9be9ae85c50f9e18947b81ea91e496d39fa",
 "symbols.js": "f86bf20c364602df16ac8367a2bf1f31c232fb5975004c28b2b1767aa470c476",
 "updates.js": "abcc87f18ed8a5ad5c352ab564cb51ff9feb2da149713d48ca843610189e4f98",
 "web.css": "2ea9b25b58ff320a2520170d82022df4c547596a1a31107b6c70a9f58f80c08d",
 "web.js": "045af66293b2c2072c0685da1b4642d614ca3a020c483799884d92fab0e088c8"
};
const urls=new Map(Object.keys(digests).map(k=>[new URL(k,ROOT).href,k]));
async function store(file,cache){
 const url=new URL(file,ROOT).href;
 // Use the exact entry document from this build, even on hosts which transform HTML.
 const response=file==='index.html'?new Response("<!doctype html>\n<html lang=\"ru\"><head>\n<meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\"><meta name=\"format-detection\" content=\"telephone=no\">\n<link rel=\"manifest\" href=\"./manifest.webmanifest\">\n<meta name=\"theme-color\" content=\"#f1f2f3\"><meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-app-title\" content=\"ДПС\"><meta name=\"referrer\" content=\"no-referrer\">\n<link rel=\"icon\" href=\"icon.svg\"><link rel=\"apple-touch-icon\" href=\"icon-180.png\">\n<title>Справочник ДПС</title><link rel=\"stylesheet\" href=\"style.css\">\n<script src=\"boot.js\"></script><link rel=\"stylesheet\" href=\"offline.css\"><link rel=\"stylesheet\" href=\"graphite.css\"><link rel=\"stylesheet\" href=\"guide.css\">\n<script defer src=\"data.js\"></script><script defer src=\"pages.js\"></script><script defer src=\"offline.js\"></script><script defer src=\"baseline.js\"></script><script defer src=\"updates.js\"></script><script defer src=\"payment.js\"></script><script defer src=\"symbols.js\"></script><script defer src=\"markings.js\"></script><script defer src=\"rules.js\"></script><script defer src=\"guide.js\"></script><script defer src=\"procedure.js\"></script><link rel=\"stylesheet\" href=\"cases.css\"><script defer src=\"cases.js\"></script><script defer src=\"app.js\"></script>\n<link rel=\"stylesheet\" href=\"web.css\"><link rel=\"stylesheet\" href=\"atlas.css\">\n<script defer src=\"qr.js\"></script><script defer src=\"bulletin.js\"></script><script defer src=\"web.js\"></script></head>\n<body>\n<header><div class=\"wrap top\">\n<button id=\"home\" aria-label=\"Справочник ДПС, на главную\"><img src=\"icon.svg\" width=\"38\" height=\"38\" alt=\"\"><b>Справочник ДПС</b></button>\n<nav id=\"tabs\" aria-label=\"Разделы\"></nav>\n<div class=\"tools\"><button id=\"updates\" class=\"square\" title=\"Обновления\" aria-label=\"Обновления\"></button><button id=\"theme\" class=\"square\" title=\"Переключить тему\" aria-label=\"Переключить тему\"></button><button id=\"print\" class=\"square\" aria-label=\"Книжка и PDF\" title=\"Книжка и PDF\"></button><button id=\"help\" class=\"square\" aria-label=\"О справочнике\" title=\"О справочнике\"></button></div>\n</div></header>\n<main class=\"wrap\">\n<div id=\"webStatus\" role=\"status\" hidden></div>\n<section class=\"searchPanel\" aria-labelledby=\"pageTitle\">\n<div class=\"sectionHeading\">\n<h1 id=\"pageTitle\">Штрафы ГИБДД</h1>\n<p id=\"subtitle\">База <time datetime=\"2026-12-15\">15.12.2026</time></p>\n</div>\n<label class=\"search\"><span id=\"lens\"></span><input aria-label=\"Поиск по статье, знаку, разметке или нарушению\" id=\"query\" type=\"search\" placeholder=\"Статья или нарушение\" autocomplete=\"off\" autocapitalize=\"off\" enterkeyhint=\"search\" spellcheck=\"false\"><button aria-label=\"Очистить поиск\" id=\"clear\" class=\"square\" hidden type=\"button\"></button><kbd>/</kbd></label>\n</section>\n<div class=\"layout\">\n<aside id=\"side\"><h2>Категории</h2><div id=\"cats\"></div><button id=\"sources\"></button></aside>\n<section class=\"results\" aria-labelledby=\"resultsTitle\">\n<div class=\"mobile\"><label class=\"picker\" id=\"catHolder\"><span id=\"mobileIcon\"></span><select id=\"category\" aria-label=\"Категория\"></select></label></div>\n<div class=\"sectionbar\"><h2 id=\"resultsTitle\">Все нарушения</h2><span id=\"total\" aria-live=\"polite\"></span>\n<label id=\"whoBox\" class=\"picker filter\"><span id=\"filterIcon\"></span><select id=\"who\" aria-label=\"Кто рассматривает дело\">\n<option value=\"\">Все полномочия</option><option value=\"И\">Инспектор</option><option value=\"Р\">Руководитель</option><option value=\"Р/С\">Руководитель или суд</option><option value=\"С\">Судья</option></select></label></div>\n<div id=\"procedureTopics\" role=\"group\" aria-label=\"Темы оформления\" hidden></div>\n<div id=\"helper\"></div>\n<div id=\"atlasWarning\" class=\"atlasTip\" hidden>Каталог ПДД сверен 17.12.2026. С 01.03.2027 действуют новые правила. <button data-feed=\"all\">Сверить изменения</button></div><div id=\"matchSymbols\" hidden></div>\n<div id=\"list\"></div>\n<footer>Памятка от 14.12.2026 · Для личного выявления<br>Независимый справочник. Проверь редакцию нормы на дату события.<br><button type=\"button\" data-install=\"yes\">Установка и QR-код</button></footer>\n</section></div></main>\n<dialog id=\"modal\" aria-labelledby=\"modalHead\"><div class=\"modalHeader\"><h2 id=\"modalHead\"></h2><button class=\"square\" id=\"close\" aria-label=\"Закрыть\"></button></div><div id=\"details\"></div></dialog>\n<input type=\"file\" accept=\".json,application/json\" hidden id=\"feedFile\"><div id=\"notice\" role=\"status\" hidden></div>\n</body></html>\n",{headers:{'Content-Type':'text/html; charset=utf-8'}}):await fetch(url,{cache:'no-store',credentials:'same-origin',redirect:'error'});
 if(!response.ok)throw Error('Cannot fetch '+file);
 const bytes=await response.clone().arrayBuffer();
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(x=>x.toString(16).padStart(2,'0')).join('');
 if(digest!==digests[file])throw Error('Incorrect version of '+file);
 await cache.put(url,response);
}
async function verifyCache(){
 const cache=await caches.open(release);
 const cached=new Set((await cache.keys()).map(k=>k.url));
 const pending=Array.from(urls).filter(([url])=>!cached.has(url)).map(pair=>pair[1]);
 async function next(){while(pending.length)await store(pending.shift(),cache)}
 await Promise.all(Array.from({length:5},next));
}
self.addEventListener('install',e=>e.waitUntil(verifyCache().catch(async err=>{
 const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 for(const client of clients)if(client.url.startsWith(ROOT))client.postMessage({offlineError:err.message});
 throw err;
})));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==release)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if(e.data==='activate')e.waitUntil(self.skipWaiting());
 if(e.data==='cache-check'&&e.ports[0])e.waitUntil(verifyCache().then(()=>e.ports[0].postMessage('ready'),()=>e.ports[0].postMessage('failed')));
});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);url.hash='';url.search='';
 const target=url.href===ROOT?new URL('index.html',ROOT).href:url.href;
 const file=urls.get(target);
 if(!file)return;
 e.respondWith((async()=>{
  const cache=await caches.open(release);
  const hit=await cache.match(target);
  if(hit)return hit;
  await store(file,cache);return await cache.match(target);
 })());
});
