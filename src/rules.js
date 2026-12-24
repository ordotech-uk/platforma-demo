/* Правила расчёта и права. Экран ничего не считает сам. */
const by=(arr,i)=>arr.find(x=>x.id===i);
const co=i=>by(DB.companies,i),usr=i=>by(DB.users,i),ord=i=>by(DB.orders,i),part=i=>by(DB.partners,i),offr=i=>by(DB.offers,i),rq=i=>by(DB.requests,i);
const KINDS={llc:n=>lang()==='ru'?`ОсОО «${n}»`:lang()==='ky'?`«${n}» ЖЧК`:`${n} LLC`,ie:n=>lang()==='ru'?`ИП «${n}»`:lang()==='ky'?`«${n}» ЖИ`:`${n} (sole trader)`,
 cafe:n=>lang()==='ru'?`Кофейня «${n}»`:lang()==='ky'?`«${n}» кофеканасы`:`${n} coffee shop`,shop:n=>lang()==='ru'?`Магазин «${n}»`:lang()==='ky'?`«${n}» дүкөнү`:`${n} shop`,rest:n=>lang()==='ru'?`Ресторан «${n}»`:lang()==='ky'?`«${n}» рестораны`:`${n} restaurant`,other:n=>n};
const nm=c=>c?esc(KINDS[c.type||c.kind||'other'](raw(c.name))):'—';
const cn=i=>nm(co(i));
const ptName=i=>{for(const c of DB.companies){const p=by(c.points,i);if(p)return tx(p.name)}return'—'};

/* ---- Права: роль + назначенные точки. Проверяются в каждом действии, не только при показе кнопок ---- */
const isOper=()=>S.actor==='oper';
const me=()=>DB.members.find(x=>x.user===S.actor&&x.company===S.company&&x.st==='ok');
const my=()=>co(S.company);
const roleOf=(mb,c)=>by(c.roles,mb.role);
const can=(perm,point)=>{const mb=me();if(!mb)return false;const r=roleOf(mb,my());if(!r||!r.perms.includes(perm))return false;return!point||mb.points==='*'||mb.points.includes(point)};
const myPoints=()=>{const mb=me();return!mb?[]:mb.points==='*'?my().points.map(p=>p.id):mb.points};
const tradeOk=c=>c.verif.biz==='ok'&&c.verif.power==='ok'&&!c.limited;
const side=o=>o.buyer===S.company?'buy':o.seller===S.company?'sell':null;
const oPoint=o=>side(o)==='buy'?o.bp:o.sp;
const seeOrder=o=>{const s=side(o);return!!s&&can(s+'.view',oPoint(o))};
const seePartner=p=>p.company===S.company&&can('crm.view')&&(can('crm.all')||p.owner===S.actor);
const seeReq=r=>r.buyer===S.company?can('buy.view',r.point):r.st!=='draft'&&(r.mode==='open'||r.to.includes(S.company));
const seeDoc=d=>(d.company===S.company||(d.sent||[]).includes(S.company))&&can('docs.view')&&(!d.order||!ord(d.order)||seeOrder(ord(d.order)));
const myOrders=s=>DB.orders.filter(o=>(!s||side(o)===s)&&seeOrder(o));
const party=o=>{const s=side(o),p=part(s==='buy'?o.partner:(o.seller===S.company&&o.sPartner)||o.partner),c=s==='buy'?o.seller:o.buyer;return c?cn(c):nm(p)};
const partnerOf=o=>{const l=side(o)==='buy'?(o.buyer===S.company&&part(o.partner)?.company===S.company?o.partner:o.bPartner):(part(o.partner)?.company===S.company?o.partner:o.sPartner);return part(l)};

/* ---- Партия с учётом упаковки, минимума и шага ---- */
function quote(of,need){
 let n=Math.max(of.min,Math.ceil(need/of.pack-1e-9));n=of.min+Math.ceil((n-of.min)/of.step)*of.step;
 const real=n*of.pack,goods=of.price==null?null:n*of.price,del=of.del.k==='fixed'?of.del.cost:of.del.k==='unknown'?null:0;
 return{n,real,extra:real-need,goods,del,known:goods==null?null:goods+(del||0),total:goods==null||del==null?null:goods+del};
}
/* ---- Заказ ---- */
const evs=(o,k,l)=>o.ev.filter(e=>e.t===k).reduce((s,e)=>s+(e.q[l.id]||0),0);
const L_=(o,l)=>{const ship=evs(o,'ship',l),short=o.ev.filter(e=>e.t==='recv').reduce((s,e)=>s+(e.short?.[l.id]||0),0),recv=evs(o,'recv',l),cancel=evs(o,'cancel',l);
 return{ship:ship-short,recv,cancel,way:ship-short-recv,rest:l.qty-recv-cancel,toShip:l.qty-cancel-(ship-short)}};
