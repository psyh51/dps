'use strict';
// Only the public bulletin verification key belongs in the browser.
const bulletinKey='MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAsBGUy1iWXOoZIQYYh0rFdJUrbce3sgSkOM/410OM57Pj3jKM2pjSLak0N8UCsbeVQs4XsEScSbMN7KD6G0W9EqOt04dzxlxsqQHG37E0Nu/KHTeQfeMXMQxK0MrGqjTXsNK1sAgS+vj4WEurN4lVBuYbu7ztPZUflO2Yp/12hCakFyXXa7VJmojjCgSFJT5RbVFZ/ludR5P3l2OhpMVETgPD+/NPn30b8BRi1Ln3A3TP5oTM2gzk4/Y0k0QcIm+IaAhSNxbYxeRnv+tj50mLNN6ZxFQG8h+GtPfNOeGy/hU9KDCe6YjxFfUbCq0Wa9B4/+LD/GBQt6WWrumStvhox1mPW95rgOm2dQU3i3F5kyPPSPt76nLeQxe9NKr20NAK8QsloDE8BP3keJ3gY+Tj8MNzZoZbIaBBm4LRNa08bw0p30eUaZixKXW/i3NBx9T7xBAR8TGMsJapdvhNW6badV9mh0rPdwKF3fA0okEtf9QszUt3pIerkw8L9Tj3cXNvAgMBAAE=';
function verifyFields(condition){
 if(!condition)throw new Error('Invalid bulletin');
}
async function decodeEdition(raw,items){
 const valid=verifyFields;
 function fields(o,allowed){
  valid(o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>allowed.split(' ').includes(k)));
 }
 function str(v,max){valid(typeof v==='string'&&v.length<=max&&v.trim()&&!/[<>]/.test(v))}
 function date(v){valid(typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&new Date(v).toISOString().slice(0,10)===v)}
 function bytes(v){str(v,524288);return Uint8Array.from(atob(v),x=>x.charCodeAt(0))}
 valid(typeof raw==='string'&&new TextEncoder().encode(raw).length<=524288);
 const envelope=JSON.parse(raw);
 fields(envelope,'payload signature');
 const data=bytes(envelope.payload),sig=bytes(envelope.signature);
 const key=await crypto.subtle.importKey('spki',bytes(bulletinKey),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 valid(await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,sig,data));
 const update=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));
 fields(update,'schema revision issued entries');
 valid(update.schema===1&&Number.isSafeInteger(update.revision)&&update.revision>=2);
 date(update.issued);valid(update.issued>='2026-12-15');
 valid(Array.isArray(update.entries)&&update.entries.length>0&&update.entries.length<=600);
 const ids=new Map(items.map(r=>[r.id,r])),seen=new Set();
 for(const e of update.entries){
  fields(e,'id from until title act body source targets patch');
  str(e.id,80);valid(/^[a-z0-9-]+$/.test(e.id)&&!seen.has(e.id));seen.add(e.id);
  date(e.from);if('until' in e){date(e.until);valid(e.until>e.from)}
  str(e.title,180);str(e.act,420);str(e.body,3000);str(e.source,768);
  valid(/^https:\/\/www\.consultant\.ru\/document\/[a-z0-9_\/-]+$/i.test(e.source));
  valid(Array.isArray(e.targets)&&e.targets.every(id=>ids.has(id))&&new Set(e.targets).size===e.targets.length);
  if(!('patch' in e))continue;
  valid(e.patch&&typeof e.patch==='object'&&!Array.isArray(e.patch));
  for(const [id,patch] of Object.entries(e.patch)){
   valid(e.targets.includes(id));
   fields(patch,ids.get(id).a?'s o t d x hidden':id.startsWith('uk-264-1-')?'check costs ban t d x hidden':'t d x hidden');
   valid(Object.keys(patch).length>0);
   for(const [name,v] of Object.entries(patch)){
    if(name==='hidden')valid(typeof v==='boolean');
    else if(name==='o')valid(['И','С','Р','И*','Р/С'].includes(v));
    else if(name==='ban')valid(Number.isInteger(v)&&v>0&&v<=100);
    else if(name==='costs'){valid(Array.isArray(v)&&v.length&&v.length<=12);v.forEach(t=>str(t,350))}
    else str(v,name==='d'?3000:600);
   }
  }
 }
 return update;
}
function newerEdition(next,current){return next.revision>current.revision&&next.issued>=current.issued}
