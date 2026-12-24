import {chromium} from 'playwright-core';
export const b=await chromium.launch({executablePath:process.env.CHROME||'/opt/pw-browsers/chromium'});
export const url=new URL('../index.html',import.meta.url).href;
let bad=0,good=0;export const ok=(c,m)=>{if(c)good++;else{bad++;console.log('FAIL',m)}};
export const done=async()=>{await b.close();console.log(bad?`${bad} ошибок, ${good} пройдено`:`пройдено ${good}`);process.exit(bad?1:0)};
export async function open(w,h,lang='ru',o={}){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:o.motion?'no-preference':'reduce',acceptDownloads:true});const p=await c.newPage();p.on('pageerror',e=>ok(0,`JS ${e.message} ${(e.stack||'').split('\n')[1]||''}`));p.on('request',r=>{if(/^https?:/.test(r.url()))ok(0,'внешний запрос '+r.url())});await p.goto(url);if(lang){await p.click(`[data-a="start:${lang}"]`);if(o.home!==false)await p.click('[data-a="demoStart"]')}return p}
export const A=(p,...a)=>p.evaluate(a=>{const[k,...r]=a;return __p.A[k](...r)},a);
export const T=p=>p.locator('#app').innerText();
