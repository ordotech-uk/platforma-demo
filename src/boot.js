/* Отрисовка, переходы и события */
const app=$('#app'),dlg=$('#dlg');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function setup(){S.cmp=['of1','of2'];S.cmpNeed={qty:6000,due:'2026-12-26'}}
const PUB=['welcome','intro','auth','onb','waiting','join','future','about'];
const page=()=>{
 if(!V[S.r.n])S.r={n:'home'};
 if(S.company&&!PUB.includes(S.r.n)&&!me())return plain(`${empty(t('offH'),t('offX'),S.actor==='ivan'?'':b2('as:ivan',t('asBack')))}`);
 if(!S.company&&!isOper()&&!PUB.includes(S.r.n)&&!['account','feedback','support','ticket','news'].includes(S.r.n)){S.r={n:'auth'};S.auth={step:'path'}}
 if(isOper()&&secOf(S.r.n)&&!['oper','case'].includes(S.r.n))S.r={n:'oper'};
 return V[S.r.n]();
};
const toastHtml=()=>{const x=S.toast;return x?`<div class="toast ${x.bad?'bad':''}" role="${x.bad?'alert':'status'}"><p>${t(x.k,x.v)}</p>${x.retry?`<button data-a="retry">${t('retry')}</button>`:''}<button class="x" data-a="untoast" aria-label="${t('close')}">${I('x')}</button></div>`:''};
const mark=()=>{const e=document.activeElement;if(!e||e===document.body)return null;const s=e.id?'#'+CSS.escape(e.id):e.dataset?.a?`[data-a="${CSS.escape(e.dataset.a)}"]`:null;return s&&{s,a:e.selectionStart,b:e.selectionEnd}};
const refocus=k=>{const e=k&&$(k.s,dlg.open?dlg:document);if(!e)return;e.focus({preventScroll:true});if(k.a!=null)try{e.setSelectionRange(k.a,k.b)}catch{}};
let opener=null,toastT,lastToast=0;
function draw(focus){
 document.documentElement.lang=lang();FX.length=0;
 const keep=focus?null:mark(),open=$$('details',app).map(d=>d.open),x=$('.scrollx,.tabs',app)?.scrollLeft;
 app.innerHTML=page();
 $$('details',app).forEach((d,i)=>{if(open.length&&open[i]&&draw.r===S.r.n)d.open=true});if(x)$('.scrollx,.tabs',app)?.scrollTo(x,0);draw.r=S.r.n;
 sheetDraw();
 const box=$('#toast'),th=toastHtml();(dlg.open?box.innerHTML='':0);const host=dlg.open?$('.toasts',dlg):box;if(host&&host.innerHTML!==th)host.innerHTML=th;
 if(S.toast&&S.toast.n!==lastToast){lastToast=S.toast.n;$('#live').textContent=$('.toast p')?.textContent||'';clearTimeout(toastT);if(!S.toast.retry)toastT=setTimeout(()=>{S.toast=null;$$('.toast').forEach(e=>e.remove())},5200)}
 const e=focus&&($(focus,dlg.open?dlg:document)||(focus!=='h1'&&$('h1',app)));if(e){e.focus({preventScroll:focus==='h1'});if(focus!=='h1')e.scrollIntoView({block:'nearest'})}else refocus(keep);
 $('.compose textarea')&&grow($('.compose textarea'));
}
const grow=e=>{e.style.height='auto';e.style.height=Math.min(160,e.scrollHeight)+'px'};
function sheetDraw(){
 if(!S.sheet){if(dlg.open){const back_=opener;opener=null;if(calm.matches||!dlg.animate)dlg.close();else{dlg.classList.add('out');const n=dlg;setTimeout(()=>{if(!S.sheet){n.close();n.classList.remove('out')}},170)}if(back_)setTimeout(()=>{if(!dlg.open)refocus(back_)},190)}return}
 const[h,b,c='']=SH[S.sheet.n](S.sheet.a),y=$('.dlg',dlg)?.scrollTop||0;
 dlg.innerHTML=`<div class="dlg"><header><h2 id="dlgH" tabindex="-1">${h}</h2><button class="x" data-a="close" aria-label="${t('close')}">${I('x')}</button></header>${b}<div class="toasts"></div></div>`;
 dlg.classList.remove('out');if(!dlg.open||dlg.dataset.n!==S.sheet.n){dlg.className=c;dlg.dataset.n=S.sheet.n;if(!dlg.open)dlg.showModal();$('#dlgH').focus({preventScroll:true})}else $('.dlg',dlg).scrollTop=y;
}
/* Переход между экранами. Старый и новый экран сдвигаются вместе, шапка стоит на месте. */
let shown='welcome',vt=null;
function show(focus='h1',o={}){
 const pair=[shown,S.r.n].sort().join(),dawn=pair==='intro,welcome',H=document.documentElement;shown=S.r.n;
 const old=$('main')?.getBoundingClientRect().top??0;
 const run=()=>{draw(focus);scrollTo({top:o.y||0,behavior:'instant'});H.style.setProperty('--dy',old-($('main')?.getBoundingClientRect().top??0)+'px')};
 if(calm.matches){run();return count()}
 H.classList.toggle('dawn',dawn);H.dataset.dir=o.dir||'in';
 if(document.startViewTransition){vt?.skipTransition?.();const v=vt=document.startViewTransition(run);v.ready.catch(()=>{});v.updateCallbackDone.then(count);v.finished.catch(()=>{}).finally(()=>{if(vt===v){vt=null;H.classList.remove('dawn');delete H.dataset.dir}});return}
 const box=()=>['.mark','.word'].map(k=>$(k)?.getBoundingClientRect()),was=dawn?box():[];run();count();
 if(dawn)box().forEach((n,i)=>{const w=was[i];if(w&&n)$(['.mark','.word'][i]).animate([{transformOrigin:'0 0',transform:`translate(${w.x-n.x}px,${w.y-n.y}px) scale(${w.width/n.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:1150,easing:'cubic-bezier(.5,0,.1,1)'})});
 $('main')?.animate([{opacity:0,transform:dawn?'none':'translateY(14px)'},{opacity:1,transform:'none'}],{duration:dawn?700:420,easing:'cubic-bezier(.22,1,.36,1)'});
}
/* Сумма продаж один раз набегает при первом входе */
function count(){const el=$('#salesB .n');if(!el||S.counted||calm.matches)return;S.counted=true;const end=metric('sales').v,t0=performance.now();
 const f=n=>{if(!el.isConnected)return;const p=Math.min(1,Math.max(0,(n-t0)/950)),k=1-(1-p)**4;el.textContent=mt(p<1?Math.round(end*(.55+.45*k)/1000)*1000:end);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

const HK={order0:'buy',manual:'man',reqEdit:'req',offerEdit:'off',docEdit:'de',import:'imp',role:'rl',onb:'onb',join:'join',stockOp:'op'};
/* Свой след на случай, если страница встроена и история браузера недоступна */
const trail=[];let hi=0;let histOk=true;const hist_=(f,r)=>{try{history[f]({r,i:hi},'')}catch{histOk=false}};
function go(n,i,o={}){
 const f=HK[S.r.n],gone=f&&!S.f[f==='op'?f+S.r.id:f];
 try{history.replaceState({...history.state,r:S.r,i:hi,y:scrollY},'')}catch{}
 if(S.toast&&Date.now()-S.toast.n>400)S.toast=null;
 if(!(gone||o.same))trail.push({r:S.r,y:scrollY});
 S.r={n,id:i};S.sheet=null;S.show.more=0;save();
 if(gone||o.same)hist_('replaceState',S.r);else{hi++;hist_('pushState',S.r)}
 show('h1',o);
}
addEventListener('popstate',e=>{const s=e.state;if(!s?.r)return;const b=(s.i||0)<hi;if(b)trail.length=Math.max(0,trail.length-(hi-(s.i||0)));hi=s.i||0;S.sheet=null;S.toast=null;S.r=S.lang?s.r:{n:'welcome'};save();show('h1',{y:s.y,dir:b?'out':'in'})});
Object.assign(A,{
 go,back(){if(['auth','onb'].includes(S.r.n)){if(S.r.n==='auth'&&S.auth.step==='code'){S.auth.step=null;return show()}if(S.r.n==='onb'&&S.f.onb?.step>1&&!S.f.onb.made){S.f.onb.step--;return show()}}if(!trail.length&&!hi)return go('home');const n=hi,k=trail.length;if(histOk)history.back();setTimeout(()=>{if(hi===n&&trail.length===k&&k){const s=trail.pop();hi=Math.max(0,hi-1);S.sheet=null;S.r=s.r;save();show('h1',{y:s.y,dir:'out'})}},histOk?250:0)},
 sheet(n,...a){if(!S.sheet)opener=mark();S.sheet={n,a:a.join(':')};draw();if(dlg.open)$('#dlgH')?.focus({preventScroll:true})},close(){S.sheet=null;draw()},
 menu(){A.sheet('menu')},langs(){A.sheet('langs')},
 lang(l){S.lang=l;S.sheet=null;save();draw()},hint(k){S.hints[k]=1;save();draw('h1')},untoast(){S.toast=null;draw()},retry(){const f=retryFn;retryFn=null;if(S.net==='off')S.net='ok';S.toast=null;f?f():draw()},
 tab(n,k){if(S.tab[n]===k)return;S.tab[n]=k;S.show.more=0;save();const f=()=>draw(`#tb-${n}-${k}`);if(calm.matches||!document.startViewTransition||!$(`#tb-${n}-${k}`))return f();document.documentElement.dataset.dir='tab';vt?.skipTransition?.();const v=vt=document.startViewTransition(f);v.ready.catch(()=>{});v.finished.catch(()=>{}).finally(()=>{if(vt===v){vt=null;delete document.documentElement.dataset.dir}})}
});
const fire=s=>{const[k,...a]=s.split(':');A[k](...a)};
document.addEventListener('click',e=>{
 if(e.target===dlg)return A.close();
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;
 const f=b.closest('form'),act_=document.activeElement;e.preventDefault();
 if(f?.dataset.submit&&act_!==b&&f.contains(act_)&&/INPUT|SELECT/.test(act_.tagName)&&e.detail===0)return fire(f.dataset.submit);
 fire(b.dataset.a);
});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.submit)fire(e.target.dataset.submit)});
dlg.addEventListener('cancel',e=>{e.preventDefault();A.close()});
const setP=(o,p,v)=>{const k=p.split('.');for(const x of k.slice(0,-1))o=o[x]??={};o[k.at(-1)]=v};
/* Живые области обновляются без перерисовки поля, в котором пишет человек */
const liveRefresh=()=>{const d=document.createElement('template');FX.length=0;d.innerHTML=page();for(const x of $$('[id^="live-"]',app)){const n=d.content.getElementById(x.id);if(n&&n.innerHTML!==x.innerHTML)x.innerHTML=n.innerHTML}};
const onField=(e,done)=>{const el=e.target;
 if(el.dataset.f){const[f,k]=el.dataset.f.split(/:(.*)/),v=el.type==='checkbox'?el.checked:el.value;setP(S.f[f]??={},k,v);if(S.err[f]?.[k]){delete S.err[f][k];el.removeAttribute('aria-invalid');$('#'+CSS.escape(el.id+'-e'))?.remove()}save();if(done?/SELECT/.test(el.tagName)||['checkbox','radio','date'].includes(el.type):0)draw();else if(!done){if(!dlg.open)liveRefresh();if(el.closest('.compose'))grow(el)}}
 else if(el.dataset.s&&!done){S.search[el.dataset.s]=el.value;save();$('#live-market').innerHTML=marketList()}
 else if(done&&el.dataset.place!==undefined){S.place=el.value;save();draw()}
 else if(done&&el.dataset.start!==undefined){S.start=el.value;save();toast('saved');draw()}
 else if(done&&el.dataset.cmp){A.cmpAdd(el.dataset.cmp)}
 else if(done&&el.dataset.g){(S.show.guide??={})[el.dataset.g]=el.checked;save()}
 else if(done&&el.dataset.file&&el.files[0])takeFile(el)};
document.addEventListener('input',e=>onField(e,false));document.addEventListener('change',e=>onField(e,true));
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches?.('.compose textarea')){e.preventDefault();return fire(e.target.form.dataset.submit)}
 if(S.r.n==='about'&&!dlg.open&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();return A.sc(SC.at+(e.key==='ArrowRight'?1:-1))}
 const x=e.target.closest?.('[role=tab]');if(!x)return;const all=$$('[role=tab]',x.parentElement),i=all.indexOf(x),n=all.length,j={ArrowRight:(i+1)%n,ArrowDown:(i+1)%n,ArrowLeft:(i+n-1)%n,ArrowUp:(i+n-1)%n,Home:0,End:n-1}[e.key];if(j!==undefined){e.preventDefault();all[j].click()}});
