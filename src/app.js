const $=s=>document.querySelector(s);
const app=$('#app'),dlg=$('#dlg');
const fresh=()=>({lang:null,screen:'welcome',approved:false,sort:'dist',hint:true,cmp:false,tab:'buys',role:'owner'});
let S=fresh(),T=TEXT.ky,opener=null;

/* Числа: 1 540 000 и 5,40 по-русски и по-кыргызски, 1,540,000 и 5.40 по-английски */
const num=(n,d=0)=>{const[a,b]=n.toFixed(d).split('.'),en=S.lang==='en';
 return a.replace(/\B(?=(\d{3})+$)/g,en?',':'\u00a0')+(b?(en?'.':',')+b:'')};
const q=n=>`<span class="n">${num(n)}</span>`;
const m=(n,d=0)=>`<span class="n">${num(n,d)}\u00a0${T.som}</span>`;

const P={
 shop:'<path d="M4 12v9h16v-9M9 21v-6h6v6M2 9l2.5-6h15L22 9M2 9c0 4 5 4 5 0 0 4 5 4 5 0 0 4 5 4 5 0 0 4 5 4 5 0"/>',
 check:'<path d="M19 10V3H5v19h7M9 8h6M9 12h3M14 17l2.7 2.8L22 14"/>',
 chart:'<path d="M3 3v18h18M7 15l4-5 3 3 6-7M15 6h5v5"/>',
 bag:'<path d="M2 8l3-5h14l3 5-1 13H3zM2 8h20M8 12c0 5 8 5 8 0"/>',
 down:'<path d="M5 9l7 7 7-7"/>',back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',
 x:'<path d="M5 5l14 14M19 5L5 19"/>',menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',tick:'<path d="M4 12.5l5 5L20 6.5"/>',
 box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
 user:'<path d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4 21c0-4.5 3.500-6 8-6s8 1.500 8 6"/>',
 again:'<path d="M4 5v5h5M4.500 10a8 8 0 111 7"/>'};
const I=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;

const btn=(a,label,c='btn')=>`<button class="${c}" data-a="${a}"><span>${label}</span></button>`;
const row=(a,ic,b,s,r='',c='')=>`<${a?`button data-a="${a}"`:'div'} class="row">${I(ic,c)}<span><b>${b}</b><small>${s}</small></span>${r}</${a?'button':'div'}>`;
const dl=rows=>`<dl class="dl">${rows.map(([k,v,c=''])=>`<div class="${c}"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const done=()=>`<span class="done">${I('tick')}${T.ok}</span>`;
const bar=()=>`<header class="wrap bar"><strong>${T.co}</strong><span class="tag">${T.demo}</span><button class="menu" id="menuBtn" data-a="menu" aria-haspopup="dialog" aria-label="${T.menu}"><span>${T.menu}</span>${I('menu')}</button></header>`;
const back=()=>`<button class="link back" data-a="back">${I('back')}${T.home}</button>`;
const page=(body,c='')=>`<div class="scr ${c}">${c==='morning'?`<svg class="sky" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">${WIDE}</svg>`:''}${bar()}<main class="wrap app">${body}</main></div>`;
const buyRow=()=>row('go:deal','check',T.cups+', '+T.ml,`${T.s1}. ${S.approved?T.ok:T.needs}`,m(32400),S.approved?'':'o');

/* Знак один и тот же на приветствии и в шапке, между ними он перелетает */
const MARK=`<svg class="mark" viewBox="0 0 50 44" aria-hidden="true"><g transform="translate(7.500 .5) skewX(-10)"><rect width="42" height="12" rx="3" fill="#0F5046"/><rect y="15.500" width="32.300" height="12" rx="3" fill="#1F7361"/><rect y="31" width="13.400" height="12" rx="3" fill="#29806D"/></g></svg>`;
/* Хребты для широкого экрана: приветствие и небо на главной */
const WIDE=`<path fill="url(#g1)" d="M0 452L90 420 150 432 235 380 300 398 395 352 452 384 520 370 610 432 690 462 760 440 850 396 905 408 985 350 1040 372 1130 322 1190 356 1270 338 1360 384 1440 362V900H0z"/>
 <path fill="url(#g2)" d="M0 306L70 346 128 340 205 392 262 398 350 452 418 448 500 500 552 494 640 546 760 590 880 560 1010 510 1120 520 1240 462 1330 470 1440 420V900H0z"/>
 <path fill="url(#gw)" d="M0 478L95 492 170 516 290 534 420 552 560 560 700 556 800 548 880 530 985 508 1050 478 1150 446 1225 398 1290 392 1370 336 1440 300V900H0z"/>`;