const val=(l,qty)=>Math.round(qty/l.pack*l.price*100)/100;
const delCost=o=>o.del.k==='fixed'?o.del.cost:0;
const oBase=o=>o.lines.reduce((s,l)=>s+val(l,l.qty),0)+delCost(o);
const oAdj=o=>o.lines.reduce((s,l)=>s+val(l,evs(o,'cancel',l)),0)+(o.adj||0);
const oSum=o=>oBase(o)-oAdj(o);
const oRest=o=>o.lines.reduce((s,l)=>s+L_(o,l).rest,0);
const oRecv=o=>o.lines.reduce((s,l)=>s+L_(o,l).recv,0);
const agreed=o=>!!o.buyerOk&&!!o.sellerOk&&!o.off;
function stage(o){
 if(o.off)return o.off;                       // declined | cancelled | rejected
 if(o.internal==='wait')return'approve';
 if(!o.sellerOk)return'confirm';if(!o.buyerOk)return'buyerOk';
 if(o.dispute?.st==='open')return'dispute';
 if(o.done)return'done';
 const w=o.lines.some(l=>L_(o,l).way>0);
 if(w)return o.kind==='service'?'result':'way';
 return oRecv(o)>0?'partial':'await';
}
const stName=o=>t('st_'+stage(o)+(stage(o)==='await'&&o.internal==='ok'&&side(o)==='buy'&&!o.hist?'_ok':''));
/* Оборот: по принятому объёму на дату приёмки. Доставка признаётся с первой приёмкой. */
const turns=o=>{let first=true;return o.ev.filter(e=>e.t==='recv').map(e=>{const s=o.lines.reduce((a,l)=>a+val(l,e.q[l.id]||0),0)+(first?delCost(o):0);first=false;return{o,date:e.date,sum:s}})};
const accepted=o=>turns(o).reduce((s,x)=>s+x.sum,0)-(o.adj||0);
const paid=(o,c=S.company)=>DB.pays.filter(p=>p.order===o.id&&p.by===c&&!p.void).reduce((s,p)=>s+p.sum,0);
const debt=o=>Math.round((accepted(o)-paid(o))*100)/100;
const payDue=o=>o.payDue||(o.ev.find(e=>e.t==='recv')?addDays(o.ev.find(e=>e.t==='recv').date,14):null);

/* ---- Периоды и показатели ---- */
function period(){
 const T=S.today,k=S.period.k;let a,b=T;
 if(k==='day')a=T;else if(k==='week')a=addDays(T,-6);else if(k==='custom'&&S.period.a&&S.period.b){a=S.period.a;b=S.period.b}else a=T.slice(0,8)+'01';
 const n=daysBetween(a,b);let pa,pb;
 if(k==='month'){const[y,mo]=T.split('-').map(Number),py=mo===1?y-1:y,pm=mo===1?12:mo-1,last=new Date(Date.UTC(py,pm,0)).getUTCDate(),P=`${py}-${String(pm).padStart(2,'0')}-`;pa=P+'01';pb=P+String(Math.min(+T.slice(8),last)).padStart(2,'0')}
 else{pb=addDays(a,-1);pa=addDays(pb,-n)}
 return{a,b,pa,pb};
}
const inP=(d,a,b)=>d>=a&&d<=b;
const opsOf=(s,a,b)=>myOrders(s).flatMap(turns).filter(x=>inP(x.date,a,b)).sort((x,y)=>y.date.localeCompare(x.date));
const sumOf=l=>l.reduce((s,x)=>s+x.sum,0);
/* Новый клиент — первая исполненная продажа партнёру внутри периода */
function newClients(a,b){const f={};for(const x of myOrders('sell').flatMap(turns)){const p=partnerOf(x.o)?.id||x.o.partner;if(!f[p]||x.date<f[p].date)f[p]=x}return Object.entries(f).filter(([,x])=>inP(x.date,a,b)).map(([p,x])=>({p:part(p),...x})).sort((x,y)=>y.date.localeCompare(x.date))}
const debts=k=>myOrders(k==='in'?'sell':'buy').filter(o=>!o.off&&debt(o)>0).map(o=>({o,left:debt(o),due:payDue(o)})).sort((a,b)=>(a.due||'').localeCompare(b.due||''));

