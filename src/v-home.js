/* Главная и обзор: B6 */
const CARDS=['sales','buys','clients','mclients','repeat','debtIn','debtOut','stock','topGoods','topPartners','prices'];
const cardPerm={sales:'sell.view',buys:'buy.view',clients:'sell.view',mclients:'sell.view',repeat:'sell.view',debtIn:'pay.view',debtOut:'pay.view',stock:'stock.view',topGoods:'sell.view',topPartners:'sell.view',prices:'buy.view'};
const defCards=()=>{const r=me()?.role;return r==='buyer'?['buys','prices']:r==='keeper'?['stock']:r==='acc'?['sales','buys','debtIn','debtOut']:['sales','buys','clients']};
const pref=()=>S.cards[S.actor+S.company]||defCards();
const okCards=()=>pref().filter(k=>can(cardPerm[k])&&(k!=='stock'||my().stock));
const repeats=(a,b)=>{const nw=new Set(newClients(a,b).map(x=>x.o.id));return opsOf('sell',a,b).filter(x=>!nw.has(x.o.id))};
const stockCost=()=>stk()?stk().items.reduce((s,i)=>s+(i.cost==null?0:onHand(i)*i.cost),0):0;
const group=(ops,f)=>{const g={};for(const x of ops){const[k,l,a]=f(x);(g[k]??={l,sum:0,n:0,a}).sum+=x.sum;g[k].n++}return Object.values(g).sort((a,b)=>b.sum-a.sum)};
function metric(k){const p=period(),v={
 sales:()=>[sumOf(opsOf('sell',p.a,p.b)),sumOf(opsOf('sell',p.pa,p.pb))],buys:()=>[sumOf(opsOf('buy',p.a,p.b)),sumOf(opsOf('buy',p.pa,p.pb))],
 clients:()=>[newClients(p.a,p.b).length,newClients(p.pa,p.pb).length,1],mclients:()=>[newClients(p.a,p.b).filter(x=>x.o.src==='market').length,newClients(p.pa,p.pb).filter(x=>x.o.src==='market').length,1],
 repeat:()=>[repeats(p.a,p.b).length,repeats(p.pa,p.pb).length,1],debtIn:()=>[debts('in').reduce((s,x)=>s+x.left,0)],debtOut:()=>[debts('out').reduce((s,x)=>s+x.left,0)],stock:()=>[stockCost()],
 topGoods:()=>[group(opsOf('sell',p.a,p.b),x=>[raw(x.o.lines[0].title),tx(x.o.lines[0].title)])[0]?.l||'—',null,2],topPartners:()=>[group(opsOf('sell',p.a,p.b),x=>[x.o.partner,party(x.o)])[0]?.l||'—',null,2],
 prices:()=>[opsOf('buy',p.a,p.b).length?tx(opsOf('buy',p.a,p.b)[0].o.lines[0].title):'—',null,2]}[k]();return{v:v[0],p:v[1],c:v[2]}}
const mval=x=>x.c===2?x.v:x.c?num(x.v):m(x.v);
const delta=x=>x.p==null?'':x.c?(x.v-x.p>=0?'+':'−')+num(Math.abs(x.v-x.p)):pct(x.v,x.p)||t('noBase');
const perBtn=()=>{const p=period();return`<button class="per" data-a="sheet:period" id="perBtn">${range(p.a,p.b)}${p.b.slice(0,4)==='2026'&&lang()!=='ky'?' 2026':''}${I('down')}</button>`};