async function takeFile(el){
 const[f,k]=el.dataset.file.split(':'),x=el.files[0],o={name:x.name,size:x.size,key:'f'+Date.now()};if(x.size>20e6){toast('fileBig',null,{bad:1});return draw()}MEM.set(o.key,x);
 try{if(/^image\//.test(x.type)){const u=URL.createObjectURL(x),im=new Image();im.src=u;await im.decode();const z=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*z;c.height=im.height*z;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);o.url=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(u)}
  else if(x.size<4e5)o.url=await new Promise((r,j)=>{const q_=new FileReader();q_.onload=()=>r(q_.result);q_.onerror=j;q_.readAsDataURL(x)})}catch{}
 S.err[f]=S.err[f]||{};delete S.err[f][k];
 if(f==='imp'){try{const r=await readTable(x);S.f.imp.file=o;S.f.imp.rows=impRows(r,S.f.imp.k);if(!S.f.imp.rows.length)S.err.imp={file:'e_impEmpty'}}catch{S.f.imp.rows=null;S.err.imp={file:'e_impFile'}}}else(S.f[f]??={})[k]=o;save();draw()}
/* Запуск: сохранённое место или выбор языка */
{const x=load();if(x){S={...freshState(),...x.S,net:'ok'};DB=x.DB}else{S=freshState();DB=seed();setup()}
shown=S.r.n;hist_('replaceState',S.r);draw()}