/* ---- Склад ---- */
const stk=()=>DB.stock[S.company];
const myWh=()=>stk()?stk().wh.filter(w=>myPoints().includes(w.point)):[];
const onHand=(it,wh)=>stk().moves.filter(v=>v.item===it.id&&(wh?v.wh===wh:myWh().some(w=>w.id===v.wh))).reduce((s,v)=>s+v.q,0);
const same=(it,l)=>it.title===l.title||raw(it.title).toLowerCase()===raw(l.title).toLowerCase();
const inWh=(p,wh)=>wh?by(stk().wh,wh).point===p:myPoints().includes(p);
const reserve=(it,wh)=>DB.orders.filter(o=>o.seller===S.company&&inWh(o.sp,wh)&&!o.hist&&o.kind==='good'&&agreed(o)&&!o.done).reduce((s,o)=>s+o.lines.filter(l=>same(it,l)).reduce((a,l)=>a+Math.max(0,L_(o,l).toShip),0),0);
const incoming=(it,wh)=>DB.orders.filter(o=>o.buyer===S.company&&inWh(o.bp,wh)&&!o.hist&&o.kind==='good'&&agreed(o)&&!o.done).reduce((s,o)=>s+o.lines.filter(l=>same(it,l)).reduce((a,l)=>a+Math.max(0,L_(o,l).rest),0),0);
const whFor=point=>stk().wh.find(w=>w.point===point)||stk().wh[0];

/* ---- Что требует внимания сейчас ---- */
function attention(){
 const r=[];for(const o of myOrders()){if(o.hist||o.off)continue;const s=side(o),st=stage(o),p=oPoint(o),due=o.due<=S.today;
  if(st==='approve'&&s==='buy'&&can('buy.approve',p))r.push({o,k:'at_approve',i:'check'});
  else if(st==='confirm'&&s==='sell')r.push({o,k:'',i:'bag'});
  else if(st==='await'&&s==='sell'&&due)r.push({o,k:o.kind==='service'?'at_result':'at_ship',i:'box'});
  else if((st==='way'||st==='result')&&s==='buy')r.push({o,k:st==='way'?'at_recv':'at_acceptRes',i:'box'});
  else if(o.change&&o.change.by!==s)r.push({o,k:'at_change',i:'check'});
  else if(st==='partial'&&!o.change&&s==='buy')r.push({o,k:'at_partial',i:'box'});
  else if(st==='partial'&&!o.change&&s==='sell')r.push({o,k:'at_restShip',i:'box'});
  else if(st==='buyerOk'&&s==='buy'&&can('buy.approve',p))r.push({o,k:'at_terms',i:'check'});
  else if(st==='dispute')r.push({o,k:'at_dispute',i:'flag'})}
 const rank={'':0,at_approve:1};return r.sort((a,b)=>(rank[a.k]??.5)-(rank[b.k]??.5));
}
const myNotes=()=>DB.notes.filter(n=>n.user?n.user===S.actor:n.company===S.company&&(!n.perm||can(n.perm,n.point))).reverse();
const unreadNotes=()=>myNotes().filter(n=>!n.read.includes(S.actor)).length;
const myChats=()=>DB.chats.filter(c=>(c.a===S.company||c.b===S.company)&&chatOk(c));
const chatOk=c=>{const[k,i]=c.obj;if(k==='order'){const o=ord(i);return o&&seeOrder(o)}if(k==='request'){const r=rq(i);return r&&(r.buyer===S.company?can('buy.view',r.point):true)}return can('buy.view')||can('sell.view')};
const unread=c=>Math.max(0,c.msgs.filter(x=>x.st==='ok').length-(c.read[S.company]||0));
/* Факты исполнения, отдельно по точке и предприятию. Меньше пяти завершённых — «Мало данных». */
const MINOBS=5;
function facts(c,point){const os=DB.orders.filter(o=>o.seller===c&&o.src==='market'&&o.done&&(!point||o.sp===point));
 const full=os.filter(o=>!o.lines.some(l=>evs(o,'cancel',l)>0)).length,ontime=os.filter(o=>o.ev.filter(e=>e.t==='recv').every(e=>e.date<=o.due)).length;
 return{n:os.length,full,ontime,few:os.length<MINOBS,from:os.map(o=>o.done).sort()[0]}}
