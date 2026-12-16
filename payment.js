'use strict';
// КоАП РФ, ч. 1.3 ст. 32.2. Ключ — статья, значение — части или вся статья.
// Эти правила относятся только к главе 12 и к уплате по указанной норме.
const payExceptions = {
 '12.1':['1.1'], '12.7':['2','4'], '12.8':'*', '12.9':['6','7'], '12.10':'*',
 '12.12':['3'], '12.15':['5'], '12.16':['3.1'], '12.23':['4','5','6'],
 '12.24':'*', '12.26':'*', '12.27':['3']
};
function excluded(a,p){
 const parts=payExceptions[a];
 return parts==='*'||(Array.isArray(parts)&&parts.indexOf(String(p))!==-1);
}
// Read only the monetary term of the sanction, never dates, years or hours.
// Unknown formats must not silently produce a misleading payment.
function fineBounds(text){
 const raw=String(text).replace(/[\u00a0\u202f]/g,' ').trim();
 const m=raw.match(/^(?:(?:пред\.|предупреждение|арест [^*]+?)\s+или\s+)?(?:штраф\s+)?(\d{1,3}(?: \d{3})+|\d+)(?:\s*[-–—]\s*(\d{1,3}(?: \d{3})+|\d+))?\s*(?:₽|руб\.?|рублей)?\s*\*?\s*(?:$|(?:или\s+|\+\s*)(?:ЛП|лишение|арест|ОР|обязательные работы|конфискация)(?: |$))/i);
 if(!m)return null;
 const lo=Number(m[1].replace(/ /g,'')),hi=Number((m[2]||m[1]).replace(/ /g,''));
 return lo>0 && hi>=lo && Number.isSafeInteger(hi*100)?[lo,hi]:null;
}
function kopecks(k){
 const whole=String(Math.floor(k/100)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
 return whole+(k%100?','+('0'+k%100).slice(-2):'');
}
function payable(bounds){
 const first=kopecks(bounds[0]*75), last=kopecks(bounds[1]*75);
 return (first===last?first:first+'–'+last)+'\u00a0₽';
}
function payLine(r){
 if(!/^12\.\d+(?:\.\d+)?$/.test(r.a))return '';
 const bounds=fineBounds(r.s);
 if(!bounds)return '';
 const off=excluded(r.a,r.p);
 const range=bounds[0]!==bounds[1];
 const text=off?'Без скидки':'<span>Со скидкой 25%</span><strong>'+payable(bounds)+'</strong>';
 const basis=off?'Нарушение входит в перечень исключений. Если назначен штраф, его платят полностью.':
  'Можно уплатить 75% штрафа не позднее 30 дней со дня вынесения постановления. При отсрочке или рассрочке штраф платят полностью.'+
  (/Пред\.|Предупреждение/i.test(r.s)?' При предупреждении платить не нужно.':'');
 const calc=range&&!off?'<label>Штраф по постановлению, ₽<input class="amountEntry" inputmode="numeric" type="text" autocomplete="off" maxlength="12" data-lo="'+bounds[0]+'" data-hi="'+bounds[1]+'" placeholder="'+kopecks(bounds[0]*100)+'–'+kopecks(bounds[1]*100)+'"></label><output aria-live="polite"></output>':'';
 return '<details class="payment '+(off?'full':'reduced')+'"><summary>'+text+'</summary><div class="payInfo">'+calc+basis+
  (off?'':'<p>Если копия пришла заказным письмом после истечения срока, его можно восстановить по ходатайству. Его подают тому, кто вынес постановление.</p>')+
  outlet('32.2','Ч. 1.3 ст. 32.2 КоАП РФ','paySource')+'</div></details>';
}
document.addEventListener('input',function(e){
 const el=e.target;
 if(!el.classList.contains('amountEntry'))return;
 const s=el.value.trim().replace(/[ \u00a0\u202f]/g,'');
 const lo=Number(el.dataset.lo),hi=Number(el.dataset.hi),value=Number(s);
 const valid=/^\d+$/.test(s)&&value>=lo&&value<=hi;
 const out=el.closest('.payInfo').querySelector('output');
 out.textContent=!s?'':valid?'К оплате '+payable([value,value]):'Введи целое число от '+kopecks(lo*100)+' до '+kopecks(hi*100)+' ₽';
 out.classList.toggle('amountError',!valid);
});
function cameraFine(r){
 return !r.replaced&&['3-6','4-11','4-16'].includes(r.id)?'При автофиксации — 7 500 ₽ без скидки.':'';
}
// These supplementary amounts are part of the static notes, not the driver's fine.
function notePay(h,body){
 if(/Способ фиксации|Автофиксация/.test(h)&&body.includes('7 500 ₽'))
  return '<p class="payAside full">При автофиксации — без скидки.</p>';
 if(!/Часть 3 ст\. 12\.23|Москва и Санкт-Петербург/.test(h))return '';
 const amounts=body.match(/\d{1,3}(?: \d{3})+/g)||[];
 if(!amounts.length)return '';
 const lines=Array.from(new Set(amounts)).map(s=>{
  const n=Number(s.replace(/ /g,''));
  return '<span>'+kopecks(n*100)+' ₽ → <strong>'+payable([n,n])+'</strong></span>';
 });
 return '<div class="payAside reduced">Со скидкой 25% за 30 дней'+lines.join('')+'</div>';
}
// This is an optional reading aid. It never determines the legal qualification.
function level(r){
 if(r.num||/ЛП|лишени[ея]|арест|обязательные работы|конфискаци/i.test(r.s||'')||/(^|\s)ОР(\s|$)/.test(r.s||''))return 'severe';
 const bounds=fineBounds(r.s);
 if(bounds)return bounds[1]>1500?'raised':'standard';
 return '';
}
function heading(r,tag,title){
 const l=level(r);
 const label={standard:'Обычный уровень',raised:'Повышенный уровень',severe:'Высокий уровень'};
 return '<'+tag+(l?' class="grade '+l+'"':'')+'>'+(l?'<span class="srGrade">'+label[l]+'. </span>':'')+esc(title||r.t)+'</'+tag+'>';
}
function ownerText(key){
 if(key==='Р/С')return '<span><span class="role manager">Руководитель</span> или <span class="role court">суд</span></span>';
 const cls={'И':'inspector','И*':'inspector','Р':'manager','С':'court'}[key];
 return '<span class="role '+cls+'">'+esc(owners[key])+'</span>';
}
function legend(){
 show('Цвета в справочнике',
  '<section class="colorKey"><h3>Название нарушения</h3>'+
  '<p>Условная шкала по самому строгому наказанию в карточке. Это подсказка для поиска. Юридическую квалификацию определяют по закону.</p>'+
  '<div class="grade standard">Обычный уровень</div><p>Предупреждение или штраф до 1 500 ₽ включительно.</p>'+
  '<div class="grade raised">Повышенный уровень</div><p>Штраф может превышать 1 500 ₽. Более строгих санкций в карточке нет.</p>'+
  '<div class="grade severe">Высокий уровень</div><p>Возможны лишение права управления, арест, обязательные работы или конфискация. Также выделены статьи УК РФ.</p>'+
  '<h3>Кто рассматривает дело</h3><div class="roleList">'+['И','Р','С','Р/С'].map(k=>'<div>'+ownerText(k)+'</div>').join('')+'</div>'+
  '<p>Нажми на должность в списке, чтобы проверить полномочия. Звёздочка у инспектора напоминает о возможной передаче полномочий региону.</p>'+
  '<h3>Оплата</h3><div class="reduced">Со скидкой 25%</div><p>Ниже полной суммы указано, сколько платить за 30 дней со дня вынесения постановления. Нажми на сумму со скидкой для условий и расчёта по диапазону.</p>'+
  '<div class="full">Без скидки</div><p>Нарушение входит в перечень исключений по ч. 1.3 ст. 32.2 КоАП РФ.</p>'+outlet('32.2','Ст. 32.2 · КонсультантПлюс','modalLink')+'</section>');
}
