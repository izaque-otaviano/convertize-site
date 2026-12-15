"""Peças comuns das páginas por segmento: ícones, linhas, fases, perguntas e a casca
(cabeçalho, contato e rodapé copiados de dist/index.html). Usada por moda.py e beleza.py."""
import re, json, os, time
AQUI = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(AQUI, '..', 'dist')
H = open(os.path.join(D, 'index.html'), encoding='utf8').read()
V = str(int(time.time()))
# Ícones das demonstrações: Lucide (docs/lucide, ISC) em linha de 0,7px. `face` diz quais traços
# fechados recebem cor; `extra` desenha uma face à parte quando o ícone não tem contorno fechado.
APELIDO = {'loja': 'store', 'caixa': 'package', 'sacola': 'shopping-bag', 'lupa': 'search'}
def _traços(n):
    s = open(os.path.join(AQUI, 'lucide', n + '.svg'), encoding='utf8').read()
    return re.findall(r'<(?:path|circle|rect|line|ellipse|polyline)\b[^>]*?/>', s)
def ic(n, face=(), extra='', cls='lu'):
    out = [extra] if extra else []
    for k, e in enumerate(_traços(APELIDO.get(n, n))):
        e = re.sub(r'\s+', ' ', e).replace(' />', '/>')
        out.append(e.replace('<', '<', 1)[:-2] + (' class="f"/>' if k in face else '/>'))
    return '<svg class="%s" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % (cls, ''.join(out))
IC = {}
# marcador de lista do texto: ícone de interface do site, então Carbon
marca = '<span class="cv-ic" style="--i:var(--ic-checkmark)" aria-hidden="true"></span>'
mais = '<span class="cv-ic" style="--i:var(--ic-add)" aria-hidden="true"></span>'

def linha(id, tit, txt, itens, arte, cls=''):
    return '''<div class="md-l %s">
      <div class="md-tx"><h3>%s</h3><p>%s</p><ul>%s</ul></div>
      <div class="md-arte md-%s" aria-hidden="true">%s</div>
    </div>''' % (cls, tit, txt, ''.join('<li>%s%s</li>' % (marca, i) for i in itens), id, arte)

def il(nome):
    s = open(os.path.join(D, '..', 'docs', 'ilustracoes', nome + '.svg'), encoding='utf8').read()
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    return '<svg class="il" viewBox="%s" aria-hidden="true">%s</svg>' % (vb, re.search(r'</style>(.*)</svg>', s, re.S).group(1))


fases = lambda F: '<ol class="md-f">%s</ol>' % ''.join('<li><span>Fase %d</span><h3>%s</h3><p><b>%s.</b> %s</p><div>%s</div></li>' % (k + 1, a, b, c, il(i)) for k, (a, b, c, i) in enumerate(F))
capacidades = lambda C: '<dl class="md-cap">%s</dl>' % ''.join('<div><dt><i><span class="cv-ic" style="--i:var(--ic-%s)" aria-hidden="true"></span></i>%s</dt><dd>%s</dd></div>' % x for x in C)
perguntas = lambda Q: '<div class="cv-acc">%s</div>' % ''.join('<details><summary>%s %s</summary><p>%s</p></details>' % (q, mais, a) for q, a in Q)

def monta(nome, titulo, desc, corpo, faq, contato_h, contato_p, zap=False):
    ct = H[H.index('<section class="cv-section hz-ct"'):]; ct = ct[:ct.index('</section>') + 10]
    ct = re.sub(r'(<h2 class="hz-ct-h"[^>]*>).*?(</h2>)', lambda m: m[1] + contato_h + m[2], ct, flags=re.S)
    ct = re.sub(r'(</h2>\s*<p>).*?(</p>)', lambda m: m[1] + contato_p + m[2], ct, count=1, flags=re.S)
    topo = (H[H.index('<a class="cv-skip"'):H.index('<div class="xm-backdrop"')] + '<div class="xm-backdrop" aria-hidden="true"></div>\n').replace('href="#inicio"', 'href="index.html"')
    fim = H[H.index('<footer class="cv-footer'):H.index('</footer>') + 9]
    fim = re.sub(r'href="#(?!contato)([^"]*)"', r'href="index.html#\1"', fim).replace('index.html#inicio', 'index.html')
    barra = H[H.index('<div class="hz-bar">'):H.index('</body>')]
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}, ensure_ascii=False)
    folha = lambda n: re.search(r'%s\?v=\d+' % re.escape(n), H).group(0)
    extra_css, extra_js = (('demo/filme.css', 'demo/zap.css'), ('demo/icones.js', 'demo/cenas.js', 'demo/zap.js')) if zap else ((), ())
    css = [folha(n) for n in ('cv3.css', 'home-v3.css', 'ilustra.css', 'reference-opening.css') + extra_css] + ['segmento.css?v=' + V, nome + '.css?v=' + V]
    js = [folha(n) for n in ('cv3.js', 'home-v3.js', 'menu-v3.js') + extra_js] + ['segmento.js?v=' + V, nome + '.js?v=' + V]
    cab = '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>%s</title>\n<meta name="description" content="%s">\n<link rel="icon" href="assets/convertize-logo.svg">\n%s\n%s\n<script type="application/ld+json">%s</script>\n</head>\n<body>\n' % (titulo, desc, '\n'.join('<link rel="stylesheet" href="%s">' % x for x in css), '\n'.join('<script defer src="%s"></script>' % x for x in js), ld)
    corpo = corpo.replace('@@ZAP@@', zap_html())
    open(os.path.join(D, nome + '.html'), 'w', encoding='utf8').write(cab + topo + corpo.replace('@@CONTATO@@', ct) + fim + '\n' + barra + '</body>\n</html>\n')
    print('ok', nome + '.html')

def zap_html():
    """Os dois celulares da Loja WhatsApp, iguais aos da home (animados por demo/zap.js)."""
    z = H[H.index('<div class="zsec">'):]
    return z[:z.index('<div class="hz-news-c">')].rstrip()
