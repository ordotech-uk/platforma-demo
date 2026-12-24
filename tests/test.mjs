import {chromium} from 'playwright-core';
const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'});
const url=new URL('../index.html',import.meta.url).href;let bad=0;
const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else if(!process.env.Q)console.log('ok  ',m)};
const audit=p=>p.evaluate(()=>{const r=[];const W=document.documentElement.clientWidth;
 for(const e of document.querySelectorAll('button,th,td,dt,dd,.row>*'))if(e.scrollWidth>e.clientWidth+1&&e.clientWidth&&!e.querySelector('.sr')&&!e.matches('.door'))r.push('overflow '+e.textContent.trim().slice(0,20));
 for(const e of document.querySelectorAll('.card table,.card dl'))if(e.getBoundingClientRect().right>e.closest('.card').getBoundingClientRect().right-17)r.push('card overflow');
 if(document.documentElement.scrollWidth>W)r.push('hscroll '+document.documentElement.scrollWidth);
 const rootEl=document.querySelector('dialog[open]')||document.querySelector('#app');
 for(const e of rootEl.querySelectorAll('button,summary')){const q=e.getBoundingClientRect();if(q.width&&(q.height<43.9||q.width<43.9))r.push('tap '+e.textContent.trim().slice(0,20)+' '+q.width+'x'+q.height)}
 for(const e of rootEl.querySelectorAll('*')){const q=e.getBoundingClientRect();if(q.width&&!e.closest('svg')&&!e.closest('.sr')&&(q.right>W+1||q.left<-1))r.push('out '+e.className+' '+q.right);if(e.classList?.contains('n')&&e.getClientRects().length>1)r.push('split '+e.textContent)}
 const L=c=>{const v=c.match(/[\d.]+/g).map(Number);if(v[3]===0)return null;return v.slice(0,3)};
 const lum=c=>{const a=c.map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
 if(!document.querySelector('.welcome'))for(const e of rootEl.querySelectorAll('*')){if(![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())||e.closest('.hero'))continue;let p=e,bg;while(p&&!(bg=L(getComputedStyle(p).backgroundColor)))p=p.parentElement;const x=lum(L(getComputedStyle(e).color)),y=lum(bg||[255,255,255]);const c=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);if(c<4.5)r.push('contrast '+c.toFixed(2)+' '+e.textContent.slice(0,20))}
 return [...new Set(r)]});
const M=process.argv[2];
const sizes=[[1440,900],[1366,768],[390,844],[320,640],[768,1024]];
for(const[w,h]of sizes)if(M==w)for(const l of['ru','ky','en']){
 const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const p=await c.newPage();p.on('pageerror',e=>ok(0,'JS '+e));
 await p.goto(url);const t=w+l;const sh=async n=>{const a=await audit(p);if(a.length)ok(0,t+' '+n+' '+a.join(' | '));if(l==='ru'||w<=390||w===1440)await p.screenshot({path:`tests/shots/${n}-${w}-${l}.png`})};
 await sh('welcome');await p.click(`[data-a="start:${l}"]`);await sh('intro');
 await p.click('[data-a=login]');await sh('login');await p.keyboard.press('Escape');
 await p.click('[data-a=demo]');await sh('home');await p.click('[data-a=cmp]');await sh('homecmp');
 await p.click('[data-a="go:order"]');await sh('order');await p.click('[data-a=back]');
 await p.click('[data-a="go:market"]');await sh('market');await p.click('[data-a="sort:tot"]');await p.click('[data-a=terms]');await sh('terms');await p.keyboard.press('Escape');
 await p.click('[data-a="go:deal"]');await sh('deal');await p.click('[data-a=approve]');await sh('ok');
 await p.click('.act [data-a=home]');await sh('home2');await p.click('[data-a="go:biz"]');await sh('biz');for(const k of['orders','stock','team']){await p.click('#t-'+k);await sh(k)}
 await p.click('[data-a=menu]');await sh('menu');await c.close()}
