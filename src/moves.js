/* Действия над общими записями. Каждое проверяет право, связь и повтор. */
const SIDE={buy:'sell',sell:'buy'};
const now=()=>new Date().toTimeString().slice(0,5);
const toast=(k,v,o={})=>{S.toast={k,v,...o,n:Date.now()}};
let retryFn=null,running=false;
/* key — ключ операции: пока она идёт или уже записана, повтор ничего не меняет */
async function run(key,ok,fn,o={}){
 if(running)return;
 if(!ok){toast('noRight',null,{bad:1});draw();return}
 if(o.once&&DB.keys[key]){toast('already');draw();return}
 const again=()=>run(key,typeof o.recheck==='function'?o.recheck():ok,fn,o);
 if(S.net==='off'){retryFn=again;toast('offline',null,{bad:1,retry:1});draw();return}
 if(S.net!=='ok'){running=true;S.busy=o.btn||key;draw();await new Promise(r=>setTimeout(r,S.net==='slow'?1600:500));running=false;S.busy=null;
  if(S.net==='fail'){S.net='ok';retryFn=again;toast('failed',null,{bad:1,retry:1});draw();return}}
 if(o.once&&DB.keys[key])return;
 if(o.once)DB.keys[key]=S.today;
 S.toast=null;fn();save();if(!o.nav)draw(o.focus);
}
const log=(o,k,v)=>o.log.push({d:S.today,u:S.actor,k,v});
const notify=(company,perm,point,k,v,to)=>DB.notes.push({id:id('n'),company,perm,point,k,v,to,d:S.today,read:[S.actor]});
const notifyU=(user,company,k,v,to)=>DB.notes.push({id:id('n'),user,company,k,v,to,d:S.today,read:[]});
const other=o=>side(o)==='buy'?{c:o.seller,p:o.sp,perm:'sell.view'}:{c:o.buyer,p:o.bp,perm:'buy.view'};
const tell=(o,k)=>{const x=other(o);if(x.c)notify(x.c,x.perm,x.p,k,{no:o.no},['order',o.id])};

/* Одна карточка на контрагента: сначала ищем связь, потом заводим новую */
function ensurePartner(company,ref,role,src='market'){
 let p=DB.partners.find(x=>x.company===company&&x.ref===ref);
 if(!p){const c=co(ref);p={id:id('p'),company,ref,kind:c.type,name:c.name,cli:false,sup:false,seg:role==='cli'?'@seg_cafe':'@seg_sup',owner:company===S.company?S.actor:DB.members.find(x=>x.company===company&&x.role==='owner')?.user,src,stage:'talk',first:null,phone:c.contacts.phone,req:'',notes:[],point:co(company).points[0].id};DB.partners.push(p)}
 p[role]=true;return p;
}
function addDoc(d){const x={id:id('d'),company:S.company,no:({waybill:'Н-',act:'А-',invoice:'С-',offer:'КП-',contract:'Д-',recon:'СВ-',file:'Ф-'}[d.type]||'')+DB.nextDoc++,date:S.today,st:'ok',v:1,lines:[],sum:0,sent:[],...d};DB.docs.push(x);return x}
function findItem(company,l,make){const st=DB.stock[company];if(!st)return null;let it=st.items.find(i=>same(i,l));if(!it&&make){it={id:id('k'),title:l.title,unit:l.unit,min:0,cost:null,basis:null};st.items.push(it)}return it}
function stockMove(company,l,qty,wh,type,ref){if(!co(company).stock||!qty)return;const it=findItem(company,l,qty>0);if(!it)return;const st=DB.stock[company];const w=wh||st.wh[0].id;st.moves.push({id:id('v'),item:it.id,wh:w,q:qty,t:type,d:S.today,u:S.actor,ref});
 const left=st.moves.filter(v=>v.item===it.id).reduce((s,v)=>s+v.q,0);if(left>=it.min)it.low=false;else if(qty<0&&!it.low){it.low=true;notify(company,'stock.view',null,'nt_low',{t:it.title},['item',it.id])}}

function newOrder(o){const x={id:id('o'),no:o.no||'З-'+DB.nextBuy++,kind:'good',src:'market',lines:[],del:{k:'incl',cost:0},date:S.today,due:S.today,buyerOk:null,sellerOk:null,internal:null,ev:[],done:null,log:[],...o};
 const l=x.lines[0];x.ver=x.ver||[{v:1,date:S.today,by:S.company,qty:l?.qty,price:l?.price,del:x.del,due:x.due,okB:x.buyerOk,okS:x.sellerOk}];
 if(x.buyer&&x.seller){const a=ensurePartner(x.buyer,x.seller,'sup'),b=ensurePartner(x.seller,x.buyer,'cli');a.stage=b.stage='order';x.partner=x.buyer===S.company?a.id:b.id;if(x.buyer===S.company)x.sPartner=b.id;else x.bPartner=a.id}
 DB.orders.push(x);return x}
