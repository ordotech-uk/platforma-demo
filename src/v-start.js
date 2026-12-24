/* Вход, выбор пути, проверка бизнеса: O1, O2 */
const V={};const A={};
V.welcome=()=>`<main class="welcome play">
 <svg class="hills tall" viewBox="0 0 342 646" preserveAspectRatio="none" aria-hidden="true"><use href="#h1"/><use href="#h2"/><use href="#h3"/></svg>
 <svg class="hills wide" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">${WIDE}</svg>${MARK}
 <h1 class="hello swap" tabindex="-1"><span class="k" lang="ky">Кош келиңиздер</span><span class="r" lang="ru" aria-hidden="true">Добро пожаловать</span><span class="e" lang="en" aria-hidden="true">Welcome</span></h1>
 <p class="word">PLATFORMA</p><div class="gap"></div>
 <p class="pick swap"><span class="k" lang="ky">Тилди тандаңыз</span><span class="r" lang="ru" aria-hidden="true">Выберите язык</span><span class="e" lang="en" aria-hidden="true">Choose your language</span></p>
 <div class="langs">${Object.keys(LANGS).map(l=>`<button lang="${l}" data-a="start:${l}">${LANGS[l]}</button>`).join('')}</div>
 <button class="replay" lang="ky" data-a="replay">${I('again')}Саламдашууну кайталоо</button></main>`;
const topbar=()=>`<header class="top"><div class="wrap"><button class="brand" data-a="go:intro" aria-label="Platforma">${MARK}<span class="word">PLATFORMA</span></button>${S.r.n==='intro'?`<button class="nav" data-a="how">${t('how')}</button>`:''}
 <button class="lang" id="langBtn" data-a="langs" aria-haspopup="dialog" aria-label="${t('lang')}: ${LANGS[lang()]}"><span class="full">${LANGS[lang()]}</span><span class="short">${CODE[lang()]}</span>${I('down')}</button>${S.r.n==='intro'?`<button class="in" data-a="go:auth">${t('login')}</button>`:''}</div></header>`;
V.intro=()=>`${topbar()}<main><section class="hero photo"><div class="pic photo" role="img" aria-label="${t('photoAlt')}"></div><div class="txt"><h1 tabindex="-1">${t('h1')}</h1><p>${t('lead')}</p>
 <div class="cta">${btn('demoStart',t('try'))}<span>${t('tryNote')}</span></div></div></section>
 <section class="wrap how" id="how">${[['shop','q1','a1'],['check','q2','a2'],['chart','q3','a3']].map(([i,h,p])=>`<div>${I(i)}<h2>${t(h)}</h2><p class="soft">${t(p,{n:q(6000,'pcs'),s:m(32400)})}</p></div>`).join('')}</section>
 <section class="wrap faq"><h2>${t('faq')}</h2><div class="card">${[1,2,3,4].map(n=>`<details><summary>${t('fq'+n)}${I('down')}</summary><p class="soft">${t('fa'+n)}</p></details>`).join('')}</div></section></main><footer class="wrap foot">${t('foot')}</footer>`;
const plain=x=>`${topbar()}<main class="wrap app mid">${x}</main>`;