const V={
welcome:()=>`<main class="welcome play">
 <svg class="hills tall" viewBox="0 0 342 646" preserveAspectRatio="none" aria-hidden="true"><use href="#h1"/><use href="#h2"/><use href="#h3"/></svg>
 <svg class="hills wide" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">${WIDE}</svg>
 ${MARK}
 <h1 class="hello swap" tabindex="-1"><span class="k" lang="ky">Кош келиңиздер</span><span class="r" lang="ru" aria-hidden="true">Добро пожаловать</span><span class="e" lang="en" aria-hidden="true">Welcome</span></h1>
 <p class="word">PLATFORMA</p><div class="gap"></div>
 <p class="pick swap"><span class="k" lang="ky">Тилди тандаңыз</span><span class="r" lang="ru" aria-hidden="true">Выберите язык</span><span class="e" lang="en" aria-hidden="true">Choose your language</span></p>
 <div class="langs">${['ky','ru','en'].map(l=>`<button lang="${l}" data-a="start:${l}">${TEXT[l].name}</button>`).join('')}</div>
 <button class="replay" lang="ky" data-a="replay">${I('again')}Саламдашууну кайталоо</button></main>`,

intro:()=>`<header class="top"><div class="wrap"><span class="brand">${MARK}<span class="word">PLATFORMA</span></span><button class="nav" data-a="how">${T.how}</button>
 <button class="lang" id="langBtn" data-a="langs" aria-haspopup="dialog" aria-label="${T.lang}: ${T.name}"><span class="full">${T.name}</span><span class="short">${T.code}</span>${I('down')}</button><button class="in" id="loginBtn" data-a="login" aria-haspopup="dialog">${T.login}</button></div></header>
 <main><section class="hero photo"><div class="pic photo" role="img" aria-label="${T.photo}"></div><div class="txt"><h1 tabindex="-1">${T.h1}</h1><p>${T.lead}</p>
 <div class="cta">${btn('demo',T.try)}<span>${T.tryNote}</span></div></div></section>
 <section class="wrap how" id="how">${[['shop',T.q1,T.a1()],['check',T.q2,T.a2()],['chart',T.q3,T.a3]].map(([i,h,p])=>`<div>${I(i)}<h2>${h}</h2><p class="soft">${p}</p></div>`).join('')}</section>
 <section class="wrap faq"><h2>${T.faq}</h2><div class="card">${T.faqs.map(([h,p])=>`<details><summary>${h}${I('down')}</summary><p class="soft">${p}</p></details>`).join('')}</div></section></main>
 <footer class="wrap foot">${T.foot}</footer>`,

home:()=>page(`<h1 class="hi" tabindex="-1">${S.role==='owner'?T.hiOwner:T.hi}</h1>
 <section class="card sum"><dl class="figs"><div class="main"><dt class="when"><span>${T.sales}</span><span>${T.period}</span></dt><dd class="n"><span id="sales">${num(1540000)}</span>\u00a0<small>${T.som}</small></dd></div>
 <div><dt>${T.buys}</dt><dd>${m(980000)}</dd></div><div><dt>${T.clients}</dt><dd>47</dd></div></dl>
 <button class="tog" data-a="cmp" aria-expanded="${S.cmp}">${T.cmp}${I('down')}</button>
 ${S.cmp?`<table><thead><tr><th scope="col"><span class="sr">${T.metric}</span></th><th scope="col">${T.cmpH}</th><th scope="col">${T.diff}</th></tr></thead><tbody>
 ${[[T.sales,m(1370000),'+'+num(12.4,1)+'%'],[T.buys,m(929000),'+'+num(5.5,1)+'%'],[T.clients,39,'+8']].map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`:''}</section>
 <div class="doors"><button class="card door" data-a="go:market"><span><b>${T.market}</b><span class="soft">${T.marketD}</span></span>${CUPS}</button>
 <button class="card door" data-a="go:biz"><span><b>${T.biz}</b><span class="soft">${T.bizD}</span></span>${FOLDER}</button></div>
 <section class="sec"><div class="shead"><h2>${T.att}<span>${S.approved?1:2}</span></h2>
 ${S.hint&&!S.approved?`<div class="hint"><p>${T.hint()}</p><button class="x" data-a="nohint" aria-label="${T.close}">${I('x')}</button></div>`:''}</div>
 <div class="card list">${row('go:order','bag',T.order,T.cafe,m(48500))}${S.approved?'':row('go:deal','check',T.approve,T.s1,m(32400),'o')}</div></section>
 ${S.approved?`<section class="sec"><h2>${T.wait}</h2><div class="card list">${row('go:deal','box',T.cups,T.waitD,m(32400))}</div></section>`:''}`,'morning'),

market:()=>{const hot=k=>S.sort===k?'hot':'';
 const offers=[
 {km:3,sum:32400,h:T.s1,unit:5.4,del:T.incl,date:T.d25,st:S.approved?done():T.pend,b:btn('go:deal',T.openReq)},
 {km:12,sum:33000,h:T.s2,unit:5.2,del:m(1800),date:T.d26,st:T.more(),b:`<button class="btn2" id="termsBtn" data-a="terms" aria-haspopup="dialog">${T.terms}</button>`}
 ].sort((a,b)=>S.sort==='dist'?a.km-b.km:a.sum-b.sum);
 return page(`${back()}<div class="mhead"><div><h1 class="title" tabindex="-1">${T.cups}, <span class="n">${T.ml}</span></h1><p class="soft">${T.mSub()}</p></div>${CUPS}</div>
 <div class="sort"><div class="seg" role="group" aria-label="${T.sort}">${[['dist',T.byDist],['tot',T.byTot]].map(([k,l])=>`<button data-a="sort:${k}" aria-pressed="${S.sort===k}">${l}</button>`).join('')}</div><p class="soft">${S.sort==='dist'?T.sDist:T.sTot}</p></div>
 <div class="offers">${offers.map(o=>`<article class="card offer"><h2>${o.h}</h2>${dl([[T.dist,T.km(o.km),hot('dist')],[T.unit,m(o.unit,2)],[T.del,o.del],[T.date,o.date],[T.totDel,m(o.sum),'tot']])}<p class="st">${o.st}</p>${o.b}</article>`).join('')}</div>
 <p class="soft fair">${T.fair}</p>`)},

deal:()=>page(`${back()}<div class="deal"><div class="side"><h1 class="title" tabindex="-1">${S.approved?T.deal:T.approve}</h1><p class="soft">${T.s1}</p><div class="pack photo" aria-hidden="true"></div></div>
 <section class="card sheet"><div class="goods"><div class="thumb photo" aria-hidden="true"></div><div><h2>${T.cups}</h2><p class="soft">${T.ml}</p></div></div>
 ${dl([[T.qty,T.pcs()],[T.unit,m(5.4,2)],[T.del,T.incl],[T.date,T.d25],[T.tot,m(32400),'tot']])}
 <div class="act">${S.approved?`<div class="ok"><h2 id="okH" tabindex="-1">${I('tick')}${T.ok}</h2><ul>${T.okL.map(x=>`<li>${x}</li>`).join('')}</ul><div class="two">${btn('home',T.toHome)}${btn('buys',T.toBuys,'btn2')}</div></div>`
 :S.role==='owner'?`${btn('approve',T.cta())}<p>${T.ctaN}</p>`:`${btn('owner',T.asOwner)}<p>${T.empN}</p>`}</div></section></div>`),

order:()=>page(`<div class="mid">${back()}<h1 class="title" tabindex="-1">${T.order}</h1><p class="soft">${T.cafe}</p>
 <section class="card sheet"><div class="goods"><h2>${T.beans}</h2></div>${dl([[T.qty,T.kg(50)],[T.perKg,m(970)],[T.tot,m(48500),'tot']])}</section><p class="soft note">${T.orderN}</p></div>`),

biz:()=>{const tabs=[['buys',T.buys],['orders',T.orders],['stock',T.stock],['team',T.team]];
 const body={buys:()=>buyRow(),orders:()=>row('go:order','bag',T.order,`${T.cafe}. ${T.attn}`,m(48500)),
 stock:()=>row('','box',T.beans,T.inStock,T.kg(120))+row('','box',T.cups+', '+T.ml,T.inStock,T.pc(1400)),
 team:()=>row('','user',T.ownerN,`${T.owner}. ${T.ownerD}`)+row('','user',T.mgrN,T.mgrD)}[S.tab]();
 return page(`${back()}<div class="mhead"><h1 class="title" tabindex="-1">${T.biz}</h1>${FOLDER}</div>
 <div class="seg tabs" role="tablist" aria-label="${T.biz}">${tabs.map(([k,l])=>`<button role="tab" id="t-${k}" data-a="tab:${k}" aria-selected="${S.tab===k}" aria-controls="panel" tabindex="${S.tab===k?0:-1}">${l}</button>`).join('')}</div>
 <div class="card list" id="panel" role="tabpanel" aria-labelledby="t-${S.tab}">${body}</div>${S.tab==='stock'?`<p class="soft note">${T.stockN}</p>`:''}`)}
};

/* Отрисовка. Общая запись о закупке живёт в S.approved, все экраны читают её оттуда. */
function draw(focus){
 T=TEXT[S.lang]||TEXT.ky;document.documentElement.lang=S.lang||'ky';
 const open=[...app.querySelectorAll('details')].map(d=>d.open);
 app.innerHTML=V[S.screen]();
 if(open.length)app.querySelectorAll('details').forEach((d,i)=>d.open=!!open[i]);
 if(focus)$(focus)?.focus({preventScroll:focus==='h1'});
}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let shown='welcome';
function show(focus='h1'){
 /* Между приветствием и знакомством знак и надпись летят одним движением, в обе стороны */
 const dawn=[shown,S.screen].sort().join()==='intro,welcome';shown=S.screen;
 const run=()=>{draw(focus);scrollTo({top:0,behavior:'instant'});count()};
 if(calm.matches)return run();
 document.documentElement.classList.toggle('dawn',dawn);
 if(document.startViewTransition){
  const v=document.startViewTransition(run);v.ready.catch(()=>{});v.finished.catch(()=>{});return;
 }
 /* Браузеры без View Transitions: то же движение от старого места к новому */
 const box=()=>['.mark','.word'].map(k=>$(k)?.getBoundingClientRect()),old=dawn?box():[];
 run();
 if(dawn)box().forEach((n,i)=>{const o=old[i];if(!o||!n)return;
  $(['.mark','.word'][i]).animate([{transformOrigin:'0 0',transform:`translate(${o.x-n.x}px,${o.y-n.y}px) scale(${o.width/n.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:1050,easing:'cubic-bezier(.6,0,.08,1)'})});
 app.animate([{opacity:dawn?.4:0},{opacity:1}],{duration:dawn?600:250});
}
/* Сумма продаж один раз «набегает» при первом входе на главную */
function count(){
 const el=$('#sales');if(!el||S.counted||calm.matches)return;S.counted=true;
 const end=1540000,t0=performance.now(),step=t=>{if(!el.isConnected)return;const p=Math.min(1,Math.max(0,(t-t0)/800)),k=1-(1-p)**4;
  el.textContent=num(Math.round(end*(.6+.4*k)/1000)*1000);if(p<1)requestAnimationFrame(step)};
 requestAnimationFrame(step);
}
function go(screen){
 S.screen=screen;try{history.pushState({screen},'')}catch{}
 show();
}
addEventListener('popstate',e=>{
 if(dlg.open)dlg.close();
 const to=S.lang&&V[e.state?.screen]?e.state.screen:'welcome';
 S.screen=to;show();
});

function pop(html,corner=false){
 opener=document.activeElement?.id;dlg.className=corner?'corner':'';dlg.innerHTML=`<div class="dlg">${html}</div>`;dlg.showModal();
}
const head=h=>`<header><h2 id="dlgH">${h}</h2><button class="x" data-a="close" aria-label="${T.close}">${I('x')}</button></header>`;
const langList=()=>['ky','ru','en'].map(l=>`<button class="opt" lang="${l}" data-a="lang:${l}" ${S.lang===l?'aria-current="true"':''}>${TEXT[l].name}${S.lang===l?I('tick'):''}</button>`).join('');
dlg.addEventListener('close',()=>{if(opener)document.getElementById(opener)?.focus();opener=null});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

const A={
 start(l){S.lang=l;go('intro')},
 replay(){const w=$('.welcome');w.classList.remove('play');void w.offsetWidth;w.classList.add('play')},
 how(){$('#how').scrollIntoView()},
 langs(){pop(head(T.lang)+langList(),true)},
 lang(l){S.lang=l;const o=opener;opener=null;dlg.close();draw(o?'#'+o:'h1')},
 login(){pop(head(T.loginH)+`<p class="soft">${T.loginP}</p>`+[['owner',T.r1,T.r1d],['employee',T.r2,T.r2d],['future',T.r3,T.r3d]].map(([k,b,s])=>`<button class="opt" data-a="role:${k}"><span><b>${b}</b><small>${s}</small></span>${I('next')}</button>`).join(''))},
 role(r){S.role=r==='employee'?r:'owner';if(r==='employee')S.tab='buys';go({owner:'home',employee:'biz',future:'market'}[r])},
 owner(){S.role='owner';draw('.act .btn')},
 demo(){S.role='owner';go('home')},
 menu(){pop(head(T.menu)+['home','market','biz'].map(k=>`<button class="opt" data-a="go:${k}" ${S.screen===k?'aria-current="page"':''}>${T[k]}</button>`).join('')
  +`<button class="opt" data-a="go:intro">${T.about}</button><h3>${T.lang}</h3>${langList()}${btn('reset',T.reset,'btn2')}`,true)},
 close(){dlg.close()},
 go(s){go(s)},home(){go('home')},back(){go('home')},buys(){S.tab='buys';go('biz')},
 cmp(){S.cmp=!S.cmp;draw('.tog')},
 nohint(){S.hint=false;draw('.list .row')},
 sort(k){S.sort=k;draw(`[data-a="sort:${k}"]`);say($('.sort p').textContent)},
 tab(k){S.tab=k;draw('#t-'+k)},
 terms(){pop(head(T.s2)+dl([[T.cups,T.ml],[T.qty,T.pcs()],[T.unit,m(5.2,2)],[T.goodsSum,m(31200)],[T.del,m(1800)],[T.date,T.d26],[T.dist,T.km(12)],[T.tot,m(33000),'tot']])+`<p class="soft">${T.termsN}</p>${btn('close',T.close,'btn2')}`)},
 approve(){if(S.approved)return;S.approved=true;draw('#okH');$('.act').scrollIntoView({block:'nearest'})},
 reset(){S=fresh();go('welcome')}
};
const say=t=>{$('#live').textContent=t};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const[k,v]=b.dataset.a.split(':');
 if(dlg.open&&!['close','lang'].includes(k)){opener=null;dlg.close()}
 A[k](v);
});
document.addEventListener('keydown',e=>{
 const t=e.target.closest?.('[role=tab]');if(!t)return;
 const all=[...document.querySelectorAll('[role=tab]')],i=all.indexOf(t),n=all.length;
 const j={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];
 if(j!==undefined){e.preventDefault();all[j].click()}
});
try{history.replaceState({screen:'welcome'},'')}catch{}
draw();
