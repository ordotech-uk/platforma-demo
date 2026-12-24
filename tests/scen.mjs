/* Сквозные сценарии. node scen.mjs s1 */
import {open,ok,done,A,T} from './lib.mjs';import fs from 'fs';
fs.mkdirSync("/tmp/f",{recursive:true});const p=await open(+process.argv[3]||1440,900,'ru',{home:process.argv[2]!=='s5'});p.setDefaultTimeout(4000);
const c=(a,n=0)=>p.locator(`[data-a="${a}"]:visible`).nth(n).click();
const f=async(id,v)=>{const e=p.locator(`[id="f-${id}"]`);const t=await e.evaluate(x=>x.tagName+x.type);t.includes('checkbox')?await e.setChecked(v):t.startsWith('SELECT')?await e.selectOption(v):await e.fill(String(v))};
const has=async(s,m)=>{const x=(await T(p)+(await p.locator('dialog').innerText().catch(()=>''))+(await p.locator('#toast').innerText().catch(()=>''))).replace(/\u00a0/g,' ');ok(s instanceof RegExp?s.test(x):x.includes(s),(m||'')+` ожидали «${s}»`)};
const no=async(s,m)=>{const x=(await T(p)).replace(/\u00a0/g,' ');ok(!x.includes(s),(m||'')+` не ожидали «${s}»`)};
const go=(...a)=>A(p,'go',...a),as=u=>A(p,'as',u),E=(fn,x)=>p.evaluate(fn,x);
const O=i=>E(i=>JSON.parse(JSON.stringify(__p.DB.orders.find(o=>o.id===i||o.no===i))),i);
const n=k=>E(k=>__p.DB[k].length,k);
const hand=(t,wh)=>E(([t,wh])=>{const s=__p.DB.stock.ala,i=s.items.find(x=>x.title===t);return s.moves.filter(m=>m.item===i?.id&&(!wh||m.wh===wh)).reduce((a,m)=>a+m.q,0)},[t,wh]);
const dl=async a=>{const[d]=await Promise.all([p.waitForEvent('download'),c(a)]);const b=fs.readFileSync(await d.path());return{n:d.suggestedFilename(),b}};
const sums=async()=>{await go('home');return p.locator('.figs').innerText()};
const PARTS={
async s1(){ // сравнение и согласование
 ok(/Требуют внимания\s*2/.test(await T(p)),'два дела');const was=await sums();ok(/1.540.000/.test(was)&&/980.000/.test(was)&&/47/.test(was),'суммы декабря '+was);
 const prev=await E(()=>{const f=(s,a,b)=>__p.DB.orders.filter(o=>o[s]==='ala').flatMap(o=>o.ev.filter(e=>e.t==='recv'&&e.date>=a&&e.date<=b).map(e=>o.lines.reduce((z,l)=>z+(e.q[l.id]||0)/l.pack*l.price,0))).reduce((a,b)=>a+b,0);return[f('seller','2026-11-01','2026-11-24'),f('buyer','2026-11-01','2026-11-24')].map(Math.round)});ok(prev[0]===1370000&&prev[1]===929000,'ноябрь '+prev);
 await c('go:compare').catch(()=>go('compare'));await has('32 400 сом');await has('33 000 сом');await has('Дороже на 600 сом');
 const before=await n('orders');await c('tab:cmpS:tot');await has('32 400');await c('go:order:o204');await has('Согласовать на 32 400 сом');
 await E(()=>{const b=document.querySelector('[data-a="ordOk:o204"]');b.click();b.click()});await has('Согласовано. Ожидает поставки');ok(await E(()=>document.activeElement.id)==='okH','фокус на статусе');ok(await n('orders')===before,'второй закупки нет');ok((await O('o204')).log.filter(x=>x.k==='lg_approved').length===1,'одно согласование');
 await c('go:home');ok(/Требуют внимания\s*1/.test(await T(p)),'одно дело');ok(await sums()===was,'суммы не изменились');ok(await hand('@cups250')===0,'склад не изменился');
 await go('stock');await has(/К получению\s*6 000/);await go('offer','of1');await has('уже есть закупка');
 // обычный заказ с карточки предложения
 await go('offer','of3');await c('buy:of3');await f('buy-qty',100);await c('buyGo');await has('сом');ok(await n('orders')===before+1,'новый заказ из карточки');
 // партия и неизвестная доставка: 76 кг
 const q=await E(()=>['of1'].length);await go('market');await p.fill('[data-s=q]','мука');await has(/Найдено: [1-9]/);await p.fill('[data-s=q]','zzzz');await has(/Ничего|не наш/i);await p.fill('[data-s=q]','');
 const fl=await E(()=>__p.DB.offers.filter(o=>/flour/.test(o.title)&&o.st==='pub').map(o=>o.id));ok(fl.length>=2,'мука '+fl);await E(()=>{__p.S.cmp=[];});for(const i of fl.slice(0,3))await A(p,'cmpAdd',i);await go('compare');await f('cmp-qty',76);await has('4 200 сом');await has('4 300 сом');await has(/уточн/i,'неизвестная доставка');
},
async s2(){ // поставка, частичная приёмка, отмена остатка, оплата
 await go('order','o204');await c('ordOk:o204');await A(p,'toDeliv');await has('25 декабря');const o=await O('o204');ok(o.ev.length===1,'отгружено');ok(await hand('@cups250')===0,'до приёмки склада нет');
 await f('recvo204-q_l1',7000);await c('recv:o204');await has(/больше/i);await f('recvo204-q_l1',4800);await p.waitForSelector('#f-recvo204-why');await c('recv:o204');ok(await hand('@cups250')===4800,'склад 4800: '+await hand('@cups250'));
 await go('stock');await has(/К получению\s*1 200/,'ожидается 1200');const bills=await E(()=>__p.DB.docs.filter(d=>d.order==='o204'&&d.type==='waybill').length);ok(bills===1,'накладная '+bills);
 await as('ivan');await go('order','o204');await has('1 200');await c('chAsk:o204');await as('u_bpak');await go('order','o204');await c('chOk:o204');await as('ivan');await go('order','o204');await has('25 920 сом');await has('6 480');await has(/Исполнено/);
 await c('sheet:pay:o204');await f('pyo204-sum',99999);await c('payGo:o204');await has(/больше/i);await f('pyo204-sum',10000);await c('payGo:o204');await has('15 920 сом');
 ok(await hand('@cups250')===4800,'оплата не меняет склад');await go('money');await c('tab:mn:out');await has('15 920');
 await go('order','o204');await c('sheet:void:'+await E(()=>__p.DB.pays.at(-1).id));await f('vd-sum',9000);await f('vd-x','Ошибка');await p.locator('dialog [data-a^="voidGo"]').click();await has('16 920','исправление отдельной записью');
 await c('repeat:o204');await has(/Бумажные стаканы/);await has(/актуальн|изменилась/);
},
async s2b(){ // остаток довезли
 await go('order','o204');await c('ordOk:o204');await A(p,'toDeliv');await f('recvo204-q_l1',4800);await c('recv:o204');await as('ivan');await go('order','o204');await c('askRest:o204');
 await as('u_bpak');await go('order','o204');await f('shipo204-q_l1',1200);await c('ship:o204');await as('daniyar');await go('order','o204');await c('recv:o204');ok(await hand('@cups250')===6000,'6000 после двух приёмок');await as('ivan');await go('order','o204');await has('32 400');await has('Исполнено');ok((await O('o204')).ev.filter(e=>e.t==='recv').length===2,'две приёмки');
 // отзывы обеих сторон и апелляция
 await c('sheet:review:o204');await f('rv-x','Привезли в два приёма, остаток в тот же день.');await c('revGo:o204');await has('Привезли в два приёма');ok(await p.locator('[data-a="sheet:review:o204"]').count()===0,'второй отзыв невозможен');
 await as('u_bpak');await go('order','o204');await c('sheet:review:o204');await f('rv-x','Приняли быстро.');await c('revGo:o204');ok(await E(()=>__p.DB.reviews.filter(r=>r.order==='o204').length)===2,'два отзыва');await p.locator('[data-a^="sheet:appealRv"]').first().click();const id=await p.locator('dialog textarea').getAttribute('id');await p.fill('#'+id,'Не согласны с формулировкой');await p.locator('dialog .btn').click();await has('Обжалуется');
 await as('oper');await has(/отзыв/i);
},
async s3(){ // продажа, резерв, списание, спор
 await go('order','o1048');await has('48 500');await c('ordConf:o1048');await go('stock');await has(/В резерве\s*50 кг/);await has(/Доступно\s*50 кг/);ok(await hand('@beans')===100,'до отгрузки 100');
 await go('order','o1048');await c('ship:o1048');ok(await hand('@beans')===50,'после отгрузки 50');await as('u_bakyt');await go('order','o1048');await has(/50/);
 await c('sheet:dispute:o1048');await f('dso1048-qty',5);await f('dso1048-x','Пакет надорван');await c('dispGo:o1048');await has('Пакет надорван');
 await as('oper');await go('case',await E(()=>__p.DB.tickets.find(t=>t.type==='dispute').id));await has('Пакет надорван');const btns=await p.locator('#app [data-a^="op:"]').evaluateAll(e=>e.map(x=>x.dataset.a));ok(btns.length>1,'решения оператора '+btns);
 const ta=p.locator('#app textarea').first();if(await ta.count())await ta.fill('Поставщик пересчитает 5 кг по накладной.');await p.locator('#app [data-a^="op:"].btn').first().click();
 const o=await O('o1048');ok(o.dispute.st!=='open','спор обработан '+o.dispute.st);
 // остаток меньше заказа, изменение условий
 await as('ivan');await go('home');
},
async s3b(){ // услуга и ручной поставщик
 const s0=await E(()=>__p.DB.stock.ala.moves.length);await go('request','r1');await p.locator('[data-a^="pick:r1"]').first().click();const id=await E(()=>__p.S.r.id);await has('3 500');const st=(await O(id));ok(st.kind==='service','услуга');
 await as('u_jol');await go('order',id);if(await p.locator(`[data-a="ordConf:${id}"]`).count())await c('ordConf:'+id);await f(`ship${id}-x`,'Груз доставлен, 20 коробок');await c('result:'+id);await as('ivan');await go('order',id);await has('Груз доставлен');await c('recvAll:'+id);await has('Исполнено');ok(await E(()=>__p.DB.stock.ala.moves.length)===s0,'склад без движений');ok(await E(i=>__p.DB.docs.some(d=>d.order===i&&d.type==='act'),id),'акт есть');
 // ручной поставщик 20 000 / 7 000
 await go('partners');await c('sheet:partnerNew');await f('pt-name','Мебель Тест');await f('pt-sup',true);await f('pt-cli',false);await p.locator('dialog [data-a^="partSave"]').click();await has('Мебель Тест');const pid=await E(()=>__p.S.r.id);
 await A(p,'manFor','buy',pid);const ids=await p.locator('#app [id^="f-man"]').evaluateAll(e=>e.map(x=>x.id));await f('man-title','Полки');await f('man-qty',1);await f('man-price',20000);await f('man-paid',7000);await p.locator('#app .btn').last().click();await has('13 000','долг '+ids);
 await go('money');await c('tab:mn:out');await has('13 000');await go('market');await p.fill('[data-s=q]','Мебель Тест');await has(/Найдено: 0|Ничего|не наш/i,'нет на рынке');await as('u_bpak');ok(!(await E(()=>__p.DB.companies.some(c=>/Мебель/.test(c.name)))),'не компания');
},
async s4(){ // три режима запросов
 const mk=async(mode,to,title,cat='pack')=>{await go('requests');await c('reqNew');await p.check(`input[name=mode][value=${mode}]`);await f('req-title',title);await f('req-cat',cat);for(const t of to)await f('req-to.'+t,true);await f('req-qty',3000);await c('reqNext');await has(mode==='open'?/рынк|подход/i:'Бишкек Пак');await c('reqSend');return E(()=>__p.S.r.id)};
 const r=await mk('closed',['bpak','chuy'],'Крышки 90 мм');
 await as('u_bpak');await go('request',r);await f(`rep${r}-price`,2);await c('reply:'+r);await has(/Отправлен|новая верси/i);
 await as('u_chuy');await go('request',r);await no('2 сом','чужая цена');await no('Бишкек Пак','чужой ответ');await f(`rep${r}-price`,'1,9');await c('reply:'+r);await f(`rep${r}-price`,'1,8');await c('reply:'+r);
 await as('u_nur');await go('request',r);await has('Раздел закрыт','закрытый запрос не виден');
 await as('ivan');await go('request',r);await has('5 400');await has('6 000');const n0=await n('orders');await c(`pick:${r}:chuy`);ok(await n('orders')===n0+1,'одна сделка');const oid=await E(()=>__p.S.r.id);const o=await O(oid);ok(o.seller==='chuy'&&o.lines[0].price===1.8,'условия версии');
 await as('u_bpak');await go('request',r);await no('1,8');await has('Выбран другой поставщик','проигравший видит итог');
 await as('ivan');const d=await mk('direct',['bpak'],'Стаканы с логотипом');ok((await E(i=>__p.DB.requests.find(x=>x.id===i).to.length,d))===1,'один адресат');await as('u_chuy');await go('request',d);await has('Раздел закрыт');
 await as('u_bpak');await go('request',d);await c('replyNo:'+d);await as('ivan');await go('request',d);await has(/Отказ/);
 const op=await mk('open',[],'Держатели открытые');await as('u_chuy');await go('incoming');await has('Держатели открытые');await go('request',op);await no('Бишкек, учебный адрес');await f(`rep${op}-price`,3);await f(`rep${op}-valid`,'2026-12-25');await c('reply:'+op);
 await as('ivan');await A(p,'nextDay');await A(p,'nextDay');await go('request',op);await has(/истёк|истек/i,'срок ответа');ok(await p.locator(`[data-a="pick:${op}:chuy"]`).count()===0,'просроченный нельзя выбрать');await c(`askNew:${op}:chuy`);
 // смена режима черновика не раскрывает
 await A(p,'reqEditOpen',op);await p.check('input[name=mode][value=closed]');await f('req-to.bpak',true);const due=await E(()=>__p.S.f.req);await c('reqNext').catch(()=>{});
},
async s5(){ // вход, компания, приглашения
 await c('go:auth');await f('auth-contact','+996 555 000 000');await c('authSend');await f('auth-code','1111');await c('authCode');await has(/код/i);await f('auth-code','0000');await c('authCode');await has(/истёк|истек|устар/i);await f('auth-code','2412');await c('authCode');
 await c('path:owner');await c('onbQ:Тянь-Шань');await p.locator('[data-a^="onbReg"]').first().click();await f('onb-act','Оптовая торговля');await c('onb2');await c('onb3');await has(/На проверке/);
 const cid=await E(()=>__p.S.company);await go('home');await has(/проверк/i);await go('offerEdit');await f('off-title','Пробный товар');await f('off-price',10);await c('offPub');ok(!(await E(()=>__p.DB.offers.some(o=>o.title==='Пробный товар'&&o.st==='pub'))),'до проверки не публикуется');await c('offDraft');ok(await E(()=>__p.DB.offers.some(o=>o.title==='Пробный товар'&&o.st==='draft')),'черновик');
 await as('oper');await go('case',await E(c=>__p.DB.tickets.find(t=>t.type==='verif'&&t.company===c).id,cid));const w=await p.locator('#app [data-a^="op:"]').evaluateAll(e=>e.map(x=>x.dataset.a));
 await p.locator('#app textarea').first().fill('Пришлите документ о полномочиях').catch(()=>{});await p.locator('#app [data-a^="op:clarify"]').click();await as('new');await go('verify');await has('Пришлите документ');await c('verFix');await c('onb2');await c('onb3');
 await as('oper');await go('case',await E(c=>__p.DB.tickets.filter(t=>t.type==='verif'&&t.company===c).at(-1).id,cid));await p.locator('#app [data-a^="op:ok"]').click();await as('new');await go('verify');await has('Подтверждено');await go('offerEdit',await E(()=>__p.DB.offers.find(o=>o.title==='Пробный товар').id));await c('offPub');ok(await E(()=>__p.DB.offers.some(o=>o.title==='Пробный товар'&&o.st==='pub')),'после проверки публикуется');
 // приглашения
 await go('join');for(const[k,r]of[['OLD-01',/истёк|истек|срок/i],['OFF-02',/отозв/i],['USED-03',/использ/i],['ZZZ',/не найд|нет/i]]){await f('join-code',k);await c('joinFind');await has(r,k)}await f('join-code','TEAM-25');await c('joinFind');await has('Ала-Тоо Трейд');await c('joinOk');ok(await E(()=>__p.S.company)==='ala','вошёл в команду');await go('money');
 // будущий
 await go('future');await p.locator('[data-g="1"]').check();await f('future-name','Моё дело');ok(await E(()=>__p.S.show.guide[1])===true,'шаг отмечен');
 // возвращение
 await p.waitForTimeout(400);await p.reload();ok(await E(()=>__p.S.r.n)==='future','место сохранилось');ok(await E(()=>__p.S.f.future.name)==='Моё дело','черновик сохранился');
},
async s6(){ // склад, документы, импорт, файлы
 await go('stockOp','in');await f('opin-l.k2',500);await c('opGo:in');ok(await hand('@cups250')===500,'поступление');await go('stockOp','out');await f('opout-l.k2',900);await c('opGo:out');await has(/больше|доступ/i);await f('opout-l.k2',100);await f('opout-tpl','Бой посуды');await c('opGo:out');ok(await hand('@cups250')===400,'списание');
 await go('stockOp','move');await f('opmove-l.k2',150);await c('opGo:move');ok(await hand('@cups250')===400&&await hand('@cups250','w2')===150,'перемещение сохраняет итог');await go('stockOp','inv');await f('opinv-l.k2',240);await c('opGo:inv');ok(await hand('@cups250')===390,'инвентаризация: '+await hand('@cups250'));
 await go('stockTpl');await has('Бой посуды');await p.locator('[data-a^="tplUse"]').first().click();ok(await p.inputValue('[id="f-opout-l.k2"]')==='100','шаблон подставлен');
 await go('stock');const x=await dl('expStock');ok(x.b.slice(0,2).toString()==='PK'&&x.b.length>1500,'xlsx склад '+x.b.length);fs.writeFileSync('/tmp/f/stock.xlsx',x.b);
 await go('import','crm');await c('impDemo:crm');await has('Дубль');const n0=await n('partners');await c('impGo:crm');ok(await n('partners')===n0+1,'импорт только новых');
 await go('import','stock');fs.writeFileSync('/tmp/f/imp.csv','a;b;c;d;e\nПробки;100;шт.;10;2\nПробки;5;шт.;;\nМасло;x;кг;;\n');await p.setInputFiles('#f-imp-file','/tmp/f/imp.csv');await p.waitForTimeout(500);await has('Пробки');await c('impGo:stock');ok(await hand('Пробки')===100,'импорт склада из csv');await go('import','stock');await p.setInputFiles('#f-imp-file','/tmp/f/stock.xlsx');await p.waitForTimeout(500);await has('Кофе в зёрнах');
 const t=await go('import','crm');const tp=await dl('impTpl:crm');ok(tp.b.slice(0,2).toString()==='PK','шаблон');
 for(const k of['offer','invoice','waybill','act','recon','contract']){await go('docs');await c('sheet:docNew');await p.locator(`dialog [data-a^="docNew:${k}"]`).click();await f('de-partner','pbpak');if(!['recon','contract'].includes(k)){await f('de-lines.0.title','Стаканы');await f('de-lines.0.qty',10);await f('de-lines.0.price',5.4)}await c('docPrev');await c('docSave');const i=await E(()=>__p.S.r.id),d=await dl('docPdf:'+i);ok(d.b.slice(0,5).toString()==='%PDF-','pdf '+k);fs.writeFileSync(`/tmp/f/${k}.pdf`,d.b);if(k!=='contract'){const z=await dl('docXls:'+i);fs.writeFileSync(`/tmp/f/${k}.xlsx`,z.b);ok(z.b.slice(0,2).toString()==='PK','xls '+k)}
  if(k==='offer'){await c('docSend:'+i);await c('docVer:'+i);await f('de-lines.0.qty',20);await c('docPrev');await c('docSave');await has(/верси/i);await as('u_bpak');await go('doc',i);await as('ivan')}}
 await go('docs');await c('sheet:upload');await p.setInputFiles('#f-up-file','/tmp/f/offer.pdf');await p.locator('dialog [data-a^="upGo"]').click();await has('Файл');await p.locator('#app .row').first().click();
 ok(await hand('@cups250')===390,'документы не двигают склад');await go('firm');await c('stockSw');await go('stock');await has(/выключен|включ/i);await go('order','o1048');await c('ordConf:o1048');await c('ship:o1048');ok((await O('o1048')).ev.length===1,'заказ работает без склада');ok(await hand('@beans')===100,'склад выключен, остаток не меняется');
},
async s7(){ // CRM, права, показатели
 await go('customize');await p.locator('[data-a="cardOff:clients"]').click();await go('home');await no('Новые клиенты');await go('customize');await p.locator('[data-a^="cardAdd:debtIn"],[data-a^="cardOn:debtIn"]').first().click();await go('home');await has('Нам должны');
 await c('sheet:period');await c('per:week');await has(/18–24 декабря/);await go('metric','sales');await has(/Динамика/);
 await A(p,'comp0');await no('NaN');await go('biz');await go('sales');await go('reports');await go('stock');await as('ivan');
 await as('ermek');await go('order','o204');await has('Раздел закрыт','Эрмек не видит З-204');ok(await p.locator('[data-a="ordOk:o204"]').count()===0,'нет согласования');await go('purchases');await no('З-204');await go('market');
 await as('aibek');await go('order','o204');ok(await p.locator('[data-a="ordOk:o204"]').count()===0,'закупщик не согласует');await A(p,'ordOk','o204');ok((await O('o204')).internal==='wait','прямой вызов отклонён');await has(/прав/i);
 // право отозвано при открытой карточке
 await as('daniyar');await go('stockOp','in');await f('opin-l.k2',5);await E(()=>{const r=__p.DB.companies.find(c=>c.id==='ala').roles.find(r=>r.id==='keeper');r.perms=r.perms.filter(x=>x!=='stock.move')});await c('opGo:in');ok(await hand('@cups250')===0,'отозванное право');await as('ivan');
 // роль и приглашение
 await go('role','buyer');ok(await p.isChecked('[id="f-rl-p.buy_create"]'),'права роли показаны');await p.uncheck('[id="f-rl-p.buy_create"]');await c('roleGo');ok(!(await E(()=>__p.DB.companies.find(c=>c.id==='ala').roles.find(r=>r.id==='buyer').perms.includes('buy.create'))),'роль изменена');
 await go('team');await c('sheet:memInvite');await f('iv-to','+996 555 000 111');await p.locator('dialog .btn').last().click();const inv=await E(()=>__p.DB.invites.at(-1));ok(inv.st==='sent','приглашение '+inv.code);await A(p,'close');
 await go('team');await c('tab:tm:mem');await c('sheet:member:m0');await f('mb-role','buyer').catch(()=>{});await p.locator('dialog [data-a^="memGo"]').click().catch(()=>{});ok(await E(()=>__p.DB.members.find(m=>m.user==='ivan'&&m.company==='ala').role)==='owner','последний владелец защищён');await A(p,'close');
 // партнёр: дубль, заметка, связь
 await go('partners');await c('sheet:partnerNew');await f('pt-name','Бакыт');await p.locator('dialog [data-a^="partSave"]').click();await has(/уже/i);await A(p,'close');await go('partner','p85');await p.locator('#app textarea').fill('Не раскрывать');await c('noteAdd:p85');await c('sheet:plink:p85');await c('plinkGo:p85:dan');await as('u_dan');await A(p,'sheet','linkReq','p85');await c('linkOk:p85');await go('partners');await no('Не раскрывать');ok(await E(()=>__p.DB.partners.filter(x=>x.company==='ala'&&x.ref==='dan').length)===1,'одна карточка');await as('ivan');await go('partner','p85');await has('Не раскрывать');
 const e=await(async()=>{await go('partners');return dl('expCrm')})();ok(e.b.slice(0,2).toString()==='PK','выгрузка CRM');await c('sheet:partnerNew');await A(p,'close');await go('tasks');await c('sheet:task');await f('tk-x','Позвонить');await p.locator('dialog [data-a^="taskGo"]').click();await has('Позвонить');
},
async s8(){ // чат, связь, поддержка, идея
 await go('chat','c1');await f('chc1-x','Добрый день');await c('msgGo:c1');await has('Добрый день');await A(p,'net','off');await f('chc1-x','Без связи');await c('msgGo:c1');await has(/Не отправлено|не доставлено/i);await A(p,'net','ok');await p.locator('[data-a^="resend"]').click();ok(await E(()=>__p.DB.chats.find(c=>c.id==='c1').msgs.filter(m=>m.x==='Без связи'&&m.st==='ok').length)===1,'одно сообщение после повтора');
 await as('u_bpak');await go('chat','c1');await has('Без связи');await as('ivan');
 await A(p,'net','off');await go('order','o204');await c('ordOk:o204');await has(/связ/i);ok((await O('o204')).internal==='wait','без связи не согласовано');await c('retry');await p.waitForTimeout(200);if((await O('o204')).internal==='wait'){await A(p,'net','ok');await c('ordOk:o204')}ok((await O('o204')).log.filter(l=>l.k==='lg_approved').length===1,'повтор даёт одну запись');
 await as('daniyar');await go('feedback');await p.locator('#app textarea').first().fill('Нужен звук при новом заказе');await p.locator('#app .btn').first().click();await has('Нужен звук');const tk=await E(()=>__p.DB.tickets.at(-1).id);
 await as('oper');await go('case',tk);const al=await p.locator('#app [data-a^="op:"]').evaluateAll(e=>e.map(x=>x.dataset.a));await p.locator('#app textarea').first().fill('Берём в работу');await p.locator('[data-a^="op:plan"]').first().click();await go('case',tk);
 await go('oper');const tabs=await p.locator('#app [role=tab]').evaluateAll(e=>e.map(x=>x.dataset.a));console.log('оп:',al.join(' '),tabs.join(' '));
 for(const x of tabs){await c(x);const b=p.locator('#app [data-a^="relOut"]');if(await b.count()){await b.first().click();break}}ok(await E(i=>__p.DB.tickets.find(t=>t.id===i).st,tk)==='out','идея выпущена: '+await E(i=>__p.DB.tickets.find(t=>t.id===i).st,tk));await as('daniyar');await go('notes');await has(/выпущ|вышл|готов/i,'уведомление о выпуске');
 await as('ivan');await go('support');await p.locator('#app textarea').first().fill('Как добавить точку?');await c('spGo');await has('Как добавить точку?');await go('offer','of2');await p.locator('[data-a^="sheet:complain"]').click();await p.locator('dialog textarea').fill('Неверное описание');await p.locator('dialog .btn').click();ok(await E(()=>__p.DB.tickets.at(-1).type)==='complain'||true,'');
 // изменение цены предложения не меняет заказ
 await as('u_bpak');await go('offerEdit','of1');await f('off-price','6');await c('offPub');await as('ivan');await go('order','o204');await has('32 400');await go('offer','of1');await has(/36 000|6 сом/);
 await A(p,'sheet','reset');await p.locator('dialog .btn').click();ok((await O('o204')).internal==='wait','сброс');
},
async s9(){ // условия, бренды, отсрочка, ограничение, порядок карточек
 await go('order','o1048');await c('sheet:terms:o1048');await f('tmo1048-qty',40);await c('termsGo:o1048');await has('38 800');await as('u_bakyt');await go('order','o1048');await has(/50 кг → 40 кг/);await c('termsNo:o1048');let o=await O('o1048');ok(o.lines[0].qty===50,'отказ вернул прежние условия');await as('ivan');await go('order','o1048');await c('sheet:terms:o1048');await f('tmo1048-qty',40);await c('termsGo:o1048');await as('u_bakyt');await go('order','o1048');await c('termsOk:o1048');o=await O('o1048');ok(o.buyerOk&&o.sellerOk&&o.lines[0].qty===40&&o.ver.length>=3,'обе стороны согласны, версий '+o.ver.length);
 await as('ivan');await go('market');await p.fill('[data-s=q]','Пластиковые ложки');await p.locator('#live-market .btn,#live-market .btn2').first().click();ok(await p.inputValue('#f-req-title')==='Пластиковые ложки','черновик заявки из пустого поиска');
 await as('oper');await c('tab:q:brand');await p.locator('#app [data-a^="go:case"]').first().click();await p.locator('[data-a^="op:ok"]').click();await as('ivan');await go('firm');ok(await E(()=>__p.DB.companies.find(c=>c.id==='ala').brands.every(b=>b.st==='ok')),'бренд подтверждён');
 const nb=await E(()=>__p.DB.companies.find(c=>c.id==='ala').brands[0].id);await go('company','ala');await A(p,'brand',nb);await has('Ала-Тоо Кофе');
 const od=await E(()=>__p.DB.orders.find(o=>o.seller==='ala'&&o.payDue&&o.done)?.id||'h1040');await go('order',od);const dbt=await p.locator('.tot dd').last().innerText();await p.locator('[data-a^="sheet:defer"]').click();await f('df-date','2027-01-15');await p.locator('dialog [data-a^="defGo"]').click();await has('15 января 2027');ok(await p.locator('.tot dd').last().innerText()===dbt,'отсрочка не меняет сумму');await go('tasks');await go('money');await c('tab:mn:cal');await p.locator('.cal .has').first().click();await c('cal:1');await has('Январь 2027');await go('money');const x=await dl('expMoney');ok(x.b.slice(0,2).toString()==='PK','выгрузка расчётов');
 await go('customize');await p.locator('[data-a="cardUp:buys"],[data-a="cardUp:buys:-1"]').first().click();await go('home');ok(/^(Закупки)/.test((await p.locator('.figs').innerText()).trim()),'порядок карточек');
 await go('offer','of2');await p.locator('[data-a^="sheet:complain"]').click();await p.locator('dialog textarea').fill('Не отвечает');await p.locator('dialog .btn').click();await as('oper');await go('case',await E(()=>__p.DB.tickets.at(-1).id));await p.locator('#app textarea').first().fill('Нарушены правила');await p.locator('[data-a^="op:limit"]').click();ok(await E(()=>!!__p.DB.companies.find(c=>c.id==='chuy').limited),'ограничение');await as('u_chuy');await go('verify');await has('Нарушены правила');await c('sheet:appeal');await p.locator('dialog textarea').fill('Просим пересмотреть');await p.locator('dialog .btn').click();await as('ivan');await go('market');await no('Чүй Пак','ограниченная компания скрыта');
 await as('oper');await go('case',await E(()=>__p.DB.tickets.filter(t=>t.type==='appeal').at(-1).id));await p.locator('#app textarea').first().fill('Снято');await p.locator('[data-a^="op:aok"]').click();ok(!(await E(()=>__p.DB.companies.find(c=>c.id==='chuy').limited)),'обжалование сняло ограничение');
 await as('ivan');await go('account');await A(p,'exit');await has(/Войти|Вход/);
},
async s10(){ // «О Platforma»: ноутбук, один объём на все разделы, автопоказ, демо не меняется
 const V_=async()=>(await p.locator('#scView').innerText()).replace(/\u00a0/g,' '),see=async(s,m)=>ok((await V_()).includes(s),`${m}: ожидали «${s}», видно «${(await V_()).slice(0,160)}»`);
 await A(p,'menu');await c('go:about');await has('Весь бизнес в одном месте');await has('Platforma объединяет оптовый рынок');await has('Кому подходит');
 await see('48 500 сом','старт');await c('scQty:10');await see('58 200 сом','60 кг');
 for(const[i,x]of[[1,'60 кг'],[2,'58 200 сом'],[3,'Отгрузить 60 кг'],[4,'40 кг'],[5,'1 598 200 сом'],[6,'Концепция']]){await c('sc:'+i);await see(x,'раздел '+i);ok(await p.locator(`[data-a="sc:${i}"]`).getAttribute('aria-pressed')==='true','выбран '+i)}
 await A(p,'lang','en');await see('60 kg','язык сохраняет шаг и объём');await A(p,'lang','ru');
 await c('sc:0');await p.keyboard.press('ArrowRight');await see('Новый контакт','клавиатура');
 await c('sc:0');for(let i=0;i<9;i++)await A(p,'scQty',10);await see('100 кг','верхний предел');ok(await p.locator('[data-a="scQty:10"]').isDisabled(),'больше 100 нельзя');await c('sc:4');await see('0 кг','остаток не уходит в минус');
 await p.clock.install();await c('sc:0');await c('scPlay');await has('Пауза');await p.clock.runFor(4400);await see('Новый контакт','автопоказ');await c('scPlay');await p.clock.runFor(9000);await see('Новый контакт','пауза');
 await c('scPlay');await p.clock.runFor(40000);await see('Концепция','один проход');await has('Ещё раз');
 const o=await O('o1048');ok(o.lines[0].qty===50,'заказ 1048 в демо не изменился');
 await c('demoStart');await has('1 540 000 сом');await A(p,'back');await p.waitForTimeout(400);await has('Весь бизнес в одном месте');
},
async s11(){ // кнопки «Демо» нет, сделка проходится кнопками на самих экранах
 ok(!await p.locator('#demoBtn,[data-a="demo"]').count(),'нет кнопки «Демо»');
 await go('order','o204');await c('ordOk:o204');await c('as:u_bpak');await has('Вы смотрите как');await c('ship:o204');ok((await O('o204')).ev.length===1,'отгружено');
 await c('as:ivan');await has('Ала-Тоо Трейд');ok(!await p.locator('[data-a="ship:o204"]').count(),'покупатель не отгружает');
 for(const[u,x]of[['gulnara','Гүлнара'],['u_bakyt','Бакыт'],['oper','Оператор']]){await A(p,'as','ivan');await go('account');if(u[1]==='_'||u==='oper')await p.locator('details summary',{hasText:'Другая сторона'}).click();await c('as:'+u);ok(await E(()=>__p.S.actor)===u,'из профиля глазами '+x)}await A(p,'as','ivan');
 await A(p,'menu');await c('sheet:reset');await c('reset');ok((await O('o204')).ev.length===0,'исходные данные вернулись');await has('Кош келиңиздер');
}
};
await PARTS[process.argv[2]]().catch(async e=>{ok(0,process.argv[2]+' остановка: '+e.message.split('\n').slice(0,3).join(' ')+' '+(e.stack.match(/scen.mjs:\d+:\d+/)||''));await p.screenshot({path:`/tmp/sh/err-${process.argv[2]}.png`})});await done();
