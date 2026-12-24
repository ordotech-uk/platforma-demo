/* Настоящие файлы: PDF со встроенным шрифтом и таблица Excel */
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const cat=a=>{const n=a.reduce((s,x)=>s+x.length,0),r=new Uint8Array(n);let p=0;for(const x of a){r.set(x,p);p+=x.length}return r};
const enc=s=>new TextEncoder().encode(s);
function pdf(draw){
 const objs=[],add=x=>objs.push(x)&&objs.length,F=[PDFFONT.r,PDFFONT.b],pages=[];let ops='';
 const hex=(f,s)=>[...s].map(c=>(F[f].g[c.codePointAt(0)]??0).toString(16).padStart(4,'0')).join('');
 const width=(f,s,z)=>[...s].reduce((a,c)=>a+(F[f].w[F[f].g[c.codePointAt(0)]??0]||500),0)*z/1000;
 const api={text(x,y,s,z=10,f=0,al='l'){s=String(s).replace(/<[^>]+>/g,'');if(al==='r')x-=width(f,s,z);ops+=`BT /F${f} ${z} Tf ${x.toFixed(2)} ${(842-y).toFixed(2)} Td <${hex(f,s)}> Tj ET\n`},
  wrap(x,y,s,w,z=10,f=0){let ln='';for(const word of String(s).split(' ')){if(width(f,ln+word,z)>w&&ln){api.text(x,y,ln,z,f);y+=z*1.45;ln=''}ln+=word+' '}api.text(x,y,ln.trim(),z,f);return y+z*1.45},
  line(x1,y1,x2){ops+=`.8 .83 .87 RG .7 w ${x1} ${842-y1} m ${x2} ${842-y1} l S\n`},page(){pages.push(ops);ops=''}};
 draw(api);pages.push(ops);
 const cata=add(''),pgs=add(''),fonts=F.map((f,i)=>{const file=b64(f.d),ff=add({d:`/Length1 ${file.length}`,s:file});
  const fd=add(`<</Type/FontDescriptor/FontName/PLTFRM+NotoSans${i}/Flags 4/FontBBox[-600 -300 1500 1100]/ItalicAngle 0/Ascent 1069/Descent -293/CapHeight 714/StemV 80/FontFile2 ${ff} 0 R>>`);
  const de=add(`<</Type/Font/Subtype/CIDFontType2/BaseFont/PLTFRM+NotoSans${i}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor ${fd} 0 R/CIDToGIDMap/Identity/W[0[${f.w.join(' ')}]]>>`);
  const es=Object.entries(f.g).map(([c,g])=>`<${g.toString(16).padStart(4,'0')}><${(+c).toString(16).padStart(4,'0')}>`);let bf='';for(let k=0;k<es.length;k+=100){const p=es.slice(k,k+100);bf+=`${p.length} beginbfchar\n${p.join('\n')}\nendbfchar\n`}
  const tu=add({d:'',s:enc(`/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /U def /CMapType 2 def 1 begincodespacerange <0000><FFFF> endcodespacerange\n${bf}endcmap end end`)});
  return add(`<</Type/Font/Subtype/Type0/BaseFont/PLTFRM+NotoSans${i}/Encoding/Identity-H/DescendantFonts[${de} 0 R]/ToUnicode ${tu} 0 R>>`)});
 const kids=pages.map(p=>{const c=add({d:'',s:enc(p)});return add(`<</Type/Page/Parent ${pgs} 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F0 ${fonts[0]} 0 R/F1 ${fonts[1]} 0 R>>>>/Contents ${c} 0 R>>`)});
 objs[cata-1]=`<</Type/Catalog/Pages ${pgs} 0 R>>`;objs[pgs-1]=`<</Type/Pages/Count ${kids.length}/Kids[${kids.map(k=>k+' 0 R').join(' ')}]>>`;
 const out=[enc('%PDF-1.5\n%\u00ff\u00ff\n')];let pos=out[0].length;const xr=[];
 objs.forEach((o,i)=>{xr.push(pos);const b=typeof o==='string'?enc(`${i+1} 0 obj\n${o}\nendobj\n`):cat([enc(`${i+1} 0 obj\n<<${o.d}/Length ${o.s.length}>>\nstream\n`),o.s,enc('\nendstream\nendobj\n')]);out.push(b);pos+=b.length});
 out.push(enc(`xref\n0 ${objs.length+1}\n0000000000 65535 f \n${xr.map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${objs.length+1}/Root ${cata} 0 R>>\nstartxref\n${pos}\n%%EOF`));
 return new Blob([cat(out)],{type:'application/pdf'});
}
const CRC=(()=>{const T=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}return b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^(c>>>8);return(~c)>>>0}})();
function zip(files){const out=[],cd=[];let pos=0;const le=(n,b)=>Array.from({length:b},(_,i)=>(n>>>(8*i))&255);
 for(const[n,s]of files){const name=enc(n),d=enc(s),h=[...le(20,2),...le(0x800,2),0,0,0,0,0x21,0x5b,...le(CRC(d),4),...le(d.length,4),...le(d.length,4),...le(name.length,2),0,0];
  out.push(new Uint8Array([0x50,0x4b,3,4,...h]),name,d);cd.push(new Uint8Array([0x50,0x4b,1,2,20,0,...h,0,0,0,0,0,0,0,0,0,0,...le(pos,4)]),name);pos+=30+name.length+d.length}
 const c=cat(cd);return cat([...out,c,new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...le(files.length,2),...le(files.length,2),...le(c.length,4),...le(pos,4),0,0])])}
