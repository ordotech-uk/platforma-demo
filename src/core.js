/* Ядро: язык, числа, даты, состояние, экранирование */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
let S=null,DB=null;                       // S — состояние экрана, DB — данные примера
const LANGS={ky:'Кыргызча',ru:'Русский',en:'English'},CODE={ky:'КЫР',ru:'РУС',en:'ENG'};
const lang=()=>S?.lang||'ky';
/* Перевод. Подстановки {x} вставляются как готовая разметка, поэтому чужой текст сначала проходит esc. */
const t=(k,v)=>{let s=DICT[lang()][k];if(s===undefined){(window.__miss??=new Set()).add(k);s=k}return v?s.replace(/\{(\w+)\}/g,(_,n)=>v[n]??''):s};
const TR={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ө:'o',ү:'u',ң:'ng'};
const WORDS={Трейд:'Trade',Сервис:'Service',Карго:'Cargo',Импорт:'Import',Кофе:'Coffee',Пак:'Pack'};
const latin=s=>s.replace(/Трейд|Сервис|Карго|Импорт|Кофе(?![а-я])|Пак(?![а-я])/g,w=>WORDS[w]).replace(/[а-яёөүң]/gi,c=>{const l=c.toLowerCase(),r=TR[l]??c;return c===l?r:r.charAt(0).toUpperCase()+r.slice(1)});
/* Значение данных: '@ключ' — перевод, '~Имя' — имя собственное, иначе введённый человеком текст */
const raw=v=>{v=String(v??'');return v[0]==='@'?t(v.slice(1)).replace(/&nbsp;/g,'\u00a0'):v[0]==='~'?(lang()==='en'?latin(v.slice(1)):v.slice(1)):v};
const tx=v=>esc(raw(v));

const num=(n,d=0)=>{const neg=n<0,[a,b]=Math.abs(n).toFixed(d).split('.'),en=lang()==='en';
 return(neg?'−':'')+a.replace(/\B(?=(\d{3})+$)/g,en?',':'\u00a0')+(b?(en?'.':',')+b:'')};
const dec=n=>Number.isInteger(+n)?0:2;
const mt=(n,d)=>num(n=Math.round(n*100)/100,d??dec(n))+'\u00a0'+t('som');
const m=(n,d)=>`<span class="n">${mt(n,d)}</span>`;
const qt=(n,u)=>num(n,Number.isInteger(+n)?0:1)+'\u00a0'+t('u_'+u);
const q=(n,u)=>`<span class="n">${qt(n,u)}</span>`;
const pct=(a,b)=>b?`${a>=b?'+':'−'}${num(Math.abs((a-b)/b*100),1)}%`:null;

/* Даты хранятся как ГГГГ-ММ-ДД и не зависят от часового пояса */
const MON={ru:'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' '),ky:'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'.split(' '),en:'January February March April May June July August September October November December'.split(' ')};
const addDays=(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const daysBetween=(a,b)=>Math.round((new Date(b+'T12:00:00Z')-new Date(a+'T12:00:00Z'))/864e5);
const dt=(d,year)=>{if(!d)return t('noDate');const[y,mo,da]=d.split('-').map(Number),M=MON[lang()][mo-1],Y=year??y!==2026;
 return lang()==='ky'?`${Y?y+'-жылдын\u00a0':''}${da}-${M}${Y?'ы':''}`:`${da}\u00a0${M}${Y?'\u00a0'+y:''}`};
const range=(a,b)=>{if(a===b)return dt(a);const[ya,ma,da]=a.split('-').map(Number),[yb,mb,dbb]=b.split('-').map(Number);
 return ya===yb&&ma===mb?(lang()==='ky'?`${da}–${dt(b)}`:`${da}–${dt(b)}`):`${dt(a)} – ${dt(b)}`};

/* Сохранение на этом устройстве. «Начать заново» стирает только этот ключ. */
const KEY='platforma-demo-1.0',VER=3;
let saveT;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify({v:VER,S:{...S,busy:null,sheet:null,toast:null},DB}))}catch{}},250)};
const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));return x?.v===VER&&x.S.lang?x:null}catch{return null}};
const wipe=()=>{clearTimeout(saveT);try{localStorage.removeItem(KEY)}catch{}};
const freshState=()=>({lang:null,r:{n:'welcome'},actor:'ivan',company:'ala',start:'home',today:'2026-12-24',net:'ok',hints:{},f:{},err:{},counted:false,
 place:'bishkek',search:{q:'',cat:'',kind:'',when:'',vol:'',sort:'dist'},cmp:[],cmpNeed:null,period:{k:'month'},cards:{},tab:{},auth:{},show:{}});
let uid=1000;const id=p=>p+(DB.seq=(DB.seq||uid)+1);
