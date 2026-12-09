# Ділить styles/site.css на ядро і стилі розділів (див. run.sh)
import re,os,sys,json,hashlib
from collections import defaultdict

import re,os,sys,json
from collections import defaultdict
ROOT=sys.argv[1]; os.chdir(ROOT)
files={}
for d,_,fs in os.walk('.'):
    if 'node_modules' in d or '/.next' in d or d.startswith('./public') or '/.git' in d: continue
    for f in fs:
        if f.endswith(('.ts','.tsx','.js','.mjs')): p=os.path.normpath(os.path.join(d,f)); files[p]=open(p,encoding='utf8',errors='ignore').read()
IMP=re.compile(r'''(?:import|export)[^'"]*?from\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)|require\(\s*['"]([^'"]+)['"]\s*\)|^import\s+['"]([^'"]+)['"]''',re.M)
def res(src,spec):
    if spec.startswith('@/'): base=spec[2:]
    elif spec.startswith('.'): base=os.path.normpath(os.path.join(os.path.dirname(src),spec))
    else: return None
    for c in [base,base+'.ts',base+'.tsx',base+'.js',base+'/index.ts',base+'/index.tsx']:
        if c in files: return c
    return None
G={f:[r for m in IMP.finditer(t) for s in m.groups() if s for r in [res(f,s)] if r] for f,t in files.items()}
def reach(roots):
    seen=set(roots); st=list(roots)
    while st:
        x=st.pop()
        for y in G.get(x,[]):
            if y not in seen: seen.add(y); st.append(y)
    return seen
entries=[f for f in files if f.startswith('app/') and re.search(r'/(page|layout|error|not-found|loading|template|route)\.tsx?$',f)]
def zone(f):
    if f.startswith(('app/teacher/','app/student/')) or f=='app/dashboard/page.tsx': return 'cab'
    if f.startswith('app/play/'): return 'play'
    if f.startswith('app/api/'): return 'api'
    return 'pub'
Z=defaultdict(list)
for e in entries: Z[zone(e)].append(e)
R={z:reach(v) for z,v in Z.items()}
TOK=re.compile(r'[A-Za-z_][\w-]*')
use=defaultdict(set)
for z,fs in R.items():
    if z=='api': continue
    for f in fs:
        for t in set(TOK.findall(files[f])): use[t].add(z)
# api routes may produce html with classes? treat api as pub
for f in R.get('api',[]):
    for t in set(TOK.findall(files[f])): use[t].add('pub')
css=open(os.environ.get('SRC','styles/site.css')).read()
CLS=re.compile(r'\.(-?[_a-zA-Z][\w-]*)')
def zone_of_sel(sel):
    sel=re.sub(r'\[[^\]]*\]','',sel)
    sel=re.sub(r':(?:not|is|where|has)\(','(',sel)
    cl=set(CLS.findall(sel))
    if not cl: return 'pub'
    zs=set()
    for c in cl:
        u=use.get(c)
        if not u: return 'pub'  # unknown: keep global
        if 'pub' in u: return 'pub'
        zs|=u
    if len(zs)==1: return zs.pop()
    return 'pub'
# parse top-level
def parse(s):
    out=[];i=0;n=len(s);depth=0;start=0
    while i<n:
        if s.startswith('/*',i):
            j=s.find('*/',i)+2
            if depth==0: out.append(('c',s[start:j])); start=j
            i=j;continue
        ch=s[i]
        if ch in '"\'' :
            j=s.find(ch,i+1); i=j+1; continue
        if ch=='{': depth+=1
        elif ch=='}':
            depth-=1
            if depth==0: out.append(('r',s[start:i+1])); start=i+1
        elif ch==';' and depth==0:
            out.append(('a',s[start:i+1])); start=i+1
        i+=1
    if s[start:].strip(): out.append(('c',s[start:]))
    return out


def seg(e):
    p=e.split('/')
    if p[1]=='(marketing)': return p[2] if len(p)>3 else 'root'
    return p[1] if len(p)>2 else 'root'
corefiles=['app/layout.tsx','app/not-found.tsx','app/error.tsx']
core=reach([f for f in corefiles if f in files])
coretok=set()
for f in core: coretok|=set(TOK.findall(files[f]))
segs=defaultdict(set)
for e in entries:
    if e.startswith('app/api/') or e in corefiles: continue
    s=seg(e)
    for f in reach([e]):
        for t in set(TOK.findall(files[f])): segs[t].add(s)
for f in R.get('api',[]):
    for t in set(TOK.findall(files[f])): coretok.add(t)
PREF=[t for t in set(segs)|coretok if t.endswith(('-','_')) and len(t)>=2]
def segs_of(sel):
    sel=re.sub(r'\[[^\]]*\]','',sel)
    cl=set(CLS.findall(sel))
    if not cl: return None
    S=set()
    for c in cl:
        if c in coretok or c not in segs: return None
        S|=segs[c]
        for p in PREF:
            if c.startswith(p) and c!=p:
                if p in coretok: return None
                S|=segs.get(p,set())
    return S


STRICT=os.environ.get('STRICT')=='1'
def splitsel(s):
    out=[];d=0;cur=''
    for ch in s:
        if ch in '([': d+=1
        elif ch in ')]': d-=1
        if ch==',' and d==0: out.append(cur); cur=''
        else: cur+=ch
    out.append(cur); return [x.strip() for x in out if x.strip()]
