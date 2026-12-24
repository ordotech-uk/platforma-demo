/* О Platforma: коротко о продукте и ноутбук, который проводит одну сделку через семь разделов.
   Это отдельный пример: выбранный здесь объём не меняет заказ № 1048 в демо компании. */
const SC={at:0,qty:50,timer:null},SCN=7,SC_PRICE=970,SC_SALES=1540000;
Object.assign(P,{
 crm:'<path d="M4 4h16v17H4zM9 2v4m6-4v4M8 10h8M8 14h8M8 18h4"/>',spark:'<path d="M10 4q1 9 9 10-8 1-9 9-1-8-9-9 8-1 9-10zM19 1v7m-3.5-3.5h7"/>',
 play:'<path d="M7 4l12 8L7 20z"/>',pause:'<path d="M8 5v14M16 5v14"/>'});
const SCT=[['shop','#156450'],['team','#735790'],['chat','#3566A4'],['crm','#A85635'],['box','#92541D'],['chart','#286D84'],['spark','#74589A']];
const scName=i=>[t('market'),t('sc_n1'),t('chats'),'CRM','ERP',t('sc_n5'),t('sc_n6')][i];
const scView=()=>{
 const sum=SC.qty*SC_PRICE,s=m(sum),k=q(SC.qty,'kg'),who=cn('bakyt'),after=SC_SALES+sum,
  r=(a,b)=>`<div class="sc-row"><span>${a}</span><b>${b}</b></div>`,h=x=>`<h3>${x}</h3>`,sm=x=>`<small>${x}</small>`,big=x=>`<p class="sc-big">${x}</p>`,
  say=(x,c='')=>`<p class="sc-say ${c}">${x}</p>`,step=(d,l,off)=>`<button data-a="scQty:${d}" aria-label="${t(l)}" ${off?'disabled':''}>${d>0?'+':'−'}</button>`;
 return[
  ()=>`<div class="sc-hero"><div>${sm(`${cn('ala')}, ${t('sc_city')}`)}${h(t('sc_coffee'))}${sm(t('sc_roast',{s:m(SC_PRICE)}))}<div class="sc-qty">${step(-10,'sc_less',SC.qty<=10)}<b>${k}</b>${step(10,'sc_more',SC.qty>=100)}</div>${big(s)}${sm(t('sc_incl'))}</div><div class="sc-img" role="img" aria-label="${t('sc_coffee')}"></div></div>`,
  ()=>sm(`${t('sc_city')}, ${t('sc_newc')}`)+h(who)+sm(t('sc_from'))+r(t('sc_good'),t('sc_coffee'))+r(t('sc_vol'),k)+r(t('sc_sum'),s),
  ()=>h(who)+sm(`${t('sc_coffee')}, ${k}`)+say(t('sc_m1',{q:k}))+say(t('sc_m2',{s}),'me')+say(t('sc_m3')),
  ()=>h(who)+sm(t('sc_sale'))+big(s)+r(t('sc_stg'),t('sc_ok'))+r(t('sc_who'),t('sc_ivan'))+r(t('sc_task'),t('sc_ship',{q:k})),
  ()=>h(t('sc_note'))+sm(who)+r(t('sc_coffee'),k)+r(`${k} × ${m(SC_PRICE)}`,s)+r(t('sc_was'),q(100,'kg'))+r(t('sc_left'),q(100-SC.qty,'kg'))+`<div class="sc-meter"><i style="width:${100-SC.qty}%"></i></div>`+sm(t('sc_done')),
  ()=>sm(t('sc_dec'))+big(m(after))+`<div class="sc-meter"><i style="width:${SC_SALES/after*100}%"></i><i class="x" style="width:${sum/after*100}%"></i></div>`+r(t('sc_bef'),m(SC_SALES))+r(who,`<span class="n">+ ${mt(sum)}</span>`)+r(t('sc_due'),s),
  ()=>sm(t('sc_fut'))+h(t('sc_ask'))+say(t('sc_ans',{c:who,q:k,s}))+sm(t('sc_src'))
 ][SC.at]()};
