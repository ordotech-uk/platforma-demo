import base64,re
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
r=lambda p:open('src/'+p,encoding='utf8').read()
pts=[
"M-17.1 388.1886L24.282 396.0698 50.616 388.1886 76.95 403.951 91.998 400.0104 125.856 423.654 137.142 415.7728 148.428 419.7134 178.524 392.1292 208.62 403.951 231.192 419.7134 246.24 415.7728 272.574 435.4758 283.86 431.5352 302.67 447.2976 317.718 435.4758 340.29 439.4164 359.1 459.1194",
"M-17.1 459.1194L20.52 439.4164 39.33 439.4164 61.902 419.7134 84.474 415.7728 122.094 392.1292 144.666 392.1292 171 376.3668 182.286 380.3074 208.62 364.545 246.24 352.7232 276.336 380.3074 310.194 403.951 332.766 403.951 359.1 419.7134",
"M-17.1 396.0698L20.52 384.248 43.092 368.4856 76.95 356.6638 110.808 344.842 137.142 348.7826 178.524 360.6044 204.858 364.545 227.43 384.248 268.812 400.0104 283.86 411.8322 313.956 423.654 336.528 431.5352 359.1 451.2382"]
def flip(p):
    n=[float(x) for x in re.findall(r'-?[\d.]+',p)]
    return 'M'+'L'.join(f'{n[i]:g} {715-n[i+1]:.1f}' for i in range(0,len(n),2))+'V646H-17z'
hills=''.join(f'<path id="h{i+1}" fill="url(#g{i+1})" d="{flip(p)}"/>' for i,p in enumerate(pts))
def g(i,x1,y1,x2,y2,st):return f'<linearGradient id="g{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</linearGradient>'
grad=g(1,.4,0,.6,1,[(.03,'#b4bcd8'),(.27,'#e5d6d0'),(.49,'#e4e8f2')])+g(2,.45,0,.55,1,[(0,'#8fa9ca'),(.26,'#c1cde1'),(.49,'#e6eaf5')])+g(3,.5,0,.5,1,[(0,'#6a87b1'),(.16,'#adc3e1'),(.42,'#f5f6f9')])+g('w',.5,0,.5,1,[(0,'#6a87b1'),(.28,'#adc3e1'),(.64,'#f5f6f9')])
def lg(i,x2,y2,st):return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)+'</linearGradient>'
grad+=lg('cupBody',1,.08,[(0,'#EFE8DD'),(.25,'#FFFEFB'),(.55,'#F4EEE4'),(1,'#CDC1B0')])+lg('cupBand',1,.08,[(0,'#C76A35'),(.25,'#DD8752'),(.6,'#C76A35'),(1,'#96491F')])+lg('cupRim',1,0,[(0,'#F3ECE1'),(.3,'#FFFFFF'),(1,'#D9CDBB')])+lg('cupIn',.7,1,[(0,'#B5A691'),(1,'#EFE7DB')])
grad+=lg('foldBack',.3,1,[(0,'#C99E68'),(1,'#A87C49')])+lg('foldFront',.5,1,[(0,'#E8C595'),(.5,'#DBB27C'),(1,'#C39660')])+lg('paper',.4,1,[(0,'#FFFFFF'),(1,'#EDF1F6')])
grad+='<radialGradient id="ground"><stop offset="0" stop-color="#192C42" stop-opacity=".34"/><stop offset=".6" stop-color="#192C42" stop-opacity=".12"/><stop offset="1" stop-color="#192C42" stop-opacity="0"/></radialGradient>'
face=lambda f,u:f'@font-face{{font-family:"Noto Sans P";font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,{b(f)}) format("woff2");unicode-range:{u}}}'
fonts='\n'.join([face('assets/cyr.woff2','U+0401,U+0410-0451,U+2116'),face('assets/kg.woff2','U+04A2-04A3,U+04AE-04AF,U+04E8-04E9'),face('assets/lat.woff2','U+0020-00FF,U+2013-2026,U+2212')])
html=f'''<!DOCTYPE html>
<html lang="ky"><head><meta charset="utf-8">
<title>Platforma демо</title>
<meta name="claude:search" content="Interactive product demo of Platforma, a B2B wholesale marketplace, in Kyrgyz, Russian and English. The viewer picks a language, sees a sample company's monthly sales, compares two supplier offers and approves a purchase. Light, calm screens with a dawn mountain illustration and a photo of a business owner. A clickable prototype; all data is fictional.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
{r('style.css')}
/* Встроенные ресурсы. Фотография одна на все экраны: чтобы заменить её, поменяйте только --photo. */
:root{{--photo:url(data:image/webp;base64,{b('assets/photo.webp')})}}
{fonts}
</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>{grad}{hills}</defs></svg>
<div id="app"></div>
<div id="live" class="sr" aria-live="polite"></div>
<dialog id="dlg" aria-labelledby="dlgH"></dialog>
<script>
{{
{r('text.js')}
{r('art.js')}
{r('app.js')}
}}
</script></body></html>'''
open('index.html','w',encoding='utf8').write(html);print(len(html))