// главный путь, с анимацией
for(const[w,h]of[[1440,900],[390,844]])if(M=='path'+w){const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>ok(0,'JS '+e));let ext=0;p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))ext++});
 await p.goto(url);await p.waitForTimeout(300);await p.screenshot({path:`tests/shots/live-${w}.png`});const tx=()=>p.locator('#app').innerText();const w8=()=>p.waitForTimeout(1350);
 ok(await p.locator('.k').first().evaluate(e=>getComputedStyle(e).opacity)==='1','первый кадр кыргызский');
 const hh=await p.locator('.hello').boundingBox();
 await p.waitForTimeout(4200);ok(await p.locator('.r').first().evaluate(e=>+getComputedStyle(e).opacity)>.9,'русский в середине цикла');await p.waitForTimeout(3000);ok(await p.locator('.e').first().evaluate(e=>+getComputedStyle(e).opacity)>.9,'английский в цикле');await p.waitForTimeout(2300);ok(await p.locator('.k').first().evaluate(e=>+getComputedStyle(e).opacity)>.9,'возврат к кыргызскому');
 ok((await p.locator('.hello').boundingBox()).height===hh.height,'высота приветствия не меняется');
 await p.click('[data-a=replay]');await p.waitForTimeout(4200);ok(await p.locator('.r').first().evaluate(e=>+getComputedStyle(e).opacity)>.9,'повтор работает');
 await p.click('[data-a="start:ky"]');await w8();ok((await tx()).includes('Катталбастан'),'кыргызский');
 await p.click('#langBtn');await p.click('dialog [data-a="lang:ru"]');ok((await tx()).includes('Попробовать без регистрации'),'смена на русский');ok(await p.evaluate(()=>document.activeElement.id)==='langBtn','фокус вернулся');
 await p.click('[data-a=demo]');await w8();ok(/Требуют внимания\s*2/.test(await tx()),'два дела');const before=await p.locator('.figs').innerText();
 await p.click('[data-a=nohint]');ok(await p.locator('.hint').count()===0,'подсказка закрыта');
 await p.click('[data-a="go:market"]');await w8();await p.click('[data-a=terms]');ok((await p.locator('dialog').innerText()).includes('33\u00a0000'),'условия 33 000');await p.keyboard.press('Escape');
 await p.click('[data-a="go:deal"]');await w8();await p.click('#menuBtn');await p.click('dialog [data-a="lang:en"]');ok((await tx()).includes('32,400'),'англ. на экране закупки');await p.click('#menuBtn');await p.click('dialog [data-a="lang:ru"]');
 await p.evaluate(()=>{const x=document.querySelector('[data-a=approve]');x.click();x.click()});ok((await tx()).includes('Согласовано. Ожидает поставки'),'статус');ok(await p.locator('[data-a=approve]').count()===0,'повтор невозможен');
 ok(await p.evaluate(()=>document.activeElement.id)==='okH','фокус на статусе');
 await p.click('.act [data-a=home]');await w8();ok(/Требуют внимания\s*1/.test(await tx()),'одно дело');ok(await p.locator('.figs').innerText()===before,'суммы прежние');ok(await p.locator('.hint').count()===0,'подсказка не вернулась');
 await p.click('[data-a="go:biz"]');await w8();ok((await tx()).includes('Согласовано'),'статус в закупках');await p.click('#t-stock');ok((await tx()).includes('1\u00a0400'),'остаток прежний');
 await p.click('#menuBtn');await p.click('dialog [data-a="go:market"]');await w8();ok((await tx()).includes('Согласовано'),'статус на рынке');
 await p.goBack();await w8();ok((await tx()).includes('Склад'),'кнопка назад');
 await p.click('#menuBtn');await p.click('dialog [data-a=reset]');await w8();ok(await p.locator('.welcome').count()===1,'сброс к языку');
 await p.click('[data-a="start:en"]');await w8();await p.click('[data-a=demo]');await w8();ok(/Needs attention\s*2/.test(await tx())&&await p.locator('.hint').count()===1,'после сброса снова два дела, английский');
 ok(!/[а-яё]/i.test(await tx()),'нет кириллицы в английской версии');ok(ext===0,'нет внешних запросов');
 await c.close()}
// полёт знака и надписи: с переходами браузера и без них
if(M=='fly')for(const[w,h]of[[1440,900],[390,844]])for(const vt of[1,0]){const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>ok(0,'JS '+e));
 if(!vt)await p.addInitScript(()=>{Document.prototype.startViewTransition=undefined});
 await p.goto(url);await p.waitForTimeout(200);
 const res=await p.evaluate(async()=>{const r=k=>{const x=document.querySelector(k).getBoundingClientRect();return[x.x,x.y,x.width,x.height]};const from=[r('.mark'),r('.word')];
  document.querySelector('[data-a="start:ru"]').click();await new Promise(r=>setTimeout(r,120));document.getAnimations().forEach(a=>a.pause());return{from,to:[r('.mark'),r('.word')],n:document.getAnimations().length}});
 if(vt)for(const i of[0,1])ok(Math.abs(res.from[i][2]/res.from[i][3]-res.to[i][2]/res.to[i][3])<.06,'пропорции не искажаются '+i+' '+w+' '+JSON.stringify([res.from[i],res.to[i]]));
 ok(res.n>(vt?6:1),'анимация идёт '+res.n);
 for(const t of[0,250,450,600,800,1200]){await p.evaluate(t=>document.getAnimations().forEach(a=>a.currentTime=Math.min(t,a.effect.getComputedTiming().endTime-.01)),t);await p.screenshot({path:`tests/shots/fly${vt}-${w}-${t}.png`})}
 await p.evaluate(()=>document.getAnimations().forEach(a=>a.finish()));await p.waitForTimeout(200);ok(await p.locator('.hero').isVisible(),'экран открыт');
 await p.goBack();await p.waitForTimeout(1500);ok(await p.locator('.welcome').count()===1,'обратный полёт');await c.close()}
// клавиатура
if(M=='keys'){const c=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});const p=await c.newPage();await p.goto(url);const k=x=>p.keyboard.press(x);
 await k('Tab');await k('Tab');ok(await p.evaluate(()=>document.activeElement.dataset.a)==='start:ru','Tab до русского');ok(await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle)==='solid','фокус виден');ok(await p.locator('.replay').isHidden(),'спокойный режим: повтор скрыт');
 ok(await p.locator('.k').first().evaluate(e=>getComputedStyle(e).animationName)==='none','спокойный режим: статично');
 const until=async a=>{for(let i=0;i<30;i++){if(await p.evaluate(()=>document.activeElement.dataset.a)===a)return true;await k('Tab')}return false};
 await k('Enter');ok(await until('login'),'до Войти');await k('Enter');await k('Escape');ok(await p.evaluate(()=>document.activeElement.id)==='loginBtn','Esc возвращает фокус');
 await k('Enter');await until('role:employee');await k('Enter');await k('Tab');await until('tab:buys');await k('ArrowRight');ok(await p.evaluate(()=>document.activeElement.id)==='t-orders','стрелки в разделах');await k('ArrowLeft');await until('go:deal');await k('Enter');ok(await p.locator('[data-a=approve]').count()===0,'сотрудник не согласует');await until('owner');await k('Enter');ok(await until('approve'),'владелец может');await k('Enter');ok((await p.locator('#okH').count())===1,'согласовано с клавиатуры');await c.close()}
await b.close();console.log(M,'ошибок:',bad);process.exit(bad?1:0);