function xlsx(rows,name='Platforma'){
 const x=v=>esc(String(v).replace(/<[^>]+>/g,'')),col=i=>i>25?'A'+String.fromCharCode(39+i):String.fromCharCode(65+i);
 const sheet=rows.map((r,i)=>`<row r="${i+1}">${r.map((v,j)=>typeof v==='number'?`<c r="${col(j)}${i+1}"><v>${v}</v></c>`:`<c r="${col(j)}${i+1}" t="inlineStr"><is><t xml:space="preserve">${x(v??'')}</t></is></c>`).join('')}</row>`).join('');
 const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',R='http://schemas.openxmlformats.org/officeDocument/2006/relationships',P='http://schemas.openxmlformats.org/package/2006/',N='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
 return new Blob([zip([['[Content_Types].xml',`${H}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`],
  ['_rels/.rels',`${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml',`${H}<workbook xmlns="${N}" xmlns:r="${R}"><sheets><sheet name="${name}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',`${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`],
  ['xl/worksheets/sheet1.xml',`${H}<worksheet xmlns="${N}"><cols><col min="1" max="1" width="34" customWidth="1"/><col min="2" max="12" width="18" customWidth="1"/></cols><sheetData>${sheet}</sheetData></worksheet>`]])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
/* Чтение Excel или CSV: возвращает строки. Ошибка формата отдаётся вызывающему. */
async function readTable(file){
 const u=new Uint8Array(await file.arrayBuffer());
 if(!(u[0]===0x50&&u[1]===0x4b)){const s=new TextDecoder().decode(u).replace(/^\uFEFF/,'');if(/[\u0000-\u0008]/.test(s.slice(0,500)))throw Error('format');const d=s.split('\n')[0].includes(';')?';':',';return s.split(/\r?\n/).filter(x=>x.trim()).map(r=>r.split(d).map(c=>c.trim().replace(/^"|"$/g,'')))}
 const v=new DataView(u.buffer),f={};let e=u.length-22;while(e>0&&v.getUint32(e,true)!==0x06054b50)e--;let p=v.getUint32(e+16,true);
 for(let i=v.getUint16(e+10,true);i>0;i--){const me=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),n=new TextDecoder().decode(u.subarray(p+46,p+46+nl));
  if(/sheet1\.xml$|sharedStrings\.xml$/.test(n)){const s=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=u.slice(s,s+cs);f[n.split('/').pop()]=me?await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(raw)}p+=46+nl+xl+cl}
 if(!f['sheet1.xml'])throw Error('format');const X=s=>new DOMParser().parseFromString(s,'application/xml'),ss=f['sharedStrings.xml']?[...X(f['sharedStrings.xml']).getElementsByTagName('si')].map(x=>x.textContent):[];
 return[...X(f['sheet1.xml']).getElementsByTagName('row')].map(r=>{const o=[];for(const c of r.getElementsByTagName('c')){const k=(c.getAttribute('r')||'A').replace(/\d/g,''),j=[...k].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1,val=c.getElementsByTagName('v')[0]?.textContent;o[j]=c.getAttribute('t')==='s'?ss[+val]:c.getAttribute('t')==='inlineStr'?c.textContent:val??''}return Array.from(o,x=>x??'')});
}
/* Сохранение: возможность Claude, когда она есть, иначе обычная загрузка браузера */
let DL=null;if(window.claude?.use)window.claude.use('downloads').then(d=>DL=d).catch(()=>{});
async function saveFile(blob,filename){
 try{if(DL)await DL.save({filename,data:blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}toast('fileReady',{f:esc(filename)})}
 catch{toast('fileFail',null,{bad:1})}draw();
}
function docPdf(d){const L=48,R=547,o=d.order&&ord(d.order),c=co(d.from||d.company),p=d.from&&d.from!==d.company?{name:co(d.company).name,req:co(d.company).inn}:part(d.partner);return pdf(g=>{
 g.text(L,56,t('sample'),9);g.text(L,92,`${t('dt_'+d.type)} ${d.no}`,20,1);g.text(L,114,dt(d.date,true),11);let y=150;
 const row=(a,b)=>{g.text(L,y,a,9);y=g.wrap(L+130,y,b,R-L-130,10,1)+4};row(t('dFrom'),unesc(nm(c))+', '+t('inn')+' '+c.inn);row(t('dTo'),p?unesc(nm(p)):o&&o.buyer?unesc(cn(o.buyer)):'—');if(o)row(t('order'),raw(o.no));if(d.note)row(t('comment'),raw(d.note));y+=14;
 if(d.lines.length){g.text(L,y,t('position'),9);g.text(330,y,t('qty'),9,0,'r');g.text(430,y,t('price'),9,0,'r');g.text(R,y,t('sum'),9,0,'r');y+=8;g.line(L,y,R);y+=18;for(const l of d.lines){const y0=y;y=g.wrap(L,y,raw(l.title),210);g.text(330,y0,qt(l.qty,l.unit),10,0,'r');g.text(430,y0,mt(l.price),10,0,'r');g.text(R,y0,mt(l.qty/(l.pack||1)*l.price),10,0,'r');y+=6}g.line(L,y-8,R);y+=14}
 if(d.table)for(const r of d.table){r.forEach((v,i)=>g.text(i?L+190+i*103:L,y,v,9,0,i?'r':'l'));y+=17}
 if(d.sum){g.text(L,y,t('total'),12,1);g.text(R,y,mt(d.sum),14,1,'r');y+=30}
 g.wrap(L,Math.max(y+20,720),t('sampleNote'),R-L,9)})}
const unesc=s=>s.replace(/&(amp|lt|gt|quot|#39);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[k]));
