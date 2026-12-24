import {open,ok,done,A} from './lib.mjs';import fs from 'fs';fs.mkdirSync('/tmp/sh',{recursive:true});
const audit=p=>p.evaluate(()=>{const r=[];const W=document.documentElement.clientWidth;
 for(const e of document.querySelectorAll('button,th,td,dt,dd,.row>*'))if(e.scrollWidth>e.clientWidth+1&&e.clientWidth&&!e.querySelector('.sr')&&!e.matches('.door')&&!getComputedStyle(e).overflowX.match(/auto|scroll/)&&getComputedStyle(e).textOverflow!=='ellipsis'&&!e.closest('.ellip')&&!e.matches('.sc-node'))r.push('overflow '+e.textContent.trim().slice(0,20));
 /* У кнопок ноутбука линия выходит наружу, поэтому сверяем саму надпись */
 for(const e of document.querySelectorAll('.sc-node'))if(e.lastElementChild.getBoundingClientRect().right>e.getBoundingClientRect().right-4)r.push('overflow '+e.textContent);
 for(const e of document.querySelectorAll(".card table:not(.wide3),.card dl"))if(e.getBoundingClientRect().right>e.closest('.card').getBoundingClientRect().right-15)r.push('card overflow');
 if(document.documentElement.scrollWidth>W)r.push('hscroll '+document.documentElement.scrollWidth);
 const rootEl=document.querySelector('dialog[open]')||document.querySelector('#app');
 for(const e of rootEl.querySelectorAll('button,summary')){const q=e.getBoundingClientRect();if(q.width&&!e.closest('.toast')&&(q.height<43.9||q.width<43.9))r.push('tap '+e.textContent.trim().slice(0,20)+' '+q.width+'x'+q.height)}
 for(const e of rootEl.querySelectorAll('*')){const q=e.getBoundingClientRect();if(q.width&&!e.closest('svg,.sr,.tabs,.chips,.quick,.scrollx,.qn,.art')&&!e.matches('.sr,.art')&&(q.right>W+1||q.left<-1))r.push('out '+e.className+' '+q.right);if(e.classList?.contains('n')&&e.getClientRects().length>1)r.push('split '+e.textContent)}
 const L=c=>{const v=c.match(/[\d.]+/g).map(Number);if(v[3]===0)return null;return v.slice(0,3)};
 const lum=c=>{const a=c.map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
 if(!document.querySelector('.welcome'))for(const e of rootEl.querySelectorAll('*')){if(![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())||e.closest('.hero,option,select,svg,.sr')||e.matches('.sr')||getComputedStyle(e).fontSize==='0px')continue;let p=e,bg;while(p&&!(bg=L(getComputedStyle(p).backgroundColor)))p=p.parentElement;const x=lum(L(getComputedStyle(e).color)),y=lum(bg||[255,255,255]);const c=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);if(c<4.5)r.push('contrast '+c.toFixed(2)+' '+e.textContent.slice(0,20))}
 return [...new Set(r)]});

/* Обход: из каждого экрана собираем все кнопки, открываем все экраны, вкладки и окна. node crawl.mjs роль ширина язык */
const[,,actor,W,l]=process.argv,H={1440:900,1366:768,390:844,320:640,768:1024}[W];
const p=await open(+W,H,l);if(actor!=='ivan')await A(p,'as',actor);
const seen=new Set(),cnt={},queue=['go:home','go:market','go:compare','go:biz','go:chats','go:notes','go:account','go:customize','sheet:menu','sheet:reset','sheet:langs'];if(actor==='oper')queue.push('go:oper');
if(actor==='ivan')queue.unshift('go:welcome','go:intro','go:auth','go:onb','go:join','go:future','go:about');
const base=await p.evaluate(()=>JSON.stringify({S:__p.S,DB:__p.DB}));
let n=0;const shots=process.env.SHOTS;
for(let i=0;i<queue.length;i++){const step=queue[i],[host,act]=step.includes(' > ')?step.split(' > '):[null,step];
 const r=await p.evaluate(([h,a])=>{const f=s=>{const[k,...r]=s.split(':');if(!__p.A[k])throw Error('нет действия '+k);__p.A[k](...r)};window.__miss=new Set();if(__p.S.sheet)__p.A.close();try{if(h)f(h);f(a)}catch(e){return{e:e.message+' '+(e.stack||'').split('\n')[1]}}
  const root=document.querySelector('dialog[open]')||document.querySelector('#app');
  return{t:root.innerText,v:__p.S.r.n,acts:[...root.querySelectorAll('[data-a]')].map(e=>e.dataset.a),bad:[...document.querySelectorAll('[data-a]')].map(e=>e.dataset.a.split(':')[0]).filter(k=>!__p.A[k]),miss:[...__miss],ids:(x=>x.filter((v,i)=>x.indexOf(v)!==i))([...document.querySelectorAll('#app [id],#dlg [id]')].map(e=>e.id)),unl:[...root.querySelectorAll('button')].filter(e=>!e.textContent.trim()&&!e.getAttribute('aria-label')).map(e=>e.dataset.a)}},[host,act]);
 const nm=`${actor} ${W} ${l} ${step}`;if(r.e){ok(0,nm+' '+r.e);continue}n++;
 ok(!r.bad.length,nm+' мёртвые: '+r.bad);ok(!r.miss.length,nm+' нет перевода: '+r.miss);ok(!r.ids.length,nm+' дубли id: '+r.ids);ok(!r.unl.length,nm+' без имени: '+r.unl);
 const junk=r.t.match(/undefined|NaN|\[object|null|(^|\s)[@~]\w+|\{\w+\}/);ok(!junk,nm+' мусор: '+(junk&&r.t.slice(Math.max(0,junk.index-20),junk.index+30)));
 if(l==='en'&&!step.endsWith('welcome')){const c=r.t.replace(/Кыргызча|Русский|КЫР|РУС|(^|[^а-яё])[А-Я]{1,3}-\d+/g,'').match(/.{0,15}[а-яёөүң]+.{0,15}/i);ok(!c,nm+' кириллица: '+c)}
 const a=await audit(p);ok(!a.length,nm+' | '+a.slice(0,4).join(' | '));
 if(shots)await p.screenshot({path:`/tmp/sh/${actor}-${W}-${l}-${step.replace(/[^\w]+/g,'_')}.png`});
 for(const x of r.acts){const[k,v,id]=x.split(':');let key;if(k==='go'){if(host&&0)continue;key=x}else if(k==='sheet'||k==='tab')key=(act.startsWith('go:')?act:host||act)+' > '+x;else continue;
  const fam=k==='go'?x.split(':').slice(0,2).join(':'):(key.split(' > ')[0].split(':').slice(0,2).join(':')+x.split(':').slice(0,k==='tab'?3:2).join(':'));if(seen.has(key)||(cnt[fam]=(cnt[fam]||0)+1)>(k==='go'?+(process.env.CAP||10):1))continue;seen.add(key);queue.push(key)}
}
console.log(actor,W,l,'экранов и окон',n);await done();
