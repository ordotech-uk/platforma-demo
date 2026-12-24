"""Собирает все ключи перевода из исходников, включая семейства вида t('x_'+k)."""
import re,glob
s='\n'.join(open(f,encoding='utf8').read() for f in sorted(glob.glob('src/*.js')))
ks=set(re.findall(r"@([a-zA-Z]\w*)",re.sub(r'demo@example|@example','',s)))
for m in re.finditer(r"\bt\(((?:[^()]|\([^()]*\))*)\)",s):
    a=m.group(1)
    # только первый аргумент
    d=0;out=''
    for c in a:
        if c in '([{':d+=1
        if c in ')]}':d-=1
        if c==',' and d==0:break
        out+=c
    q=re.findall(r"'([^']*)'",out)
    if '?' in out or re.fullmatch(r"\s*'[^']*'\s*",out):
        cond=out
        for x in re.findall(r"[?:]\s*'([^']*)'",cond) if '?' in cond else q: ks.add(x)
        if '?' in cond and "||'" in cond: ks.update(re.findall(r"\|\|'([^']*)'",cond))
    else:
        for x in q: ks.add(x+'*')
ks.update(re.findall(r"toast\('(\w+)'",s));ks.update(re.findall(r"toast\([^)]*\?'(\w+)':'(\w+)'",s) and [y for x in re.findall(r"toast\([^)]*\?'(\w+)':'(\w+)'",s) for y in x])
ks.update(re.findall(r"\bk:'((?:at_|lg_|nt_)\w+)'",s));ks.update(re.findall(r"'((?:e|nt|lg)_\w+)'",s))
print('\n'.join(sorted(ks)))
