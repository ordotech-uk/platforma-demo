/* Рисованные предметы: один источник света слева сверху, мягкая тень на поверхности. */
const cup=(x,y,R,r,h,band)=>{const e=R*.2,f=r*.2;
 const side=(a,b)=>{const w=t=>R+(r-R)*t;return`M${x-w(a)} ${y+h*a}A${w(a)} ${w(a)*.2} 0 0 0 ${x+w(a)} ${y+h*a}L${x+w(b)} ${y+h*b}A${w(b)} ${w(b)*.2} 0 0 1 ${x-w(b)} ${y+h*b}z`};
 return`<path d="M${x-R} ${y}L${x-r} ${y+h}A${r} ${f} 0 0 0 ${x+r} ${y+h}L${x+R} ${y}A${R} ${e} 0 0 1 ${x-R} ${y}z" fill="url(#cupBody)"/>${band?`<path d="${side(.34,.8)}" fill="url(#cupBand)"/>`:''}`};
const rim=(x,y,R)=>`<path d="M${x-R} ${y+3.500}A${R} ${R*.2} 0 0 0 ${x+R} ${y+3.500}" fill="none" stroke="#5B4A38" stroke-opacity=".22" stroke-width="4"/><path d="M${x-R} ${y}A${R} ${R*.2} 0 0 0 ${x+R} ${y}" fill="none" stroke="url(#cupRim)" stroke-width="5" stroke-linecap="round"/>`;
const mouth=(x,y,R)=>`<ellipse cx="${x}" cy="${y}" rx="${R}" ry="${R*.2}" fill="url(#cupIn)"/><ellipse cx="${x}" cy="${y}" rx="${R}" ry="${R*.2}" fill="none" stroke="url(#cupRim)" stroke-width="4.500"/>`;
const stack=(x,y,R,r,h,n,step)=>{let s='';for(let i=0;i<n;i++){const t=y+i*step;s+=cup(x,t,R,r,h,i===n-1)+(i?rim(x,t,R):mouth(x,t,R))}return s};
const shade=(x,y,w,h)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#ground)"/>`;
const CUPS=`<svg class="art cups" viewBox="0 0 220 200" aria-hidden="true">${shade(118,183,104,14)}${stack(78,22,40,27,96,6,12)}${stack(154,70,38,26,92,2,12)}</svg>`;
const lines=(x,y,ws)=>ws.map((w,i)=>`<path d="M${x} ${y+i*11}h${w}" stroke="#B9C3D0" stroke-width="3.500" stroke-linecap="round"/>`).join('');
const FOLDER=`<svg class="art folder" viewBox="0 0 220 200" aria-hidden="true">${shade(114,183,108,13)}
<path d="M30 56c0-5 3-8 8-8h44c3 0 5 1 7 3l9 10h86c5 0 8 3 8 8v104H30z" fill="url(#foldBack)"/>
<g transform="rotate(4 140 90)"><path d="M72 30h104v130H72z" fill="#E9EDF3"/></g>
<g transform="rotate(-3 110 90)"><path d="M54 18h112v144H54z" fill="url(#paper)"/><path d="M66 34h38" stroke="#192C42" stroke-width="6" stroke-linecap="round"/><path d="M134 34h20" stroke="#C76A35" stroke-width="6" stroke-linecap="round"/>${lines(66,54,[62,48,56])}<path d="M136 54h18M136 65h18M136 76h18" stroke="#7F8FA3" stroke-width="3.500" stroke-linecap="round"/></g>
<path d="M14 98c-1-5 2-8 7-8h176c5 0 8 3 7 8l-11 77c-1 5-4 8-9 8H34c-5 0-8-3-9-8z" fill="url(#foldFront)"/><path d="M21 90.700h176" stroke="#fff" stroke-opacity=".5" stroke-width="1.500" stroke-linecap="round"/>
<path d="M74 121h72c2 0 3 1 3 3l-2 20c0 2-1 3-3 3H76c-2 0-3-1-3-3l-2-20c0-2 1-3 3-3z" fill="#FFFDF9"/><path d="M84 130h34M84 139h50" stroke="#A99679" stroke-width="3" stroke-linecap="round"/></svg>`;
