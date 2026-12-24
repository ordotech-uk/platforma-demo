/* Общие детали интерфейса */
const P={
 shop:'<path d="M4 12v9h16v-9M9 21v-6h6v6M2 9l2.5-6h15L22 9M2 9c0 4 5 4 5 0 0 4 5 4 5 0 0 4 5 4 5 0 0 4 5 4 5 0"/>',
 check:'<path d="M19 10V3H5v19h7M9 8h6M9 12h3M14 17l2.7 2.8L22 14"/>',
 chart:'<path d="M3 3v18h18M7 15l4-5 3 3 6-7M15 6h5v5"/>',
 bag:'<path d="M2 8l3-5h14l3 5-1 13H3zM2 8h20M8 12c0 5 8 5 8 0"/>',
 down:'<path d="M5 9l7 7 7-7"/>',back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',
 x:'<path d="M5 5l14 14M19 5L5 19"/>',menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',tick:'<path d="M4 12.5l5 5L20 6.5"/>',
 box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
 user:'<path d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4 21c0-4.5 3.500-6 8-6s8 1.500 8 6"/>',
 again:'<path d="M4 5v5h5M4.500 10a8 8 0 111 7"/>',home:'<path d="M3 11l9-8 9 8M5.500 9.500V21h13V9.500M10 21v-6h4v6"/>',brief:'<path d="M3 8h18v12H3zM8.500 8V4.500h7V8M3 13h18"/>',chat:'<path d="M3 4h18v13H10l-5 4v-4H3z"/>',
 bell:'<path d="M6 10a6 6 0 0112 0c0 6 2.500 7 2.500 7h-17S6 16 6 10zM10 20.500h4"/>',find:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',plus:'<path d="M12 4v16M4 12h16"/>',flag:'<path d="M5 21V4h13l-3 4.500 3 4.500H5"/>',doc:'<path d="M6 2.500h8l5 5V21.500H6zM14 2.500v5h5M9 12.500h7M9 16.500h7"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 8.500c-4-2-6.500.500-5 2.500s6 1 5.500 3.500-4 2.500-6.500 1"/>',team:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M15.500 4.800a3.500 3.500 0 010 6.500M17.500 14.300c2.500.700 4 2.600 4 5.700"/>',gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 pin:'<path d="M12 21.500s7-6.500 7-12a7 7 0 00-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9.500" r="2.500"/>',up:'<path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/>',dn:'<path d="M12 4v15M5.500 12.500L12 19l6.500-6.500"/>',eye:'<path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',clip:'<path d="M20 11.500l-8 8a5 5 0 01-7-7l8.500-8.500a3.300 3.300 0 014.700 4.700L10 17a1.600 1.600 0 01-2.300-2.300l7.300-7.200"/>',
 star:'<path d="M9 12.500l2.200 2.200L15.500 10M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z"/>',cal:'<path d="M4 5.500h16V21H4zM4 10h16M8.500 3v4M15.500 3v4"/>',load:'<path d="M12 3v12M6.500 10l5.500 5.500 5.500-5.500M4 20.500h16"/>',idea:'<path d="M9 17.500h6M10 21h4M8.500 14.500c-2-1.300-3-3.200-3-5.500a6.500 6.500 0 0113 0c0 2.300-1 4.200-3 5.500v3h-7z"/>'};
const I=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
const MARK=`<svg class="mark" viewBox="0 0 50 44" aria-hidden="true"><g transform="translate(7.500 .5) skewX(-10)"><rect width="42" height="12" rx="3" fill="#0F5046"/><rect y="15.500" width="32.300" height="12" rx="3" fill="#1F7361"/><rect y="31" width="13.400" height="12" rx="3" fill="#29806D"/></g></svg>`;
const WIDE=`<path fill="url(#g1)" d="M0 452L90 420 150 432 235 380 300 398 395 352 452 384 520 370 610 432 690 462 760 440 850 396 905 408 985 350 1040 372 1130 322 1190 356 1270 338 1360 384 1440 362V900H0z"/>
 <path fill="url(#g2)" d="M0 306L70 346 128 340 205 392 262 398 350 452 418 448 500 500 552 494 640 546 760 590 880 560 1010 510 1120 520 1240 462 1330 470 1440 420V900H0z"/>
 <path fill="url(#gw)" d="M0 478L95 492 170 516 290 534 420 552 560 560 700 556 800 548 880 530 985 508 1050 478 1150 446 1225 398 1290 392 1370 336 1440 300V900H0z"/>`;