V.auth=()=>{const a=S.auth,s=a.step||'contact';F('auth',{contact:a.way==='mail'?'demo@example.kg':'+996 555 000 001',code:''});
 if(s==='contact')return plain(`${back()}${head(a.recover?t('recoverH'):t('authH'),a.recover?t('recoverX'):t('authX'))}
  <form class="card box form" data-submit="authSend">${fld('auth','contact',a.way==='mail'?t('email'):t('phone'),{hint:t('authHint')})}
  <div class="chips">${[['+996 555 000 001','knownUser'],['+996 555 000 000','newUserC']].map(([v,k])=>`<button type="button" data-a="authFill:${v}">${t(k)}</button>`).join('')}</div>
  ${btn('authSend',t('getCode'))}</form>
  <div class="card list">${row('authWay:'+(a.way==='mail'?'tel':'mail'),'chat',a.way==='mail'?t('byPhone'):t('byMail'),t('mock'),I('next'))}${row('authSocial:Apple','user','Apple',t('mock'),I('next'))}${row('authSocial:Google','user','Google',t('mock'),I('next'))}</div>
  <p class="acts">${a.recover?'':lk('authRecover',t('lostAccess'))}${lk('demoStart',t('lookAround'))}</p>`);
 if(s==='code')return plain(`${back(t('fixContact'))}${head(t('codeH'),t('codeX',{c:esc(S.f.auth.contact)}))}
  <form class="card box form" data-submit="authCode">${fld('auth','code',t('code'),{num:1,hint:t('codeHint')})}${btn('authCode',t('confirm'))}</form>
  <p class="acts">${lk('authAgain',t('codeAgain'))}${lk('authFix',t('fixContact'))}</p>`);
 return plain(`${head(t('pathH'),t('pathX'))}<div class="card list">${row('path:owner','brief',t('p_owner'),t('p_ownerX'),I('next'))}${row('path:staff','team',t('p_staff'),t('p_staffX'),I('next'))}${row('path:future','idea',t('p_future'),t('p_futureX'),I('next'))}</div><p class="acts">${lk('demoStart',t('lookAround'))}</p>`);
};
Object.assign(A,{
 start(l){S.lang=l;go('intro')},
 replay(){const w=$('.welcome');w.classList.remove('play');void w.offsetWidth;w.classList.add('play')},
 how(){$('#how').scrollIntoView({behavior:calm.matches?'auto':'smooth'})},
 demoStart(){S.actor='ivan';S.company='ala';go('home')},
 authFill(v){F('auth',{}).contact=v;draw('#f-auth-contact')},
 authWay(w){S.auth={way:w};drop('auth');draw('h1')},
 authRecover(){S.auth={recover:true,way:'mail'};drop('auth');draw('h1')},
 authSocial(){S.f.auth={contact:'+996 555 000 000',code:''};S.auth={step:'path'};S.actor='new';S.company=null;show()},
 authSend(){const v=String(S.f.auth.contact).trim(),mail=S.auth.way==='mail';if(mail?!/^\S+@\S+\.\S+$/.test(v):v.replace(/\D/g,'').length<9){S.err.auth={contact:mail?'e_mail':'e_phone'};return draw('#f-auth-contact')}
  run('authSend',true,()=>{S.err.auth={};S.auth.step='code';show('#f-auth-code')},{nav:1})},
 authCode(){const c=String(S.f.auth.code).trim();if(c!=='2412'){S.err.auth={code:c==='0000'?'e_expired':'e_code'};return draw('#f-auth-code')}
  run('authCode',true,()=>{S.err.auth={};const known=!/000$/.test(S.f.auth.contact.replace(/\s/g,''));if(known||S.auth.recover){S.auth={};S.actor='ivan';S.company='ala';drop('auth');go(S.start)}else{S.auth.step='path';S.actor='new';const mb=DB.members.find(x=>x.user==='new'&&x.st==='ok');S.company=mb?.company||null;show()}},{nav:1})},
 authAgain(){S.f.auth.code='';S.err.auth={};toast('codeSent');draw('#f-auth-code')},
 authFix(){S.auth.step=null;S.err.auth={};show('#f-auth-contact')},
 path(k){S.actor='new';F('onb',{q:'',step:1});if(k==='staff')go('join');else if(k==='future')go('future');else go('onb')}
});

