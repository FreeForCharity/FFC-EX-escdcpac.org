import re,glob,os,base64,sys
S='out/'; O='preview.html'
pages=[p for p in ['','about','get-involved','events','our-school','family-resources','contact','donation-policy','privacy-policy','cookie-policy','terms-of-service','vulnerability-disclosure-policy','security-acknowledgements']]
def rd(p): return open(S+(p+'/' if p else '')+'index.html').read()
home=rd('')
css=''
for h in re.findall(r'<link rel="stylesheet" href="([^"]+)"',home):
    t=open(S+h.lstrip('/').split('?')[0]).read(); d=os.path.dirname(S+h.lstrip('/'))
    def u(m):
        f=os.path.normpath(os.path.join(d,m.group(1).strip('"\'').split('?')[0])) if not m.group(1).startswith('/') else S+m.group(1).lstrip('/')
        if f.endswith('.woff2') and os.path.exists(f):
            return 'url(data:font/woff2;base64,%s)'%base64.b64encode(open(f,'rb').read()).decode()
        return m.group(0)
    # only the two families the pages use
    def ff(m):
        b=m.group(0)
        return re.sub(r'url\(([^)]+)\)',u,b) if re.search(r'faustina|openSans|open_sans|lato',b,re.I) and 'src:local' not in b else ''
    css+=re.sub(r'@font-face\s*\{[^}]*\}',ff,t)
def part(h,t): 
    m=re.search(r'<%s[\s>].*?</%s>'%(t,t),h,re.S); return m.group(0)
def links(h):
    def f(m):
        p=m.group(1)
        if p.startswith('/#'): return 'href="#%s"'%p[2:]
        p=p.split('#')[0].strip('/'); return 'href="#%s"'%(p or 'home')
    return re.sub(r'href="(/[^"]*)"',f,h)
clean=lambda h: re.sub(r'<script.*?</script>','',h,flags=re.S)
body=re.search(r'<body class="([^"]*)"',home).group(1)
out=[]
for p in pages:
    m=links(part(clean(rd(p)),'main')).replace(' id="main-content"','')
    out.append('<div class="pv" data-p="%s"%s>%s</div>'%(p or 'home','' if not p else ' hidden',m))
html='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Parents Advisory Committee site preview</title><meta name="claude:search" content="Private preview of the website for the Easterseals CDC Parents Advisory Committee in State College, Pennsylvania. Seven pages with a menu: home, about, get involved, events, our school, help for families and contact, plus the policy pages."><meta name="color-scheme" content="light"><style>%s
.pv[hidden]{display:none}#pvbar{background:#173f51;color:#fff;font:600 14px/1.4 system-ui,sans-serif;padding:8px 20px;text-align:center}</style></head><body class="%s"><div id="pvbar">Preview only. This site isn't public yet.</div>%s%s%s
<script>{const b=document.querySelector('[aria-controls="site-menu"]'),m=document.getElementById('site-menu');
const menu=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};b.onclick=()=>menu(m.hidden);
const pv=[...document.querySelectorAll('.pv')];
const show=()=>{const h=location.hash.slice(1)||'home';const t=pv.some(p=>p.dataset.p===h)?h:document.getElementById(h)?.closest('.pv')?.dataset.p||'home';
pv.forEach(p=>p.hidden=p.dataset.p!==t);menu(false);const e=t!==h&&document.getElementById(h);e?e.scrollIntoView():scrollTo(0,0)};
addEventListener('hashchange',show);show()}</script></body></html>'''%(css,body,links(part(clean(home),'header')),''.join(out),links(part(clean(home),'footer')))
open(O,'w').write(html); print(len(html), 'left:', set(re.findall(r'(?:src|href)="(/[^"]*)"',html)))
