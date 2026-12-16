'use strict';
// Self-contained schematic symbols for the index and example signs on cards.
const signSources={
 "1": "https://www.consultant.ru/document/cons_doc_LAW_2709/b284ec5e9ad7be3925387bbb60d7916447e5f3fe/",
 "2": "https://www.consultant.ru/document/cons_doc_LAW_2709/f813c443e749db7b760a9fb7729a4e4ccdb2f3ea/",
 "3": "https://www.consultant.ru/document/cons_doc_LAW_2709/bf1f4781b8aa1172e9993c89c36db0dcdc88c495/",
 "4": "https://www.consultant.ru/document/cons_doc_LAW_2709/cfcce287ebd89cee09dc5b780337286c556b0978/",
 "5": "https://www.consultant.ru/document/cons_doc_LAW_2709/abf54a3a53893a59aab95ff7cfb06d2ce2b47435/",
 "6": "https://www.consultant.ru/document/cons_doc_LAW_2709/8e2220e5b0d5072a22fdce5e3294847b0c673773/",
 "8": "https://www.consultant.ru/document/cons_doc_LAW_2709/d507c6724f67c7a6ff27ba125eb7db3e4d36a3a6/"
};
const trafficSigns=(function(){
 const blue='#0954b0',red='#d3212a',black='#14181c',white='#fff';
 function box(x,y,w,h,fill,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+fill+'"/>'}
 function dot(x,y,r,fill){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'}
 function path(d,c,stroke){return '<path d="'+d+'" '+(stroke?'fill="none" stroke="'+c+'" stroke-width="'+stroke+'" stroke-linejoin="round" stroke-linecap="round"':'fill="'+c+'"')+'/>'}
 function txt(s,size,y){return '<text x="50" y="'+y+'" font-size="'+size+'" fill="'+black+'" font-family="Arial, sans-serif" font-weight="700" text-anchor="middle">'+s+'</text>'}
 const ring=dot(50,50,49,white)+dot(50,50,47,red),ban=ring+dot(50,50,37,white);
 const square=box(1,1,98,98,white,6)+box(4,4,92,92,blue,4);
 const disk=dot(50,50,49,white)+dot(50,50,46,blue);
 const arrow=path('M50 12 70 35H57V85H43V35H30Z',white);
 const diag=path('M20 20L80 80',red,9);
 const nopark=ring+dot(50,50,38,blue);
 const walking=dot(56,29,5,black)+path('M53 37 47 50 37 65 M47 50 57 55 62 66 M52 37 43 40 38 47 M52 38 57 45 65 49',black,5);
 const walkway=dot(57,24,7,white)+path('M52 35 46 53 30 77 M46 53 61 62 70 78 M49 38 38 42 30 53 M52 36 60 45 70 51',white,7);
 const walk=square+path('M50 9 94 87H6Z',white)+walking+path('M24 72H34L29 81H17ZM41 72H48L47 81H38ZM54 72H61L64 81H55ZM69 72H79L86 81H75Z',black);
 const triangle=path('M50 8 95 89H5Z',white,9)+path('M50 8 95 89H5Z',red,7)+path('M50 16 89 85H11Z',white);
 const disabled=dot(41,24,7,black)+path('M42 35 45 57H62L73 76 81 72 M44 44H60 M35 49A18 18 0 1 0 60 69',black,6);
 const plate=box(1,20,98,60,white,4)+box(3,22,94,56,black,4)+box(6,25,88,50,white,2);
 const bus=box(26,32,48,25,black,4)+box(29,35,9,10,white,1)+box(40,35,9,10,white,1)+box(51,35,9,10,white,1)+box(62,35,9,10,white,1)+dot(36,57,6,white)+dot(64,57,6,white)+dot(36,57,5,black)+dot(64,57,5,black);
 const saloon=path('M2 23V14L9 12 16 3H33L40 12 49 15V23Z',black)+path('M14 12 19 6H24V12ZM27 6H32L36 12H27Z',white)+dot(13,23,6,white)+dot(38,23,6,white)+dot(13,23,5,black)+dot(38,23,5,black);
 const towPlate=plate+path('M8 70H92',black,2)+path('M64 60V40H78L86 52H91V65H57V60Z',black)+path('M68 44H76L81 51H68Z',white)+path('M13 60H66',black,4)+dot(77,64,5,white)+dot(77,64,4,black)+dot(24,64,5,white)+dot(24,64,4,black)+path('M61 58L43 31H31',black,5)+path('M31 31V36L16 50M31 36L46 50',black,1.7)+group('translate(9 33) scale(.82)',saloon);
 function car(c,detail){detail=detail||white;return path('M7 57V46L12 36H28L33 46V57H30V62H24V58H16V62H10V57Z',c)+path('M12 46 15 39H25L28 46Z',detail)+dot(13,52,2,detail)+dot(27,52,2,detail)}
 function group(t,s){return '<g transform="'+t+'">'+s+'</g>'}
 const signs={};
 function add(code,title,art,tags){signs[code]={code:code,title:title,art:art,tags:tags||''}}
 add('1.1','Железнодорожный переезд со шлагбаумом',triangle+path('M31 55H69 M31 72H69 M35 51V76 M45 51V76 M55 51V76 M65 51V76',black,4),'переезд жд железная дорога');
 add('1.2','Железнодорожный переезд без шлагбаума',triangle+path('M27 67H72L67 61V45H54V58H46V53H42V58H37V55H39V50H29V55H31V62Z',black)+box(58,49,5,7,white)+dot(37,71,5,black)+dot(50,71,5,black)+dot(62,71,5,black)+dot(37,44,4,black)+dot(43,38,5,black)+dot(51,36,5,black),'поезд жд');
 add('2.1','Главная дорога',path('M50 2 98 50 50 98 2 50Z',white)+path('M50 4 96 50 50 96 4 50Z',black,2)+path('M50 15 85 50 50 85 15 50Z','#ffcf15'),'приоритет главная');
 add('2.4','Уступите дорогу',path('M5 10H95L50 90Z',white,10)+path('M5 10H95L50 90Z',red,8)+path('M13 14H87L50 82Z',white),'уступи приоритет');
 add('2.5','Движение без остановки запрещено',path('M31 3H69L97 31V69L69 97H31L3 69V31Z',white)+path('M33 8H67L92 33V67L67 92H33L8 67V33Z',red)+'<text x="50" y="61" fill="white" font-size="29" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" textLength="77" lengthAdjust="spacingAndGlyphs">STOP</text>','стоп stop');
 add('3.1','Въезд запрещён',ring+box(15,41,70,18,white),'кирпич');
 add('3.2','Движение запрещено',ban,'бублик');
 const turn=path('M35 78V38H59V26L79 43 59 60V49H46V78Z',black);
 const cycle=path('M40 60a13 13 0 1 1-26 0 13 13 0 1 1 26 0 M86 60a13 13 0 1 1-26 0 13 13 0 1 1 26 0 M27 60 41 39 50 60H27 M41 39H63L50 60 M73 60 60 31H68 M34 35H45',white,4);
 add('3.9','Движение на велосипедах запрещено',ban+group('translate(8 7) scale(.84)',cycle.replace(/#fff/g,black))+diag,'велосипед велосипедист');
 add('3.10','Движение пешеходов запрещено',ban+group('translate(4 4) scale(.92)',walkway.replace(/#fff/g,black))+diag,'пешеход');
 add('3.18.1','Поворот направо запрещён',ban+turn+diag,'вправо');
 add('3.18.2','Поворот налево запрещён',ban+group('translate(100 0) scale(-1 1)',turn)+path('M20 80L80 20',red,9),'влево');
 add('3.19','Разворот запрещён',ban+path('M69 77V42a19 19 0 0 0-38 0v8H21L36 68 51 50H41v-8a9 9 0 0 1 18 0v35Z',black)+diag,'разворот');
 add('3.20','Обгон запрещён',ban+group('translate(13 1)',car(red))+group('translate(47 1)',car(black)),'обгон встречка');
 const truck=box(18,29,28,32,red,2)+box(20,39,24,12,white,1)+box(20,60,6,6,red)+box(38,60,6,6,red)+dot(23,56,2,white)+dot(41,56,2,white);
 add('3.22','Обгон грузовым автомобилям запрещён',ban+truck+group('translate(47 2)',car(black)),'обгон грузовик встречка');
 add('3.24','Ограничение максимальной скорости',ban+txt('60',49,67),'скорость превышение');
 add('3.27','Остановка запрещена',nopark+diag+path('M20 80L80 20',red,9),'крест стоянка');
 add('3.28','Стоянка запрещена',nopark+diag,'парковка');
 add('3.29','Стоянка запрещена по нечётным числам месяца',nopark+box(46,23,8,54,white)+diag);
 add('3.30','Стоянка запрещена по чётным числам месяца',nopark+box(39,23,8,54,white)+box(53,23,8,54,white)+diag);
 add('4.1.1','Движение прямо',disk+arrow,'только прямо');
 const right=path('M31 82V37H58V24L82 44 58 64V51H45V82Z',white);
 const straightRight=path('M32 85V30H20L39 10 58 30H46V47H64V35L85 54 64 73V61H46V85Z',white);
 add('4.1.2','Движение направо',disk+right,'только направо');
 add('4.1.4','Движение прямо или направо',disk+straightRight,'направо прямо');
 add('4.4.1','Велосипедная дорожка',disk+cycle);
 add('4.5.1','Пешеходная дорожка',disk+walkway);
 add('5.1','Автомагистраль',box(11,1,78,98,white,6)+box(14,4,72,92,'#087453',4)+path('M27 86 43 15H48L41 86Z M73 86 57 15H52L59 86Z M20 37H80V43H20Z M24 43H30V57H24Z M70 43H76V57H70Z',white),'магистраль');
 add('5.5','Дорога с односторонним движением',square+arrow,'односторонняя');
 const sideArrow=box(1,23,98,54,white,4)+box(4,26,92,48,blue,3)+path('M13 44H65V33L88 50 65 67V56H13Z',white);
 add('5.7.1','Выезд на дорогу с односторонним движением',sideArrow,'односторонняя вправо');
 add('5.7.2','Выезд на дорогу с односторонним движением',group('translate(100 0) scale(-1 1)',sideArrow),'односторонняя влево');
 add('5.14.1','Полоса для маршрутных транспортных средств',square+path('M23 15V30M23 43V58M23 71V86',white,5)+path('M60 11 73 25H64V40H56V25H47Z',white)+box(38,44,44,34,white,5)+box(42,48,36,14,blue,2)+dot(46,70,3,blue)+dot(74,70,3,blue)+box(41,75,7,9,white)+box(72,75,7,9,white),'выделенка автобусная полоса');
 const stop=box(13,1,74,98,white,5)+box(16,4,68,92,blue,3)+box(22,10,56,70,white,2);
 const single=path('M45 85V29H33L50 11 67 29H55V85Z',white);
 add('5.15.1','Направления движения по полосам',square+group('translate(3 0) scale(.47 1)',single)+group('translate(50 0) scale(.47 1)',right)+path('M50 15V30M50 43V58M50 71V86',white,3),'стрелки полосы');
 add('5.15.2','Направления движения по полосе',square+straightRight,'стрелки полоса');
 add('5.16','Место остановки автобуса и (или) троллейбуса',stop+bus,'остановка общественного транспорта');
 add('5.17','Место остановки трамвая',stop+group('translate(-5 9) scale(1.1 .9)',bus)+path('M50 37 40 29 50 21 60 29Z M24 67H76',black,3),'трамвай');
 add('5.18','Место стоянки легковых такси',stop+txt('ТАКСИ',14,34)+group('translate(26 39) scale(.93)',saloon)+box(46,39,9,4,black),'такси');
 add('5.19.1','Пешеходный переход',group('translate(100 0) scale(-1 1)',walk),'зебра');
 add('5.19.2','Пешеходный переход',walk,'зебра');
 add('5.21','Жилая зона',box(9,1,82,98,white,5)+box(12,4,76,92,blue,3)+path('M14 37 31 18 49 37H45V62H17V37ZM12 87H88V94H12Z',white)+box(22,38,7,7,blue)+box(32,48,7,14,blue)+group('translate(48 7)',car(white,blue))+group('translate(30 45) scale(.5)',walkway)+dot(40,78,4,white),'двор');
 add('6.3.1','Место для разворота',square+path('M76 85V40A26 26 0 0 0 24 40V53H12L31 76 50 53H38V40a12 12 0 0 1 24 0V85Z',white),'разворот');
 add('6.4','Парковка (парковочное место)',square+path('M33 84V16H55a22 22 0 0 1 0 44H46V84ZM46 28V48H55a10 10 0 0 0 0-20Z',white),'паркинг');
 add('6.16','Стоп-линия',plate+txt('СТОП',30,61),'стоп линия');
 add('8.17','Инвалиды',plate+group('translate(14 14) scale(.71)',disabled),'инвалид');
 add('8.24','Работает эвакуатор',towPlate,'эвакуация задержание тс');
 return signs;
})();
function signImage(n){
 return '<svg class="roadDrawing" aria-hidden="true" viewBox="0 0 100 100" width="40" height="40">'+(trafficSigns[n]||markings[n]).art+'</svg>';
}