V.home=()=>{
 if(isOper()){S.r={n:'oper'};return V.oper()}
 if(!my())return V.auth();
 const cs=okCards(),at=attention(),u=usr(S.actor),big=cs[0],p=period(),has=myOrders().some(o=>o.ev.length),wait=myOrders('buy').filter(o=>!o.hist&&['await','partial'].includes(stage(o))&&agreed(o));
 const fig=(k,main)=>{const x=metric(k);return`<div class="${main?'main':''}"><dt>${main?`<span class="when"><span>${t('c_'+k)}</span></span>`:t('c_'+k)}</dt><dd><button data-a="go:metric:${k}" ${k==='sales'&&main?'id="salesB"':''}>${mval(x)}</button></dd></div>`};
 const role=me().role!=='owner';
 return shell(`<div class="hrow"><h1 class="hi" tabindex="-1">${u.first?t('hiOwner',{n:tx(u.first)}):t('hi')}</h1></div>${lockMsg()}
 ${!cs.length?(role?'':card(`<p class="soft">${t('noCards')}</p>${lk('go:customize',t('customize'))}`)):!has&&!role?empty(t('emptyH'),t('emptyX'),btn('go:manual:buy',t('addDeal'))+b2('go:offerEdit',t('addOffer'))+b2('sheet:partnerNew',t('addPartner'))):
 `<section class="card sum"><div class="sumtop">${perBtn()}<span class="acts">${cs.some(k=>['sales','buys','clients'].includes(k))?`<button class="tog" data-a="cmpT" aria-expanded="${!!S.show.cmp}">${t('compare')}${I('down')}</button>`:''}<button class="tog q" data-a="go:customize" aria-label="${t('customize')}">${I('gear')}</button></span></div><dl class="figs n${Math.min(cs.length,4)}">${cs.map((k,i)=>fig(k,!i&&typeof metric(k).v==='number')).join('')}</dl>
 ${S.show.cmp?`<table><thead><tr><th scope="col"><span class="sr">${t('metricW')}</span></th><th scope="col">${range(p.pa,p.pb)}</th><th scope="col">${t('change')}</th></tr></thead><tbody>${cs.filter(k=>metric(k).p!=null).map(k=>{const x=metric(k);return`<tr><th scope="row">${t('c_'+k)}</th><td>${x.c?num(x.p):m(x.p)}</td><td>${delta(x)}</td></tr>`}).join('')}</tbody></table>`:''}</section>`}
 <div class="doors"><button class="card door" data-a="go:market"><span><b>${t('market')}</b><span class="soft">${t('marketD')}</span></span>${ART.cups()}</button><button class="card door" data-a="go:biz"><span><b>${t('biz')}</b><span class="soft">${t('bizD')}</span></span>${FOLDER}</button></div>
 <section class="sec"><div class="shead"><h2>${t('att')}<span>${at.length}</span></h2>${at.some(x=>x.k==='at_approve'&&x.o.id==='o204')?hint('first',{s:m(32400)}):''}</div>
 ${at.length?list(at.map(x=>row('go:order:'+x.o.id,x.i,x.k?t(x.k):`${t(side(x.o)==='sell'?'order':'deal')} ${tx(x.o.no)}`,party(x.o)+(x.k&&x.k!=='at_approve'?`. ${tx(x.o.no)}`:''),m(oSum(x.o)),x.k?'o':''))):empty('',t('attNone'))}</section>
 ${wait.length?sec(t('waitDel'),list(wait.map(o=>row('go:order:'+o.id,'box',tx(o.lines[0].title),`${party(o)}, ${dt(o.due)}`,m(oSum(o)))))):''}`,'morning');
};
const opRow=x=>row('go:order:'+x.o.id,'',`${tx(x.o.no)}`,`${party(x.o)}. ${dt(x.date)}`,m(x.sum));
V.metric=()=>{const k=S.r.id,p=period();if(!CARDS.includes(k)||!can(cardPerm[k]))return shell(back()+noRight());const x=metric(k);let body='',lim=S.show.more?1e3:12;
 const more=n=>n>lim?`<p class="acts">${lk('more',t('showAll',{n}))}</p>`:'';
 if(k==='sales'||k==='buys'||k==='repeat'){const ops=k==='repeat'?repeats(p.a,p.b):opsOf(k==='sales'?'sell':'buy',p.a,p.b),days=daysBetween(p.a,p.b)+1,B=Math.min(days,12),bs=Array.from({length:B},(_,i)=>{const a=addDays(p.a,Math.floor(i*days/B)),b=addDays(p.a,Math.floor((i+1)*days/B)-1);return{a,b,s:sumOf(ops.filter(o=>inP(o.date,a,b)))}}),mx=Math.max(...bs.map(b=>b.s),1);
  body=`${ops.length?card(`<h2>${t('dyn')}</h2><div class="bars" role="img" aria-label="${t('dyn')}">${bs.map(b=>`<div title="${range(b.a,b.b)}: ${mt(b.s)}"><i style="height:calc((100% - 28px)*${Math.max(.02,b.s/mx).toFixed(3)})"></i><small>${+b.a.slice(8)}${b.a!==b.b?'–'+(+b.b.slice(8)):''}</small></div>`).join('')}</div>`):''}${sec(t('basis')+` <span>${ops.length}</span>`,ops.length?list(ops.slice(0,lim).map(opRow))+more(ops.length):empty('',t('noOps')))}`}
 else if(k==='clients'||k==='mclients'){const c=newClients(p.a,p.b).filter(x=>k==='clients'||x.o.src==='market');body=sec(t('basis')+` <span>${c.length}</span>`,c.length?list(c.slice(0,lim).map(x=>row('go:partner:'+x.p?.id,'',nm(x.p),`${t('src_'+(x.o.src==='market'?'market':x.p?.src||'manual'))}. ${dt(x.date)}`,m(x.sum))))+more(c.length):empty('',t('noOps')))}
 else if(k==='debtIn'||k==='debtOut'){const d=debts(k==='debtIn'?'in':'out');body=d.length?list(d.map(debtRow)):empty('',t('noDebt'))}
 else if(k==='stock')body=list(stk().items.map(i=>row('go:item:'+i.id,'box',tx(i.title),i.cost==null?t('costNone'):`${m(i.cost)} × ${q(onHand(i),i.unit)}. ${tx(i.basis)}`,i.cost==null?'—':m(i.cost*onHand(i)))));
 else if(k==='prices'){const g={};for(const o of [...opsOf('buy','2026-01-01',p.b)].reverse())(g[raw(o.o.lines[0].title)]??=[]).push(o);body=Object.values(g).map(a=>{const l=a[0].o.lines[0],f=a[0].o.lines[0].price/l.pack,z=a.at(-1).o.lines[0].price/l.pack;return card(`<h2>${tx(l.title)}</h2>${dl([[dt(a[0].date),m(f)+' / '+t('u_'+l.unit)],[dt(a.at(-1).date),m(z)+' / '+t('u_'+l.unit)],[t('change'),pct(z,f)]])}`)}).join('')}
 else{const g=group(opsOf('sell',p.a,p.b),x=>k==='topGoods'?[raw(x.o.lines[0].title),tx(x.o.lines[0].title)]:[x.o.partner,party(x.o),partnerOf(x.o)?.id]),mx=g[0]?.sum||1;body=g.length?`<div class="card box">${g.slice(0,10).map(r=>`<div class="hb"><span>${r.a?lk('go:partner:'+r.a,r.l):r.l}</span>${m(r.sum)}<i style="width:${r.sum/mx*100}%"></i></div>`).join('')}</div>`:empty('',t('noOps'))}
 return shell(`${back()}${head(t('c_'+k),['debtIn','debtOut','stock'].includes(k)?t('onDate',{d:dt(S.today)}):'',perBtn())}${typeof x.v==='number'?`<p class="huge">${mval(x)}</p>${x.p!=null?`<p class="soft">${range(p.pa,p.pb)}: ${x.c?num(x.p):m(x.p)}. ${delta(x)}</p>`:''}`:''}<details class="def"><summary>${t('howCount')}${I('down')}</summary><p class="soft">${t('def_'+k)}</p></details>${body}`)};