function finish(o){if(!o.done&&!oRest(o)&&o.dispute?.st!=='open'){o.done=S.today;log(o,'lg_done');for(const p of DB.partners)if([o.partner,o.sPartner,o.bPartner].includes(p.id)){p.stage='done';p.first=p.first||S.today}}}

const M={
 approve(o){o.internal='ok';o.buyerOk=S.today;const v=o.ver?.at(-1);if(v)v.okB=S.today;log(o,'lg_approved');tell(o,'nt_approved')},
 rejectBuy(o,why){o.off='rejected';o.why=why;log(o,'lg_rejected');if(o.seller)tell(o,'nt_cancelled')},
 confirm(o){o.sellerOk=S.today;const v=o.ver?.at(-1);if(v)v.okS=S.today;log(o,'lg_sellerOk');tell(o,'nt_confirmed')},
 decline(o,why){o.off='declined';o.why=why;log(o,'lg_declined');tell(o,'nt_declined')},
 ship(o,qs,wh){o.ev.push({t:'ship',date:S.today,q:qs,u:S.actor});if(o.kind==='good')for(const l of o.lines)stockMove(o.seller,l,-(qs[l.id]||0),wh,'ship',o.id);
  const d=addDoc({company:o.seller||o.buyer,type:o.kind==='service'?'act':'waybill',order:o.id,partner:o.seller===S.company?(o.sPartner||o.partner):o.partner,lines:o.lines.filter(l=>qs[l.id]).map(l=>({title:l.title,unit:l.unit,qty:qs[l.id],price:l.price,pack:l.pack})),sum:o.lines.reduce((s,l)=>s+val(l,qs[l.id]||0),0),sent:[o.buyer].filter(Boolean)});
  log(o,o.kind==='service'?'lg_result':'lg_shipped',{no:d.no});if(o.buyer&&o.seller)tell(o,o.kind==='service'?'nt_result':'nt_shipped')},
 recv(o,qs,why,wh){const short={};for(const l of o.lines){const w=L_(o,l).way-(qs[l.id]||0);if(w>0)short[l.id]=w}
  o.ev.push({t:'recv',date:S.today,q:qs,short,why,u:S.actor});if(o.kind==='good'&&o.buyer)for(const l of o.lines)stockMove(o.buyer,l,qs[l.id]||0,wh,'recv',o.id);
  const bad=Object.keys(short).length;log(o,bad?'lg_recvPart':'lg_recv');if(o.buyer&&o.seller)tell(o,bad?'nt_short':'nt_recv');finish(o)},
 change(o){o.change={by:side(o),q:Object.fromEntries(o.lines.map(l=>[l.id,L_(o,l).rest])),date:S.today};log(o,'lg_askCancel');tell(o,'nt_askCancel')},
 cancelRest(o,q){o.ev.push({t:'cancel',date:S.today,q,u:S.actor});o.change=null;log(o,'lg_cancelRest');finish(o)},
 terms(o,f){const l=o.lines[0],s=side(o);o.ver.push({v:o.ver.length+1,date:S.today,by:S.company,qty:+f.qty,price:+f.price,del:f.del,due:f.due,okB:s==='buy'?S.today:null,okS:s==='sell'?S.today:null,prev:{qty:l.qty,price:l.price,del:o.del,due:o.due}});
  if(s==='buy'){o.sellerOk=null;o.buyerOk=S.today}else{o.buyerOk=null;o.sellerOk=S.today}Object.assign(l,{qty:+f.qty,price:+f.price});o.del=f.del;o.due=f.due;log(o,'lg_terms',{v:o.ver.length});tell(o,'nt_terms')},
 acceptTerms(o){const v=o.ver.at(-1);if(side(o)==='buy'){o.buyerOk=S.today;v.okB=S.today;if(o.internal==='wait')o.internal='ok'}else{o.sellerOk=S.today;v.okS=S.today}log(o,'lg_termsOk',{v:v.v});tell(o,'nt_termsOk')},
 dispute(o,f){const tk={id:id('q'),type:'dispute',company:S.company,user:S.actor,x:f.x,ref:o.id,file:f.file,date:S.today,st:'new',log:[],who:null};DB.tickets.push(tk);o.dispute={st:'open',line:f.line,qty:+f.qty,x:f.x,file:f.file,by:side(o),tk:tk.id};log(o,'lg_dispute');tell(o,'nt_dispute')},
 pay(o,f){DB.pays.push({id:id('y'),order:o.id,by:S.company,sum:+f.sum,date:f.date,basis:f.basis,u:S.actor});log(o,'lg_paid',{s:mt(+f.sum)})},
 review(o,f){DB.reviews.push({id:id('w'),order:o.id,by:S.company,about:side(o)==='buy'?o.seller:o.buyer,point:side(o)==='buy'?o.sp:o.bp,x:f.x,time:f.time,full:f.full,date:S.today,st:'ok'});tell(o,'nt_review')},
 ticket(f){const x={id:id('q'),company:S.company||null,user:S.actor,date:S.today,st:'new',log:[],who:null,...f};DB.tickets.push(x);return x}
};