const btn=(a,label,c='btn',o='')=>`<button class="${c}" data-a="${a}" ${S.busy===a?'aria-busy="true"':''} ${o}><span>${S.busy===a?t('wait'):label}</span></button>`;
const b2=(a,label,o)=>btn(a,label,'btn2',o);
const lk=(a,label,o='')=>`<button class="link" data-a="${a}" ${o}>${label}</button>`;
const row=(a,ic,b,s,r='',c='')=>`<${a?`button data-a="${a}"`:'div'} class="row">${ic?(ic[0]==='<'?ic:I(ic,c)):'<i></i>'}<span><b>${b}</b>${s?`<small>${s}</small>`:''}</span>${r!==''?`<span class="end">${r}</span>`:''}</${a?'button':'div'}>`;
const dl=rows=>`<dl class="dl">${rows.filter(Boolean).map(([k,v,c=''])=>`<div class="${c}"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const card=(x,c='')=>`<section class="card box ${c}">${x}</section>`;
const list=rows=>`<div class="card list">${rows.join('')}</div>`;
const sec=(h,x,side='')=>`<section class="sec"><div class="shead"><h2>${h}</h2>${side}</div>${x}</section>`;
const empty=(h,x='',a='')=>`<div class="card box none">${h?`<h2>${h}</h2>`:''}${x?`<p class="soft">${x}</p>`:''}${a?`<div class="acts">${a}</div>`:''}</div>`;
const st=(k,c='')=>`<span class="stt ${c}">${k}</span>`;
const back=(l)=>`<button class="link back" data-a="back">${I('back')}${l||t('back')}</button>`;
const head=(h,s='',a='')=>`<div class="hd"><div><h1 class="title" tabindex="-1">${h}</h1>${s?`<p class="soft">${s}</p>`:''}</div>${a?`<div class="acts">${a}</div>`:''}</div>`;
const tabs=(name,items,def)=>{const v=S.tab[name]??def??items[0][0];return`<div class="seg tabs" role="tablist">${items.map(([k,l])=>`<button role="tab" id="tb-${name}-${k}" data-a="tab:${name}:${k}" aria-selected="${v===k}" tabindex="${v===k?0:-1}">${l}</button>`).join('')}</div>`};
const tabv=(name,def)=>S.tab[name]??def;
const avatar=(name,c='')=>`<span class="ava ${c}" aria-hidden="true">${esc([...raw(name).replace(/[«»"]/g,'')][0]||'•')}</span>`;
const logo=c=>c.logo?`<img class="ava" src="${c.logo}" alt="">`:avatar(c.name);

/* Поля форм: значения живут в S.f[форма], поэтому не теряются при ошибке, потере связи и смене языка */
const F=(f,d)=>{if(!S.f[f])S.f[f]={...d};return S.f[f]};
const getF=(f,k)=>k.split('.').reduce((o,x)=>o?.[x],S.f[f]);
const fld=(f,k,label,o={})=>{const v=getF(f,k)??'',e=S.err[f]?.[k],i=`f-${f}-${k}`,A=`id="${i}" data-f="${f}:${k}" ${e?`aria-invalid="true" aria-describedby="${i}-e"`:''}`;let c;
 if(o.opts)c=`<select ${A}>${o.opts.map(([a,b])=>`<option value="${esc(a)}" ${String(v)===String(a)?'selected':''}>${b}</option>`).join('')}</select>`;
 else if(o.area)c=`<textarea ${A} rows="3" maxlength="1000" placeholder="${o.ph||''}">${esc(raw(v))}</textarea>`;
 else c=`<input ${A} type="${o.type||'text'}" value="${esc(raw(v))}" ${o.num?'inputmode="decimal"':''} ${o.type==='date'?'':'maxlength="120"'} placeholder="${o.ph||''}" autocomplete="off">`;
 return`<div class="fld ${o.c||''}"><label for="${i}">${label}</label>${c}${o.hint?`<small class="soft">${o.hint}</small>`:''}${e?`<small class="bad" id="${i}-e">${t(e)}</small>`:''}</div>`};
const chk=(f,k,label)=>`<label class="chk"><input type="checkbox" id="f-${f}-${k}" data-f="${f}:${k}" ${getF(f,k)?'checked':''}><span>${label}</span></label>`;
const pickFile=(f,k='file')=>{const v=S.f[f]?.[k];return`<div class="fld"><label class="link up" for="f-${f}-${k}">${I('clip')}${v?tx(v.name||v):t('attach')}</label><input class="sr" type="file" id="f-${f}-${k}" data-file="${f}:${k}">${v?.url?`<img class="shot" src="${v.url}" alt="${esc(v.name)}">`:''}</div>`};
const need=(f,rules)=>{const e={};for(const[k,r]of Object.entries(rules)){const v=S.f[f]?.[k],s=String(v??'').trim();
  if(r==='req'&&!s)e[k]='e_req';if(r==='num'&&!(toN(v)>0))e[k]='e_num';if(r==='num0'&&!(toN(v)>=0))e[k]='e_num';if(r==='date'&&!/^\d{4}-\d\d-\d\d$/.test(s))e[k]='e_date';if(r==='future'&&(!s||s<S.today))e[k]='e_past'}
 S.err[f]=e;if(Object.keys(e).length){draw(`#f-${f}-${Object.keys(e)[0]}`);return false}return true};