const scBar=()=>`<b>Platforma</b><span>/ ${SC.at===4?t('stock'):scName(SC.at)}</span><span class="end">${SC.at<3?`${t('sc_demo')}, ${t('sc_city')}`:'№ 1048'}</span>`;
const scCopy=()=>`<strong>${SC.at+1}/${SCN}. ${t('sc_t'+SC.at)}</strong><p class="soft">${t('sc_d'+SC.at,{s:m(SC.qty*SC_PRICE)})}</p>`;
const scPlay=()=>`${I(SC.timer?'pause':SC.at===SCN-1?'again':'play')}<span>${SC.timer?t('sc_pause'):SC.at===SCN-1?t('sc_again'):SC.at?t('sc_go'):t('sc_play')}</span>`;
const scNode=i=>`<button class="sc-node" data-a="sc:${i}" aria-pressed="${i===SC.at}" style="--tone:${SCT[i][1]}">${I(SCT[i][0])}<span>${scName(i)}</span></button>`;
V.about=()=>`${topbar()}<main class="wrap app about">${back()}
 <div class="ab-head"><h1 tabindex="-1">${t('ab_h')}</h1><p>${t('ab_x')}</p></div>
 <section class="sc" aria-label="${t('ab_stage')}"><p class="soft sc-ex">${t('ab_ex')}</p>
  <div class="sc-stage"><div class="sc-top">${[0,1,2,3].map(scNode).join('')}</div><div class="sc-left">${[4,5,6].map(scNode).join('')}</div>
   <div class="sc-mac"><div class="sc-lid"><div class="sc-screen" id="scScreen"><div class="sc-bar" id="scBar">${scBar()}</div><div class="sc-view" id="scView">${scView()}</div></div></div><div class="sc-base"></div></div></div>
  <div class="sc-flow"><div class="sc-copy" id="scCopy">${scCopy()}</div><div class="sc-ctl"><button data-a="scStep:-1" aria-label="${t('sc_prev')}">${I('back')}</button><button class="go" id="scPlay" data-a="scPlay">${scPlay()}</button><button data-a="scStep:1" aria-label="${t('sc_nxt')}">${I('next')}</button></div></div>
  <div class="sc-track"><i id="scBarP" style="width:${(SC.at+1)/SCN*100}%"></i></div></section>
 <section class="how">${[['user',1],['brief',2],['idea',3]].map(([i,n])=>`<div>${I(i)}<h2>${t('ab_'+n+'h')}</h2><p class="soft">${t('ab_'+n)}</p></div>`).join('')}</section>
 <div class="ab-end">${btn('demoStart',t('ab_open'))}</div></main><footer class="wrap foot">${t('foot')}</footer>`;
/* Меняется только содержимое экрана ноутбука, поэтому рамка и кнопки стоят на месте */
const scDraw=anim=>{
 const v=$('#scView');if(!v)return;
 v.innerHTML=scView();$('#scBar').innerHTML=scBar();$('#scCopy').innerHTML=scCopy();$('#scPlay').innerHTML=scPlay();$('#scBarP').style.width=(SC.at+1)/SCN*100+'%';
 $$('.sc-node').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='sc:'+SC.at));
 if(!SC.timer)$('#live').textContent=`${SC.at+1}/${SCN}. ${t('sc_t'+SC.at)}`;
 if(anim){$('#scScreen').scrollTop=0;if(!calm.matches)v.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.22,1,.36,1)'})}
};
const scStop=()=>{clearInterval(SC.timer);SC.timer=null};
const scMove=i=>{SC.at=(i+SCN)%SCN;scDraw(true)};
const scTick=()=>{if(S.r.n!=='about'||document.hidden)return scStop();if(dlg.open)return;const n=SC.at+1;if(n>=SCN-1)scStop();scMove(n)};
Object.assign(A,{
 sc(i){scStop();scMove(+i)},scStep(d){scStop();scMove(SC.at+ +d)},
 scQty(d){scStop();SC.qty=Math.max(10,Math.min(100,SC.qty+ +d));scDraw();const b=$(`[data-a="scQty:${d}"]`);(b.disabled?$(`[data-a="scQty:${-d}"]`):b).focus({preventScroll:true})},
 scPlay(){if(SC.timer){scStop();return scDraw()}if(SC.at===SCN-1)SC.at=0;SC.timer=setInterval(scTick,30000/SCN);scDraw(true)}
});