V.customize=()=>{const cur=pref(),all=CARDS.filter(k=>can(cardPerm[k])&&(k!=='stock'||my()?.stock));return shell(`${back()}${head(t('customize'),t('customizeX'))}${list(cur.filter(k=>all.includes(k)).map((k,i,a)=>`<div class="row"><i></i><span><b>${t('c_'+k)}</b></span><span class="end ib"><button data-a="cardUp:${k}" ${i?'':'disabled'} aria-label="${t('up')}: ${t('c_'+k)}">${I('up')}</button><button data-a="cardDn:${k}" ${i<a.length-1?'':'disabled'} aria-label="${t('down')}: ${t('c_'+k)}">${I('dn')}</button><button data-a="cardOff:${k}" aria-label="${t('hide')}: ${t('c_'+k)}">${I('x')}</button></span></div>`))}
 ${all.some(k=>!cur.includes(k))?sec(t('hidden'),list(all.filter(k=>!cur.includes(k)).map(k=>row('cardOn:'+k,'plus',t('c_'+k),'',t('add'))))):''}<div class="acts">${b2('cardReset',t('resetView'))}</div>`)};
const setPref=f=>{const k=S.actor+S.company,a=[...pref()];f(a);S.cards[k]=a;save()};
Object.assign(A,{cmpT(){S.show.cmp=!S.show.cmp;draw('.tog')},more(){S.show.more=1;draw()},
 cardUp(k){setPref(a=>{const i=a.indexOf(k);if(i>0)[a[i-1],a[i]]=[a[i],a[i-1]]});draw(`[data-a="cardUp:${k}"]`)},cardDn(k){setPref(a=>{const i=a.indexOf(k);if(i<a.length-1)[a[i+1],a[i]]=[a[i],a[i+1]]});draw(`[data-a="cardDn:${k}"]`)},
 cardOff(k){setPref(a=>a.splice(a.indexOf(k),1));draw()},cardOn(k){setPref(a=>a.push(k));draw()},cardReset(){delete S.cards[S.actor+S.company];save();draw()},
 per(k){if(k==='custom'){const f=S.f.per;if(!need('per',{a:'date',b:'date'}))return;if(f.a>f.b){S.err.per={b:'e_order'};return draw()}S.period={k,a:f.a,b:f.b}}else S.period={k};S.sheet=null;S.show.more=0;save();draw('.per')}});