const toN=v=>{const s=String(v??'').replace(/[\s\u00a0]/g,'').replace(',','.');return s===''?NaN:Number(s)};
const setN=(f,...ks)=>{for(const k of ks)if(S.f[f][k]!==undefined&&S.f[f][k]!=='')S.f[f][k]=toN(S.f[f][k])};
const drop=f=>{delete S.f[f];delete S.err[f]};
const placeOpts=()=>PLACES.map(p=>[p,t('pl_'+p)]);
const delOpts=()=>['incl','fixed','unknown','pickup'].map(k=>[k,t('del_'+k)]);
const unitOpts=()=>['pcs','kg','pack','l','m','trip','hour','job'].map(k=>[k,t('u_'+k)]);
const delText=d=>d.k==='fixed'?m(d.cost):t(d.k==='incl'?'del_incl':'del_'+d.k);
const hint=(k,v)=>S.hints[k]||S.noHints?'':`<div class="hint"><p>${t('hi_'+k,v)}</p><button class="x" data-a="hint:${k}" aria-label="${t('close')}">${I('x')}</button></div>`;
/* Переход на сторону другого участника. Инструмент показа, помечен как демо. */
const eyes=(actor,label)=>`<button class="eyes" data-a="as:${actor}">${I('eye')}<span>${t('eyes',{n:label||tx(usr(actor).name)})}</span><small>${t('demo')}</small></button>`;
const lockMsg=()=>{const c=my();return tradeOk(c)?'':`<div class="note"><b>${c.limited?t('lim_h'):t('lock_h')}</b><p>${c.limited?t('lim_x',{w:tx(c.limited)}):t('lock_x')}</p>${lk('go:verify',t('toVerify'))}</div>`};
const noRight=()=>empty(t('noRightH'),t('noRightX'),b2('go:home',t('home')));
const DEMO_USERS={ivan:'ala',aibek:'ala',aigul:'ala',daniyar:'ala',gulnara:'ala',ermek:'ala',u_bpak:'bpak',u_chuy:'chuy',u_bakyt:'bakyt',u_nur:'nur',u_dan:'dan',u_jol:'jol',u_tez:'tez',oper:null};

const NAV=[['home','home'],['market','shop'],['biz','brief'],['chats','chat']];
const secOf=n=>['market','offer','company','compare','offers','offerEdit','requests','request','reqEdit','incoming','order0'].includes(n)?'market':['chat','chats'].includes(n)?'chats':['home','metric','customize'].includes(n)?'home':['notes','verify','feedback','news','support','account','onb'].includes(n)?'':'biz';
function shell(body,c=''){
 const cur=secOf(S.r.n),un=myChats().reduce((s,x)=>s+(unread(x)?1:0),0),nn=unreadNotes(),comp=my(),foreign=DEMO_USERS[S.actor]!==undefined&&S.actor!=='ivan';
 const nav=k=>NAV.map(([n,ic])=>`<button data-a="go:${n}" ${cur===n?'aria-current="page"':''}>${k?I(ic):''}<span>${t(n)}</span>${n==='chats'&&un?`<em>${un}</em>`:''}</button>`).join('');
 return`<div class="scr ${c}">${c==='morning'?`<svg class="sky" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">${WIDE}</svg>`:''}
 ${foreign?`<div class="asbar"><span>${t('asNow',{n:tx(usr(S.actor).name),c:isOper()?t('operator'):cn(S.company)})}</span><button data-a="as:ivan">${t('asBack')}</button></div>`:''}
 <header class="wrap bar"><button class="who" data-a="menu" id="whoBtn" aria-haspopup="dialog"><strong>${comp?tx(comp.name):t('operator')}</strong></button><button class="tag" id="demoBtn" data-a="demo" aria-haspopup="dialog">${t('demo')}</button>
 ${comp?`<nav class="top-nav" aria-label="${t('sections')}">${nav(0)}</nav>`:''}
 <span class="tools">${comp?`<button data-a="go:notes" aria-label="${t('notes')}${nn?': '+nn:''}">${I('bell')}${nn?`<em>${nn}</em>`:''}</button>`:''}<button id="menuBtn" data-a="menu" aria-haspopup="dialog" aria-label="${t('menu')}">${I('menu')}</button></span></header>
 <main class="wrap app">${body}</main>${comp?`<nav class="dock" aria-label="${t('sections')}">${nav(1)}</nav>`:''}</div>`;
}