/* Владелец подключает предприятие */
V.onb=()=>{const f=F('onb',{q:'',step:1,scope:'all',power:'dir'}),c=f.cid&&co(f.cid);
 const steps=`<ol class="steps">${[1,2,3].map(n=>`<li ${f.step===n?'aria-current="step"':''} class="${f.step>n?'ok':''}">${t('ob_s'+n)}</li>`).join('')}</ol>`;
 if(f.step===1){const s=String(f.q).trim().toLowerCase(),hit=s.length>1?[...DB.companies.filter(x=>x.id!=='alas').map(x=>({on:x.id,name:nm(x),inn:x.inn,k:raw(x.name)})),...DB.registry.map((x,i)=>({reg:i,name:nm(x),inn:x.inn,k:raw(x.name)}))].filter(x=>(x.k+x.inn).toLowerCase().includes(s)):[];
  return plain(`${back()}${steps}${head(t('ob_h1'),t('ob_x1'))}<div class="card box form">${fld('onb','q',t('ob_find'),{ph:t('ob_ph')})}<div class="chips">${['Тянь-Шань','Бишкек Пак'].map(x=>`<button type="button" data-a="onbQ:${x}">${esc(lang()==='en'?latin(x):x)}</button>`).join('')}</div></div>
  <div id="live-onb">${s.length>1?(hit.length?`<div class="card list">${hit.map(h=>row(h.on?'onbAsk:'+h.on:'onbReg:'+h.reg,'brief',h.name,`${t('inn')} ${h.inn}. ${h.on?t('ob_exists'):t('ob_free')}`,I('next'))).join('')}</div>`:empty('',t('ob_none')))+`<p class="acts">${lk('onbNew',t('ob_manual'))}</p>`:''}</div>`)}
 if(f.step===2)return plain(`${back()}${steps}${head(t('ob_h2'),t('ob_x2'))}<form class="card box form" data-submit="onb2">${fld('onb','type',t('ob_type'),{opts:[['llc',t('ty_llc')],['ie',t('ty_ie')]]})}${fld('onb','name',t('ob_name'))}${fld('onb','inn',t('inn'),{num:1,hint:t('ob_innH')})}${fld('onb','city',t('city'))}${fld('onb','act',t('ob_act'),{area:1})}${btn('onb2',t('next'))}</form>`);
 return plain(`${back()}${steps}${head(t('ob_h3'),t('ob_x3'))}<form class="card box form" data-submit="onb3">${c?`<p><b>${nm(c)}</b></p>`:''}${fld('onb','power',t('ob_power'),{opts:[['dir',t('pw_dir')],['poa',t('pw_poa')]]})}${fld('onb','scope',t('ob_scope'),{opts:[['all',t('sc_all')],['point',t('sc_point')]]})}${f.scope==='point'?fld('onb','point',t('ob_point')):''}${pickFile('onb')}<p class="soft">${t('ob_manualCheck')}</p>${btn('onb3',t('ob_send'))}${b2('onbDraft',t('ob_draft'))}</form>`);
};
Object.assign(A,{
 onbQ(x){F('onb',{}).q=x;draw('#f-onb-q')},
 onbReg(i){const r=DB.registry[i];Object.assign(S.f.onb,{type:r.type,name:raw(r.name),inn:r.inn,city:raw(r.city),step:2});show()},
 onbAsk(c){Object.assign(S.f.onb,{cid:c,step:3,scope:'point',power:'poa'});show()},
 onbNew(){Object.assign(S.f.onb,{type:'ie',name:S.f.onb.q,inn:'',city:raw('@bishkekCity'),step:2,cid:null});show()},
 onb2(){if(!need('onb',{name:'req',inn:'req',city:'req',act:'req'}))return;if(String(S.f.onb.inn).replace(/\D/g,'').length!==14){S.err.onb={inn:'e_inn'};return draw('#f-onb-inn')}
  if(DB.companies.some(x=>x.inn===S.f.onb.inn&&x.id!==S.f.onb.made)){S.err.onb={inn:'e_dup'};return draw('#f-onb-inn')}S.f.onb.step=3;show()},
 onbDraft(){makeCompany('draft');go('home');toast('draftSaved');draw()},
 onb3(){const f=S.f.onb;if(f.scope==='point'&&!need('onb',{point:'req'}))return;
  run('onb3',true,()=>{if(f.cid){M.ticket({type:'power',company:f.cid,x:f.power==='dir'?'@pw_dir':'@pw_poa',pt:f.point||'',ref:'access',file:f.file||null,user:'new'});drop('onb');S.r={n:'waiting'};go('waiting')}
   else{makeCompany('review');go('verify')}},{nav:1})}
});
function makeCompany(state){const f=S.f.onb;let c=f.made&&co(f.made);
 if(!c){c={id:id('co'),name:f.name,type:f.type,city:f.city,act:f.act,desc:'',inn:f.inn,since:S.today,verif:{},limited:null,stock:false,roles:clone(co('alas').roles),brands:[],contacts:{phone:S.f.auth?.contact||'',mail:''},logo:null,hours:'',routes:'',points:[]};c.points=[{id:c.id+'1',name:f.scope==='point'?f.point:'@mainPoint',city:'bishkek',addr:f.city,dist:{}}];DB.companies.push(c);DB.members.push({id:id('m'),user:'new',company:c.id,role:'owner',points:f.scope==='point'?[c.id+'1']:'*',st:'ok',extra:null})}
 Object.assign(c,{name:f.name,type:f.type,city:f.city,act:f.act,inn:f.inn});c.verif={biz:state,power:state,file:f.file||null,scope:f.scope,pw:f.power,hist:c.verif.hist||[]};f.made=c.id;S.actor='new';S.company=c.id;
 if(state==='review'){DB.tickets.push({id:id('q'),type:'verif',company:c.id,user:'new',x:f.power==='dir'?'@pw_dir':'@pw_poa',file:f.file||null,date:S.today,st:'new',log:[],who:null})}save()}