# flatten into atoms: (media, selector, body)
atoms=[]  # dict
order=[]  # sequence of ('raw',text) or ('atom',i)
for kind,b in parse(css):
    if kind!='r': order.append(('raw',b)); continue
    head=b[:b.index('{')].strip()
    if head.startswith(('@media','@supports','@container')):
        inner=b[b.index('{')+1:b.rindex('}')]
        for k2,b2 in parse(inner):
            if k2=='r' and not b2.strip().startswith('@'):
                body=b2[b2.index('{')+1:b2.rindex('}')]
                for s in splitsel(b2[:b2.index('{')]):
                    atoms.append(dict(m=head,s=s,b=body,S=segs_of(s))); order.append(('atom',len(atoms)-1))
            elif b2.strip(): order.append(('rawm',head,b2))
        continue
    if head.startswith('@'): order.append(('raw',b)); continue
    body=b[b.index('{')+1:b.rindex('}')]
    for s in splitsel(head):
        atoms.append(dict(m='',s=s,b=body,S=segs_of(s))); order.append(('atom',len(atoms)-1))
def props(body): return {m.group(1).strip() for m in re.finditer(r'(?:^|;)\s*([\w-]+)\s*:',re.sub(r'url\([^)]*\)','',body))}
def subj(sel):
    last=re.split(r'[\s>+~]+',sel.strip())[-1]
    last=re.sub(r'::?[\w-]+(\([^)]*\))?','',last)
    return set(re.findall(r'\.([\w-]+)',last))
def pseudo_el(sel): return re.findall(r'::?(before|after|placeholder|marker|selection|-webkit-[\w-]+)',sel.split()[-1] if sel.split() else '')
def spec(sel):
    s=re.sub(r':(not|is|where)\([^)]*\)','',sel)
    return (s.count('#'),len(re.findall(r'\.|\[|:(?!:)',s)),len(re.findall(r'(^|[\s>+~(])[a-z]',s)))
co=[]
for f,t in files.items():
    for m in re.finditer(r'className=',t):
        seg_=t[m.end():m.end()+400]
        if seg_.startswith('{'):
            d=0;j=0
            for j,ch in enumerate(seg_):
                if ch=='{': d+=1
                elif ch=='}':
                    d-=1
                    if d==0: break
            seg_=seg_[:j+1]
        else:
            q=seg_[:1]; seg_=seg_[:seg_.find(q,1)+1]
        co.append(set(re.findall(r'[\w-]+',seg_)))
cls_idx=defaultdict(set)
for i,c in enumerate(co):
    for t in c: cls_idx[t].add(i)
from functools import lru_cache
PFX=[t for t in cls_idx if t.endswith(('-','_')) and len(t)>=2]
_ci={}
def cidx(x):
    if x not in _ci:
        r=set(cls_idx.get(x,set()))
        for p in PFX:
            if x.startswith(p) and x!=p: r|=cls_idx[p]
        _ci[x]=r
    return _ci[x]
def cooccur(a,b):
    A=set().union(*[cidx(x) for x in a]) if a else set()
    if not A: return False
    B=set().union(*[cidx(x) for x in b]) if b else set()
    return bool(A&B)
def subjtag(sel):
    last=re.split(r'[\s>+~]+',sel.strip())[-1]
    m=re.match(r'[a-zA-Z][\w-]*',last)
    return m.group(0).lower() if m else ''
fidx=defaultdict(set)
for i,(f,t) in enumerate(files.items()):
    for tok in set(TOK.findall(t)): fidx[tok].add(i)
def samefile(A,B):
    if not A or not B: return True
    FA=set().union(*[fidx.get(x,set()) for x in A]); FB=set().union(*[fidx.get(x,set()) for x in B])
    return bool(FA&FB)
for a in atoms: a['tag']=subjtag(a['s']); a['C']=set(re.findall(r'\.([\w-]+)',re.sub(r'\[[^\]]*\]','',a['s'])))
for a in atoms: a['P']=props(a['b']); a['X']=spec(a['s']); a['T']=subj(a['s']); a['pe']=tuple(pseudo_el(a['s']))
for i,a in enumerate(atoms): a['i']=i
changed=True; rounds=0
while changed:
    changed=False; rounds+=1
    byk=defaultdict(list)
    for b in atoms:
        if b['S'] is None and b['P']: byk[(b['X'],b['pe'])].append(b)
    for i,a in enumerate(atoms):
        if a['S'] is None or not a['P']: continue
        for b in byk.get((a['X'],a['pe']),[]):
            if b['i']<=i or not (a['P']&b['P']): continue
            if not b['T'] or not a['T']:
                ta,tb=a['tag'],b['tag']
                if ta and tb and ta!=tb: continue
                if not samefile(a['C'],b['C']): continue
                a['S']=None; changed=True; break
            if a['T']&b['T'] or STRICT or cooccur(a['T'],b['T']):
                a['S']=None; changed=True; break
print('rounds',rounds)
corecss=[]; seg=defaultdict(list)
for o in order:
    if o[0]=='raw': corecss.append(o[1]); continue
    if o[0]=='rawm': corecss.append('\n'+o[1]+'{'+o[2]+'}'); continue
    a=atoms[o[1]]
    txt=a['s']+'{'+a['b']+'}'
    if a['m']: txt='\n'+a['m']+'{'+txt+'}'
    if a['S'] is None: corecss.append(txt)
    else:
        for s in a['S']: seg[s].append(txt)
out=sys.argv[2]; os.makedirs(out,exist_ok=True)
for f in os.listdir(out):
    if f.endswith('.css'): os.remove(os.path.join(out,f))
open(out+'/core.css','w').write(''.join(corecss).strip()+'\n')
for s,v in seg.items(): open(out+'/seg-'+s+'.css','w').write('\n'.join(v).strip()+'\n')
print('core',len(''.join(corecss)),'root',len(''.join(seg['root'])),'moved atoms',sum(1 for a in atoms if a['S']),'of',len(atoms))
