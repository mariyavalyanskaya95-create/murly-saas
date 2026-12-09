# Генерує public/css/seg-*.HASH.css, app/globals.css (ядро) і components/SegCss.tsx
import os,hashlib,json,shutil,sys
W=os.path.abspath(sys.argv[1]); SPL=sys.argv[2]
out=f'{W}/public/css'
if os.path.isdir(out): shutil.rmtree(out)
os.makedirs(out)
m={}
for f in sorted(os.listdir(f'{SPL}/min')):
    if not f.startswith('seg-'): continue
    seg=f[4:-4]; data=open(f'{SPL}/min/{f}','rb').read()
    h=hashlib.sha1(data).hexdigest()[:8]
    name=f'{seg}.{h}.css'; open(f'{out}/{name}','wb').write(data); m[seg]=name
open(f'{W}/app/globals.css','w').write('/* Ядро стилів: тільки те, що потрібне на всіх сторінках. Стилі окремих розділів лежать у public/css (генерує scripts/css-split/run.sh з повного styles/site.css). Правити styles/site.css, потім запускати run.sh. */\n'+open(f'{SPL}/core.css').read())
tsx='''\'use client\';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = %s;

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
''' % json.dumps(m, indent=2, ensure_ascii=False)
open(f'{W}/components/SegCss.tsx','w').write(tsx)
print(len(m),'segs; core',os.path.getsize(f'{W}/app/globals.css'))