V.waiting=()=>plain(`${head(t('waitH'),t('waitX'))}<div class="card box form">${eyes('oper',t('operator'))}${b2('go:intro',t('toStart'))}</div>`);
V.verify=()=>{const c=my(),v=c.verif,L=(k,s)=>[t(k),st(t('vs_'+(c.limited&&k==='vf_biz'?'limited':s)),s)];if(!can('company.edit'))return shell(back()+head(t('verifyH'))+card(dl([L('vf_biz',v.biz),L('vf_power',v.power)])));
 return shell(`${back()}${head(t('verifyH'),nm(c))}${card(dl([L('vf_biz',v.biz),L('vf_power',v.power),...c.brands.map(b=>[t('brand')+' '+tx(b.name),st(t('vs_'+b.st),b.st)]),[t('inn'),esc(c.inn)],v.at&&[t('checked'),`${dt(v.at,true)}. ${tx(v.by)}`]]))}
 ${v.why?`<div class="note"><b>${t('vs_'+v.biz)}</b><p>${tx(v.why)}</p></div>`:''}${c.limited?`<div class="note"><b>${t('lim_h')}</b><p>${tx(c.limited)}</p>${lk('sheet:appeal',t('appeal'))}</div>`:''}
 <div class="acts">${['draft','clarify','no'].includes(v.biz)?btn('verFix',t('fixSend')):''}${v.biz==='review'?eyes('oper',t('operator')):''}${v.biz!=='ok'?b2('go:offerEdit',t('prepOffer')):''}</div><p class="soft">${t('verifyNote')}</p>`)};
Object.assign(A,{verFix(){const c=my();S.f.onb={type:c.type,name:raw(c.name),inn:c.inn,city:raw(c.city),act:raw(c.act),step:2,scope:c.verif.scope||'all',power:c.verif.pw||'dir',made:c.id,point:raw(c.points[0].name)};go('onb')}});

/* Сотрудник по приглашению */
V.join=()=>{const f=F('join',{code:''}),i=f.ok&&by(DB.invites,f.ok);
 if(i){const c=co(i.company),r=by(c.roles,i.role);return plain(`${back()}${head(t('joinH2'),nm(c))}${card(dl([[t('point'),ptName(i.point)],[t('role'),tx(r.name)],[t('validTill'),dt(i.till)]])+`<h3>${t('canDo')}</h3><ul class="ticks">${r.perms.map(p=>`<li>${I('tick')}${t('pm_'+p)}</li>`).join('')}</ul><p class="soft">${t('notOwner')}</p>${btn('joinOk',t('accept'))}`)}`)}
 return plain(`${back()}${head(t('joinH'),t('joinX'))}<form class="card box form" data-submit="joinFind">${fld('join','code',t('inviteCode'),{ph:'TEAM-25'})}<div class="chips">${DB.invites.slice(0,4).map(x=>`<button type="button" data-a="joinFill:${x.code}">${x.code}</button>`).join('')}</div>${btn('joinFind',t('next'))}</form>${card(`<h2>${t('noInvite')}</h2><p class="soft">${t('noInviteX')}</p>`)}`)};
Object.assign(A,{joinFill(c){S.f.join.code=c;S.err.join={};draw('#f-join-code')},
 joinFind(){const c=String(S.f.join.code).trim().toUpperCase(),i=DB.invites.find(x=>x.code===c);const e=!i?'e_inv':i.st==='sent'&&i.till>=S.today?null:i.st==='revoked'?'e_invOff':i.st==='used'?'e_invUsed':'e_invOld';S.err.join=e?{code:e}:{};if(e)return draw('#f-join-code');S.f.join.ok=i.id;show()},
 joinOk(){const i=by(DB.invites,S.f.join.ok);run('join:'+i.id,i.st==='sent',()=>{i.st='used';DB.members.push({id:id('m'),user:'new',company:i.company,role:i.role,points:[i.point],st:'ok',extra:null});S.actor='new';S.company=i.company;notify(i.company,'team.manage',null,'nt_joined',{},['team',null]);drop('join');go('home')},{nav:1,btn:'joinOk'})}});

/* Будущий предприниматель */
V.future=()=>{F('future',{name:'',act:'',city:raw('@bishkekCity')});const g=S.show.guide||{};return plain(`${back()}${head(t('futH'),t('futX'))}<div class="card list guide">${[1,2,3,4].map(n=>`<label class="chk"><input type="checkbox" data-g="${n}" ${g[n]?'checked':''}><span><b>${t('fut'+n)}</b><small class="soft">${t('fut'+n+'x')}</small></span></label>`).join('')}</div>
 <div class="note"><p>${t('futLinks')}</p></div>${sec(t('futDraft'),`<form class="card box form" data-submit="futSave">${fld('future','name',t('ob_name'))}${fld('future','act',t('ob_act'))}${fld('future','city',t('city'))}${btn('futSave',t('saveDraft'))}</form>`)}<div class="acts">${b2('futBind',t('futBind'))}${b2('demoStart',t('lookAround'))}</div>`)};
Object.assign(A,{futSave(){if(!need('future',{name:'req'}))return;S.show.future={...S.f.future};toast('draftSaved');save();draw()},
 futBind(){const f=S.f.future||{};S.actor='new';S.f.onb={q:f.name||'',step:2,type:'ie',name:f.name||'',inn:'',city:f.city||'',act:f.act||'',scope:'all',power:'dir'};go('onb')}});
