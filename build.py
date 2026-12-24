"""Собирает index.html: один переносимый файл без внешних запросов."""
import base64,re,json,subprocess,sys
from fontTools.ttLib import TTFont
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
r=lambda p:open(p,encoding='utf8').read()
ORDER=['core','data','rules','moves','files','art','ui','v-start','v-about','v-home','v-market','v-deal','v-biz','v-ops','boot']
# Словари: в исходнике строка на ключ, в сборке три отдельных словаря
D={'ru':{},'ky':{},'en':{}}
import glob
for f in sorted(glob.glob('dict/*.txt')):
    for n,l in enumerate(r(f).splitlines(),1):
        if not l.strip():continue
        p=l.split('|')
        if len(p)!=4 or not all(x.strip() for x in p):sys.exit(f'{f}:{n} нет перевода: {l}')
        if p[0] in D['ru']:sys.exit(f'{f}:{n} повтор ключа {p[0]}')
        v=[sorted(re.findall(r'\{\w+\}',x)) for x in p[1:]]
        if not v[0]==v[1]==v[2]:sys.exit(f'{f}:{n} разные подстановки: {l}')
        for k,x in zip(('ru','ky','en'),p[1:]):D[k][p[0]]=x
keys=subprocess.run([sys.executable,'tests/keys.py'],capture_output=True,text=True).stdout.split()
fam=[k[:-1] for k in keys if k.endswith('*')]
miss=[k for k in keys if not k.endswith('*') and k not in D['ru'] and not any(x.startswith(k) for x in D['ru'])]
if miss:print('нет ключей:',' '.join(miss))
def face(p):
    f=TTFont(p);cm=f.getBestCmap();o=f.getGlyphOrder();ix={g:i for i,g in enumerate(o)}
    return {'d':b(p),'g':{str(c):ix[g] for c,g in cm.items()},'w':[f['hmtx'][g][0]*1000//f['head'].unitsPerEm for g in o]}
FONT={'r':face('assets/pdf400.ttf'),'b':face('assets/pdf600.ttf')}
old=r('assets/scene.txt')
grad,hills=old.split('\n')[:2]
def lg(i,x2,y2,st):return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</linearGradient>'
grad+=lg('sackG',1,.25,[(0,'#E6DAC6'),(.3,'#F7F0E4'),(1,'#C9B898')])+lg('sackT',1,.3,[(0,'#EFE5D4'),(1,'#CDBC9D')])+lg('boxL',1,1,[(0,'#E6C495'),(1,'#CFA56D')])+lg('boxR',1,1,[(0,'#C99E68'),(1,'#A87C49')])+lg('boxT',1,1,[(0,'#F1D9B6'),(1,'#DDB681')])+lg('cofG',1,.2,[(0,'#2C435C'),(.25,'#3C5672'),(1,'#1B2C40')])+lg('vanB',.4,1,[(0,'#FFFFFF'),(1,'#D5DDE7')])+lg('toolG',.6,1,[(0,'#3F5F80'),(1,'#22384F')])
ff=lambda f,u:f'@font-face{{font-family:"Noto Sans P";font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,{b(f)}) format("woff2");unicode-range:{u}}}'
fonts='\n'.join([ff('assets/cyr.woff2','U+0401,U+0410-0451,U+2116'),ff('assets/kg.woff2','U+04A2-04A3,U+04AE-04AF,U+04E8-04E9'),ff('assets/lat.woff2','U+0020-00FF,U+2013-2026,U+2212')])
js='\n'.join(r(f'src/{n}.js') for n in ORDER)
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
html=f'''<!DOCTYPE html>
<html lang="ky"><head><meta charset="utf-8">
<title>Platforma 1.0</title>
<meta name="claude:search" content="Full interactive prototype of Platforma 1.0, a B2B wholesale marketplace for Kyrgyzstan, in Kyrgyz, Russian and English. Home with sales figures, a market with offers and requests, orders with partial delivery, chats, CRM, stock, documents, payments, team roles, support and an operator view. A presenter menu switches roles and dates. All companies, people and prices are fictional.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<style>
{r('src/style.css')}
/* Фотография одна на все экраны: чтобы заменить её, поменяйте только --photo. */
:root{{--photo:url(data:image/webp;base64,{b('assets/photo.webp')});--coffee:url(data:image/webp;base64,{b('assets/coffee.webp')})}}
{fonts}
</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>{grad}{hills}</defs></svg>
<div id="app"></div><div id="toast" class="toasts"></div>
<div id="live" class="sr" aria-live="polite"></div>
<dialog id="dlg" aria-labelledby="dlgH"></dialog>
<script>
{{
const DICT={{ru:{J(D['ru'])},
ky:{J(D['ky'])},
en:{J(D['en'])}}};
const PDFFONT={J(FONT)};
{js}
window.__p={{get S(){{return S}},get DB(){{return DB}},A,V,SH,go,draw}};
}}
</script></body></html>'''
open('index.html','w',encoding='utf8').write(html);print(len(D['ru']),'ключей,',len(html)//1024,'КБ')
