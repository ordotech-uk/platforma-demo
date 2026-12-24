/* Вымышленные данные. Все суммы на главной складываются из этих записей. */
const PERMS=['buy.view','buy.create','buy.approve','sell.view','sell.edit','catalog.edit','stock.view','stock.move','docs.view','docs.edit','pay.view','pay.mark','crm.view','crm.edit','crm.all','export','team.manage','company.edit'];
const ROLE_TPL={
 owner:PERMS,
 staff:['buy.view','sell.view','stock.view','docs.view'],
 buyer:['buy.view','buy.create','crm.view','crm.edit','docs.view'],
 sales:['sell.view','sell.edit','catalog.edit','crm.view','crm.edit','docs.view','docs.edit'],
 keeper:['buy.view','sell.view','stock.view','stock.move','docs.view'],
 acc:['buy.view','sell.view','docs.view','docs.edit','pay.view','pay.mark','crm.view','crm.all','export','stock.view']};
const PLACES=['bishkek','alamedin','osh'];
const CATS=['pack','food','coffee','build','logi','serv'];

function seed(){
 const roles=()=>Object.entries(ROLE_TPL).map(([k,p])=>({id:k,name:'@role_'+k,perms:[...p]}));
 const co=(id,name,type,o={})=>({id,name:'~'+name,type,city:'@bishkekCity',act:'@act_'+id,inn:'0'+String(1000000000000+id.length*7919*id.charCodeAt(0)),since:'2026-03-10',
  verif:{biz:'ok',power:'ok',at:'2026-10-02',by:'@operator'},limited:null,stock:false,roles:roles(),brands:[],contacts:{phone:'+996 555 00 00 '+(10+id.charCodeAt(1)%80),mail:id+'@example.kg'},site:'',logo:null,hours:'@hoursStd',routes:'',...o,points:o.points||[{id:id+'1',name:'@mainPoint',city:'bishkek',addr:'@addr_demo',dist:{bishkek:o.d??5}}]});
 const companies=[
  co('ala','Ала-Тоо Трейд','llc',{stock:true,points:[{id:'ala1',name:'@pt_main',city:'bishkek',addr:'@addr_ala1',dist:{bishkek:0}},{id:'ala2',name:'@pt_alamedin',city:'alamedin',addr:'@addr_ala2',dist:{bishkek:8}}],
   brands:[{id:'b1',name:'~Ала-Тоо Кофе',st:'ok'},{id:'b2',name:'~Тоо Пак',st:'review'}],desc:'@desc_ala'}),
  co('alas','Ала-Тоо Сервис','llc',{act:'@act_alas'}),
  co('bpak','Бишкек Пак','llc',{stock:true,points:[{id:'bpak1',name:'@pt_wh',city:'bishkek',addr:'@addr_demo',dist:{bishkek:3}},{id:'bpak2',name:'@pt_shop',city:'bishkek',addr:'@addr_demo2',dist:{bishkek:9}}],desc:'@desc_bpak'}),
  co('chuy','Чүй Пак','llc',{d:12,desc:'@desc_chuy'}),
  co('bakyt','Бакыт','cafe',{d:4}),
  co('nur','Нур Азык','llc',{d:6}),co('dan','Дан Булак','ie',{d:11}),co('sary','Сары-Өзөн Ун','llc',{d:22}),
  co('jol','Жол Карго','ie',{d:7}),co('tez','Тез Ташуу','llc',{d:5}),
  co('usta','Уста Сервис','ie',{d:6}),co('kurul','Курулуш База','llc',{d:15}),
  co('osh','Ош Кофе','llc',{city:'@oshCity',points:[{id:'osh1',name:'@mainPoint',city:'osh',addr:'@addr_demo',dist:{osh:4}}]})];
 const users=[
  {id:'ivan',name:'~Иван Иванович Иванов',first:'~Иван Иванович'},{id:'aibek',name:'~Айбек Токтогулов'},{id:'aigul',name:'~Айгүл Садыкова'},{id:'daniyar',name:'~Данияр Усенов'},{id:'gulnara',name:'~Гүлнара Асанова'},{id:'ermek',name:'~Эрмек Жумабаев'},
  {id:'u_bpak',name:'~Нурлан Осмонов'},{id:'u_chuy',name:'~Асель Мамытова'},{id:'u_bakyt',name:'~Бакыт Алиев'},{id:'u_nur',name:'~Жылдыз Эсенова'},{id:'u_dan',name:'~Тимур Касымов'},{id:'u_jol',name:'~Канат Исаев'},{id:'u_tez',name:'~Мирлан Абдиев'},{id:'oper',name:'~Чолпон Бекова'},{id:'new',name:'@newUser'}];
 const members=[['ivan','ala','owner','*'],['ivan','alas','owner','*'],['aibek','ala','buyer',['ala1']],['aigul','ala','sales','*'],['daniyar','ala','keeper',['ala1']],['gulnara','ala','acc','*'],['ermek','ala','buyer',['ala2']],
  ['u_bpak','bpak','owner','*'],['u_chuy','chuy','owner','*'],['u_bakyt','bakyt','owner','*'],['u_nur','nur','owner','*'],['u_dan','dan','owner','*'],['u_jol','jol','owner','*'],['u_tez','tez','owner','*']]
  .map(([user,company,role,points],i)=>({id:'m'+i,user,company,role,points,st:'ok',extra:null}));
 const invites=[{id:'i1',code:'TEAM-25',company:'ala',point:'ala1',role:'keeper',st:'sent',till:'2026-12-31'},{id:'i2',code:'OLD-01',company:'ala',point:'ala1',role:'buyer',st:'expired',till:'2026-12-10'},{id:'i3',code:'OFF-02',company:'ala',point:'ala2',role:'sales',st:'revoked',till:'2026-12-31'},{id:'i4',code:'USED-03',company:'ala',point:'ala1',role:'acc',st:'used',till:'2026-12-31'}];

 const off=(id,company,kind,cat,title,price,o={})=>({id,company,kind,cat,title,price,unit:'pcs',pack:1,min:1,step:1,chars:'@ch_'+id,avail:'stock',lead:'2026-12-26',del:{k:'incl',cost:0},points:[company+'1'],zone:'@zone_bishkek',upd:'2026-12-23',st:'pub',brand:null,art:cat,limits:'',...o});
 const offers=[
  off('of1','bpak','good','pack','@cups250',5.4,{min:1000,step:500,lead:'2026-12-25',points:['bpak1','bpak2'],art:'cups',key:'cups250'}),
  off('of2','chuy','good','pack','@cups250',5.2,{min:1000,step:1000,lead:'2026-12-26',del:{k:'fixed',cost:1800},art:'cups',key:'cups250'}),
  off('of3','nur','good','food','@flour',1050,{unit:'kg',pack:25,art:'sack',key:'flour'}),
  off('of4','dan','good','food','@flour',700,{unit:'kg',pack:15,del:{k:'fixed',cost:100},art:'sack',key:'flour'}),
  off('of5','sary','good','food','@flour',1980,{unit:'kg',pack:50,del:{k:'unknown'},lead:'2026-12-28',art:'sack',key:'flour'}),
  off('of6','bpak','good','pack','@lids',1.9,{min:500,step:500,art:'box'}),
  off('of7','chuy','good','pack','@bags',7,{min:500,step:100,del:{k:'fixed',cost:600},art:'box'}),
  off('of8','ala','good','coffee','@beans',970,{unit:'kg',min:5,step:1,lead:'2026-12-25',brand:'b1',art:'coffee',points:['ala1','ala2']}),
  off('of9','osh','good','coffee','@beans',940,{unit:'kg',min:10,step:5,lead:'2026-12-30',del:{k:'unknown'},zone:'@zone_kg',art:'coffee'}),
  off('of10','jol','service','logi','@haul',3500,{unit:'trip',lead:'2026-12-27',zone:'@zone_haul',limits:'@lim_haul',art:'truck'}),
  off('of11','tez','service','logi','@haul',null,{unit:'trip',lead:'2026-12-26',zone:'@zone_haul',limits:'@lim_haul2',del:{k:'incl',cost:0},art:'truck'}),
  off('of12','usta','service','serv','@repair',1200,{unit:'hour',lead:'2026-12-25',limits:'@lim_repair',art:'tool'}),
  off('of13','kurul','good','build','@cement',430,{unit:'kg',pack:50,min:5,del:{k:'pickup',cost:0},art:'sack'}),
  off('of14','nur','good','food','@sugar',4200,{unit:'kg',pack:50,art:'sack'}),
  off('of15','ala','good','pack','@holders',3.2,{min:200,step:50,art:'box',st:'draft'})];

 const orders=[],pays=[],partners=[],docs=[];
 const line=(title,unit,qty,price,o={})=>({id:'l1',title,unit,pack:1,qty,price,...o});
 /* История за ноябрь и декабрь: 39 и 47 новых клиентов, итоги совпадают с главной */
 const W1='Арча Айчүрөк Манас Тулпар Жетиген Сайма Бермет Кербен Нооруз Чолпон Байчечек Мурас Дастан Алтын Кут Береке Шоола Саамал Жибек Ынтымак Аска Булак Дордой Эне-Сай Жаз Күмүш Ак-Кеме Сонун Талас Нарын Достук Умай Айыл Тоолор Керемет Шанс Гүлзат Арстан Беш-Таш Каухар Самал Толкун Арал Жылдыз Бирлик Мээрим Таң Чынар Алма Өзөн Сары-Челек Үмүт Тынчтык Ордо Асман Кызгалдак Арман Дос Жайлоо Кайнар Зымырык Акжол Нурай Салтанат Келечек Аманат Жаңы-Таң Рахат Көл Данек Кубат Мейкин Сейил Үзүм Ырыс Бакдөөлөт Чаткал Жаштык Өрүк Калем Сырдаш Аваз Бостон Кербез Ташрабат Айжаз Көкжар'.split(' ');
 const goods=[['@beans','kg',970,40],['@cups350','pcs',7.5,3000],['@beans','kg',970,24],['@lids','pcs',2.5,4000],['@napkins','pack',85,200],['@beans','kg',970,55]];
 let no=946,wi=0;
 const hist=(month,news,total,nRep,to)=>{let left=total;const n=news+nRep;
  for(let i=0;i<n;i++){const g=goods[(i*5+month)%6],isNew=i<news;let pid;
   if(isNew){pid='p'+(++wi);partners.push({id:pid,company:'ala',ref:null,kind:['cafe','cafe','shop','rest'][wi%4],name:'~'+W1[wi-1],cli:true,sup:false,seg:['@seg_cafe','@seg_cafe','@seg_shop','@seg_rest'][wi%4],owner:wi%3?'aigul':'ivan',src:wi%5<2?'market':wi%5===2?'advice':'manual',stage:'done',first:null,phone:'+996 700 00 '+String(10+wi%80)+' 00',req:'',notes:[],point:'ala1'})}
   else pid='p'+(1+(i*7)%Math.max(1,wi));
   const day=String(1+Math.floor((i%n)*(to-1)/n)+(i%2)).padStart(2,'0'),date=`2026-${month}-${day}`;
   let[title,unit,price,qty]=g;qty=Math.round(qty*(.7+((i*37)%60)/100));if(unit==='pcs')qty=Math.round(qty/100)*100;
   let sum=Math.round(price*qty);const rest=n-i-1,avg=left/(rest+1);
   const k=avg/sum;if(k>1.4||k<.7){qty=Math.max(1,Math.round(qty*k));if(unit==='pcs')qty=Math.max(100,Math.round(qty/100)*100);sum=Math.round(price*qty)}
   if(!rest){title='@bags';unit='pcs';price=10;qty=left/10;sum=left}
   else{const r=(left-sum)%10;if(r){title='@bags';unit='pcs';price=10;qty=Math.max(1,Math.round(sum/10));sum=qty*10}}
   left-=sum;const p=partners.find(x=>x.id===pid);if(!p.first||date<p.first)p.first=date;
   const oid='h'+no;orders.push({id:oid,no:'№\u00a0'+no,seller:'ala',buyer:null,partner:pid,sp:i%6===5?'ala2':'ala1',kind:'good',src:p.src==='market'?'market':'manual',lines:[line(title,unit,qty,price)],del:{k:'incl',cost:0},date,due:date,buyerOk:date,sellerOk:date,internal:null,hist:true,ev:[{t:'ship',date,q:{l1:qty}},{t:'recv',date,q:{l1:qty}}],done:date,log:[]});no++;
   const debt=month===12&&i%9===4?.5:month===12&&i%13===7?1:0;if(debt<1)pays.push({id:'pp'+no,order:oid,by:'ala',sum:sum-Math.round(sum*debt/10)*10,date,basis:'@basisTransfer'});if(debt)orders[orders.length-1].payDue=addDays(date,i%2?7:14)}};
 hist(11,39,1370000,6,24);hist(12,47,1540000,8,24);
 const sup=[['s1','Кенч Кофе','@beansGreen','kg',610],['s2','Пак Импорт','@cups350','pcs',4.8],['s3','Бумага Плюс','@napkins','pack',52]];
 sup.forEach(([pid,n],i)=>partners.push({id:pid,company:'ala',ref:null,kind:'llc',name:'~'+n,cli:false,sup:true,seg:'@seg_sup',owner:'aibek',src:'manual',stage:'done',first:'2026-0'+(4+i)+'-12',phone:'+996 555 00 20 1'+i,req:'',notes:[],point:'ala1'}));
 let bn=181;const buys=(month,total,n)=>{let left=total;for(let i=0;i<n;i++){const s=sup[i%3];let[,,title,unit,price]=s,sum;const date=`2026-${month}-${String(2+i*3).padStart(2,'0')}`;
   let qty=Math.round(left/(n-i)/price);if(unit==='pcs')qty=Math.round(qty/100)*100;sum=Math.round(price*qty);if(i===n-1){price=left/Math.round(left/price/10)/10;title='@beansGreen';unit='kg';price=Math.round(price);price=500;qty=left/500;sum=left}
   else{const r=(left-sum)%500;if(r){price=500;title='@beansGreen';unit='kg';qty=Math.round(sum/500);sum=qty*500}}
   left-=sum;const oid='z'+bn;orders.push({id:oid,no:'З-'+bn,buyer:'ala',seller:null,partner:s[0],bp:i%5===4?'ala2':'ala1',kind:'good',src:'manual',lines:[line(title,unit,qty,price)],del:{k:'incl',cost:0},date,due:date,buyerOk:date,sellerOk:date,internal:'ok',hist:true,ev:[{t:'ship',date,q:{l1:qty}},{t:'recv',date,q:{l1:qty}}],done:date,log:[]});bn++;
   const debt=month===12&&i>4?.4:0;pays.push({id:'pz'+bn,order:oid,by:'ala',sum:sum-Math.round(sum*debt/10)*10,date,basis:'@basisTransfer'});if(debt)orders[orders.length-1].payDue=addDays(date,i%2?6:21)}};
 buys(11,929000,8);buys(12,980000,8);
 for(const p of partners)if(p.first>='2026-12-01'&&p.src==='market')p.notes=[];

 /* Две живые сделки примера */
 partners.push({id:'pbakyt',company:'ala',ref:'bakyt',kind:'cafe',name:'~Бакыт',cli:true,sup:false,seg:'@seg_cafe',owner:'aigul',src:'market',stage:'order',first:null,phone:'+996 555 00 00 27',req:'',notes:[{d:'2026-12-23',u:'aigul',x:'@note_bakyt'}],point:'ala1'},
  {id:'pbpak',company:'ala',ref:'bpak',kind:'llc',name:'~Бишкек Пак',cli:false,sup:true,seg:'@seg_sup',owner:'aibek',src:'market',stage:'order',first:null,phone:'+996 555 00 00 42',req:'',notes:[{d:'2026-12-22',u:'aibek',x:'@note_bpak'}],point:'ala1'},
  {id:'plead1',company:'ala',ref:null,kind:'cafe',name:'~Аянт',cli:true,sup:false,seg:'@seg_cafe',owner:'aigul',src:'manual',stage:'new',first:null,phone:'+996 700 00 77 01',req:'',notes:[],point:'ala1'},
  {id:'plead2',company:'ala',ref:null,kind:'rest',name:'~Кочкор',cli:true,sup:false,seg:'@seg_rest',owner:'aigul',src:'market',stage:'talk',first:null,phone:'+996 700 00 77 02',req:'',notes:[],point:'ala1'},
  {id:'plead3',company:'ala',ref:null,kind:'shop',name:'~Тумар',cli:true,sup:false,seg:'@seg_shop',owner:'ivan',src:'advice',stage:'offer',first:null,phone:'+996 700 00 77 03',req:'',notes:[],point:'ala1'},
  {id:'xala1',company:'bpak',ref:'ala',kind:'llc',name:'~Ала-Тоо Трейд',cli:true,sup:false,seg:'@seg_shop',owner:'u_bpak',src:'market',stage:'order',first:null,phone:'',req:'',notes:[{d:'2026-12-22',u:'u_bpak',x:'@note_priv'}],point:'bpak1'},
  {id:'xala2',company:'bakyt',ref:'ala',kind:'llc',name:'~Ала-Тоо Трейд',cli:false,sup:true,seg:'@seg_sup',owner:'u_bakyt',src:'market',stage:'order',first:null,phone:'',req:'',notes:[],point:'bakyt1'});
 orders.push(
  {id:'o204',no:'З-204',buyer:'ala',seller:'bpak',partner:'pbpak',sPartner:'xala1',bp:'ala1',sp:'bpak1',kind:'good',src:'market',offer:'of1',lines:[line('@cups250','pcs',6000,5.4)],del:{k:'incl',cost:0},date:'2026-12-23',due:'2026-12-25',buyerOk:null,sellerOk:'2026-12-23',internal:'wait',ev:[],done:null,ver:[{v:1,date:'2026-12-23',by:'bpak',qty:6000,price:5.4,del:{k:'incl',cost:0},due:'2026-12-25',okB:null,okS:'2026-12-23'}],log:[{d:'2026-12-23',u:'u_bpak',k:'lg_sellerOk'},{d:'2026-12-23',u:'aibek',k:'lg_toApprove'}]},
  {id:'o1048',no:'№\u00a01048',buyer:'bakyt',seller:'ala',partner:'pbakyt',bPartner:'xala2',bp:'bakyt1',sp:'ala1',kind:'good',src:'market',offer:'of8',lines:[line('@beans','kg',50,970)],del:{k:'incl',cost:0},date:'2026-12-24',due:'2026-12-25',buyerOk:'2026-12-24',sellerOk:null,internal:null,ev:[],done:null,ver:[{v:1,date:'2026-12-24',by:'bakyt',qty:50,price:970,del:{k:'incl',cost:0},due:'2026-12-25',okB:'2026-12-24',okS:null}],log:[{d:'2026-12-24',u:'u_bakyt',k:'lg_ordered'}]});

 const requests=[
  {id:'r1',buyer:'ala',point:'ala1',kind:'service',mode:'closed',to:['jol','tez'],title:'@haul',cat:'logi',qty:1,unit:'trip',place:'bishkek',prec:'city',due:'2026-12-27',reply:'2026-12-26',note:'@rq_haul',st:'open',date:'2026-12-24',by:'ivan',replies:[{co:'jol',st:'sent',v:[{price:3500,qty:1,del:{k:'incl',cost:0},due:'2026-12-27',valid:'2026-12-30',x:'@rp_jol',date:'2026-12-24'}]}]},
  {id:'r2',buyer:'bakyt',point:'bakyt1',kind:'good',mode:'open',to:[],title:'@lids',cat:'pack',qty:3000,unit:'pcs',place:'bishkek',prec:'city',due:'2026-12-29',reply:'2026-12-28',note:'@rq_lids',st:'open',date:'2026-12-24',by:'u_bakyt',replies:[]},
  {id:'r3',buyer:'ala',point:'ala1',kind:'good',mode:'open',to:[],title:'@napkins',cat:'pack',qty:400,unit:'pack',place:'bishkek',prec:'city',due:'2026-12-20',reply:'2026-12-18',note:'',st:'open',date:'2026-12-14',by:'aibek',replies:[{co:'chuy',st:'sent',v:[{price:49,qty:400,del:{k:'fixed',cost:500},due:'2026-12-20',valid:'2026-12-19',x:'',date:'2026-12-15'}]}]}];

 const chats=[
  {id:'c1',a:'ala',b:'bpak',obj:['order','o204'],msgs:[{co:'ala',u:'aibek',x:'@ms1',d:'2026-12-22',h:'16:20',st:'ok'},{co:'bpak',u:'u_bpak',x:'@ms2',d:'2026-12-23',h:'09:12',st:'ok'}],read:{ala:1,bpak:2}},
  {id:'c2',a:'bakyt',b:'ala',obj:['order','o1048'],msgs:[{co:'bakyt',u:'u_bakyt',x:'@ms3',d:'2026-12-24',h:'08:40',st:'ok'}],read:{ala:0,bakyt:1}},
  {id:'c3',a:'ala',b:'jol',obj:['request','r1'],msgs:[{co:'jol',u:'u_jol',x:'@ms4',d:'2026-12-24',h:'10:05',st:'ok'}],read:{ala:1,jol:1}}];
 docs.push({id:'d1',company:'ala',type:'offer',no:'КП-31',date:'2026-12-23',partner:'pbpak',order:'o204',st:'ok',v:1,lines:[{title:'@cups250',unit:'pcs',qty:6000,price:5.4}],sum:32400,from:'bpak',sent:['bpak']},
  {id:'d2',company:'ala',type:'contract',no:'Д-12',date:'2026-04-12',partner:'s1',order:null,st:'ok',v:1,lines:[],sum:0,sent:[]});
 const tasks=[{id:'t1',company:'ala',partner:'plead3',x:'@tk1',due:'2026-12-26',rem:'2026-12-25',u:'ivan',done:false},{id:'t2',company:'ala',partner:'plead2',x:'@tk2',due:'2026-12-27',rem:'2026-12-26',u:'aigul',done:false},{id:'t3',company:'ala',partner:'pbakyt',x:'@tk3',due:'2027-01-10',rem:'2027-01-09',u:'aigul',done:false,repeat:true}];
 const stock={ala:{wh:[{id:'w1',point:'ala1',name:'@wh_main'},{id:'w2',point:'ala2',name:'@wh_alamedin'}],
   items:[{id:'k1',title:'@beans',unit:'kg',min:30,cost:640,basis:'@basis_buy'},{id:'k2',title:'@cups250',unit:'pcs',min:2000,cost:null,basis:null},{id:'k3',title:'@lids',unit:'pcs',min:3000,cost:1.9,basis:'@basis_buy'},{id:'k4',title:'@napkins',unit:'pack',min:50,cost:52,basis:'@basis_buy'}],
   moves:[{id:'v1',item:'k1',wh:'w1',q:100,t:'open',d:'2026-12-24',u:'ivan'},{id:'v2',item:'k3',wh:'w1',q:2000,t:'open',d:'2026-12-24',u:'ivan'},{id:'v3',item:'k3',wh:'w2',q:600,t:'open',d:'2026-12-24',u:'ivan'},{id:'v4',item:'k4',wh:'w1',q:140,t:'open',d:'2026-12-24',u:'ivan'}],tpl:[]},
  bpak:{wh:[{id:'bw1',point:'bpak1',name:'@wh_main'}],items:[{id:'bk1',title:'@cups250',unit:'pcs',min:5000,cost:null,basis:null}],moves:[{id:'bv1',item:'bk1',wh:'bw1',q:40000,t:'open',d:'2026-12-20',u:'u_bpak'}],tpl:[]}};
 const tickets=[
  {id:'q1',type:'brand',company:'ala',user:'ivan',x:'@tq_brand',ref:'b2',date:'2026-12-22',st:'new',log:[],who:null,file:'@file_tm'},
  {id:'q2',type:'dup',company:'chuy',user:'u_bpak',x:'@tq_dup',ref:'of2',date:'2026-12-21',st:'new',log:[],who:null},
  {id:'q3',type:'spam',company:'dan',user:'u_nur',x:'@tq_spam',ref:null,date:'2026-12-20',st:'new',log:[],who:null},
  {id:'q4',type:'idea',kind:'idea',company:'ala',user:'aigul',x:'@tq_idea',date:'2026-12-19',st:'study',log:[{d:'2026-12-20',u:'oper',x:'@tq_idea_ans',st:'study'}],who:'oper',mine:true},
  {id:'q5',type:'support',company:'bakyt',user:'u_bakyt',x:'@tq_support',date:'2026-12-23',st:'new',log:[],who:null}];
 const notes=[{id:'n1',company:'ala',perm:'buy.approve',point:'ala1',k:'nt_approve',v:{no:'З-204'},to:['order','o204'],d:'2026-12-23',read:[]},{id:'n2',company:'ala',perm:'sell.view',point:'ala1',k:'nt_newOrder',v:{no:'№\u00a01048'},to:['order','o1048'],d:'2026-12-24',read:[]},{id:'n3',company:'ala',perm:'buy.view',point:'ala1',k:'nt_reply',v:{co:'jol'},to:['request','r1'],d:'2026-12-24',read:[]},{id:'n4',user:'aigul',company:'ala',k:'nt_answer',v:{},to:['ticket','q4'],d:'2026-12-20',read:[]}];
 const reviews=[];const releases=[{id:'v100',v:'1.0',date:'2026-12-24',x:['@rel1','@rel2','@rel3'],st:'out',tickets:[]},{id:'v101',v:'1.1',date:'2027-02-15',x:['@rel4'],st:'plan',tickets:[]}];
 const registry=[{name:'~Тянь-Шань Кофе',type:'llc',inn:'02412202600011',city:'@bishkekCity'},{name:'~Айнура Токтобаева',type:'ie',inn:'12412202600022',city:'@bishkekCity'}];
 return{seq:2000,companies,users,members,invites,offers,orders,pays,partners,docs,requests,chats,tasks,stock,tickets,notes,reviews,releases,registry,keys:{},nextSale:1049,nextBuy:205,nextDoc:40}
}
