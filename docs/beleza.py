#!/usr/bin/env python3
"""Monta dist/beleza.html. Uso: python3 docs/beleza.py
(estilos em dist/segmento.css e beleza.css; movimento em dist/segmento.js e beleza.js)"""
from casca import *

# ---------- as embalagens: base em y=190; .ab é a parte que abre e sobe --s ----------
P = {
 'serum': (34, '<g class="ab"><path class="mi" d="M56 90v58l4 7 4-7V90Z"/><path class="t" d="M46 94V74h28v20Z"/><path class="t" d="M50 74V54c0-13 20-13 20 0v20Z"/><path class="l" d="M53 78v12M60 78v12M67 78v12"/></g><path class="t" d="M34 190h52a6 6 0 0 0 6-6v-64c0-14-14-15-16-26H44c-2 11-16 12-16 26v64a6 6 0 0 0 6 6Z"/><path class="l" d="M28 132h64M28 170h64M44 146h32M50 154h20"/>'),
 'batom': (36, '<path class="ab t mi" d="M48 160V116l24-15v59Z"/><path class="t" d="M44 136v-25h32v25Z"/><path class="t" d="M39 190v-54h42v54Z"/><path class="l" d="M39 143h42M44 118h32"/>'),
 'pote': (34, '<path class="mi" d="M32 148c4-15 20-9 26-21 5 10 25 5 30 21Z"/><g class="ab"><path class="t" d="M14 148v-19a4 4 0 0 1 4-4h84a4 4 0 0 1 4 4v19Z"/><path class="l" d="M14 141h92"/></g><path class="t" d="M18 148h84v32a10 10 0 0 1-10 10H28a10 10 0 0 1-10-10Z"/><path class="l" d="M42 166h36M50 174h20"/>'),
 'perfume': (32, '<path class="mi" d="M54 104V90h12v14Z"/><path class="t" d="M50 114v-10h20v10Z"/><g class="ab"><path class="t" d="M43 104V70h34v34Z"/><path class="l" d="M43 97h34"/></g><path class="t" d="M30 114h60a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6v-64a6 6 0 0 1 6-6Z"/><path class="l" d="M32 122h56v60H32ZM46 146h28M52 154h16"/>'),
 'esmalte': (38, '<g class="ab"><path class="l" d="M60 128v34"/><path class="mi" d="M57 160h6l1 18h-8Z"/><path class="t" d="M49 136l3-56h16l3 56Z"/><path class="l" d="M50 128h20"/></g><path class="t" d="M48 136h24v7c12 3 18 9 18 20v19a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8v-19c0-11 6-17 18-20Z"/><path class="l" d="M30 170h60"/>'),
 'bisnaga': (24, '<path class="mi" d="M53 168v-14h14v14Z"/><g class="ab"><path class="t" d="M30 60h60l-9 104H39Z"/><path class="t" d="M28 50h64v10H28Z"/><path class="l" d="M34 50v10M42 50v10M50 50v10M58 50v10M66 50v10M74 50v10M82 50v10M46 96h28M50 104h20M37 140h46"/></g><path class="t" d="M41 164h38v22a4 4 0 0 1-4 4H45a4 4 0 0 1-4-4Z"/>'),
 'locao': (16, '<g class="ab"><path class="mi" d="M57 112V78h6v34Z"/><path class="t" d="M45 80V69h36l11 6v5Z"/></g><path class="t" d="M50 108V95h20v13Z"/><path class="t" d="M40 108h40a8 8 0 0 1 8 8v68a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6v-68a8 8 0 0 1 8-8Z"/><path class="l" d="M32 128h56M32 166h56M44 142h32M48 150h24"/>'),
}
emb = lambda n: '<svg class="rp" viewBox="0 20 120 172" style="--s:-%dpx" aria-hidden="true">%s</svg>' % P[n]
PRAT = [('bisnaga', 'Máscara capilar', '3 tipos de cabelo', '200 ml'), ('serum', 'Sérum facial', '4 tipos de pele', '30 ml'), ('batom', 'Batom matte', '18 cores', '3,5 g'), ('perfume', 'Perfume floral', '3 volumes', '50 a 100 ml'),
        ('pote', 'Creme hidratante', '2 texturas', '50 g'), ('esmalte', 'Esmalte cremoso', '32 cores', '8 ml'), ('locao', 'Loção corporal', '5 fragrâncias', '400 ml')]
prat = ''.join('<li data-n="%s" data-c="%s" data-t="%s">%s</li>' % (n, c, t, emb(r)) for r, n, c, t in PRAT)

# ---------- tons: 6 profundidades x 3 subtons ----------
BASE = [(243, 220, 203), (231, 195, 166), (211, 162, 124), (177, 125, 87), (131, 84, 56), (86, 54, 39)]
SUB = [('Frio', (6, -8, 4)), ('Neutro', (0, 0, 0)), ('Quente', (4, 2, -18))]
cor = lambda b, d: '#%02x%02x%02x' % tuple(max(0, min(255, x + y)) for x, y in zip(b, d))
tons = '<div class="bz-t"><span></span>%s%s</div>' % (''.join('<b>%d0</b>' % k for k in range(1, 7)), ''.join('<em>%s</em>%s' % (n, ''.join('<i style="background:%s"></i>' % cor(b, d) for b in BASE)) for n, d in SUB))
FRASCO = '<svg class="rp" viewBox="0 14 120 180" aria-hidden="true"><path class="t2" d="M44 66V28a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v38Z"/><path class="t" d="M36 66h48a8 8 0 0 1 8 8v108a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V74a8 8 0 0 1 8-8Z"/><path class="l" d="M44 58h32M46 120h28M52 130h16"/></svg>'
tom = '<div class="bz-fr">%s<p><b></b><span></span></p></div><div class="bz-cx"><small>Pele mista, acabamento natural</small>%s</div>' % (FRASCO, tons)

# ---------- reposição: o frasco esvazia e o próximo chega antes ----------
SHAMPOO = '<svg class="rp" viewBox="0 14 120 180" aria-hidden="true"><defs><clipPath id="bz-corpo"><path d="M34 60h52a10 10 0 0 1 10 10v108a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12V70a10 10 0 0 1 10-10Z"/></clipPath></defs><path class="t" d="M34 60h52a10 10 0 0 1 10 10v108a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12V70a10 10 0 0 1 10-10Z"/><g clip-path="url(#bz-corpo)"><rect class="nv" x="20" y="72" width="80" height="120"/></g><path class="l" d="M34 60h52a10 10 0 0 1 10 10v108a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12V70a10 10 0 0 1 10-10Z"/><path class="t" d="M42 60V34a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v26Z"/><path class="l" d="M42 50h36"/></svg>'
rep = '<div class="bz-fr">%s</div><div class="bz-cx bz-cal"><b>Shampoo diário</b><small>Reposição a cada 30 dias</small><ol>%s</ol><p></p><div><span>Pausar</span><span>Pular</span><span>Trocar</span></div></div>' % (SHAMPOO, '<li></li>' * 30)

ROT = [(30, 50, 'Shampoo', '250 ml'), (42, 64, 'Máscara', '250 g'), (58, 47, 'Spray', '200 ml')]
rotina = '<figure class="md-foto"><img src="assets/beleza.jpg" alt="" loading="lazy">%s</figure><div class="md-lk"><ul>%s</ul><div><span>Na sacola</span><b>3 itens</b></div></div>' % (
    ''.join('<i style="left:%d%%;top:%d%%"></i>' % x[:2] for x in ROT), ''.join('<li><i>%s</i><span>%s</span><b>%s</b></li>' % (ic('check'), n, v) for _, _, n, v in ROT))

FASES = [('Vitrine', 'A marca inteira na tela', 'Layout sob medida, fotos, texturas e modo de uso na página do produto. O catálogo organizado por pele, cabelo e necessidade é a base de tudo.', 'etapa-2-criar'),
         ('Recompra', 'O cliente volta sozinho', 'Reposição programada e benefícios para quem compra sempre. A receita do mês deixa de depender só de campanha.', 'b2c'),
         ('Comunidade', 'Quem indica também vende', 'Influenciadores, afiliados, Loja WhatsApp e marketplaces levam a marca aonde a conversa já acontece.', 'marketplace')]
# ---------- quadros do dia a dia (padrão telas-demo) ----------
I_CK = ic('check')
_tn = [('Nude rosado', '#d9a08f', 14), ('Rosa antigo', '#c27a80', 9), ('Vermelho clássico', '#b3262f', 21), ('Vinho', '#6e1f2d', 0), ('Terracota', '#b5583a', 6), ('Marrom', '#6b4636', 11)]
q_tom = """<div class="bq-fone"><div class="bt-ui bq-pdp"><p class="bq-sb"><b>9:41</b><i></i><span></span></p><div class="bq-ph">%s<span>18 cores</span></div>
 <small>Batom matte · 3,5 g</small><b class="bq-pr">R$ 49,90</b><p class="bq-lb">Cor: <span></span></p><ul class="bq-sw">%s</ul>
 <p class="bq-es"><i></i><span></span></p><em class="bq-bt">Adicionar à sacola</em></div></div>""" % (emb('batom'), ''.join('<li data-n="%s" data-q="%d" style="--c:%s"></li>' % (n, q, c) for n, c, q in _tn))
_kt = [('serum', 'Sérum facial', '89,00'), ('bisnaga', 'Hidratante', '69,00'), ('perfume', 'Bruma fixadora', '79,00')]
q_kit = """<div class="bt-ui bq bq-kit"><p class="bq-h"><b>Monte o seu kit</b><small>Escolha 3 produtos e pague R$ 199</small></p><ul>%s</ul>
 <p class="bq-pg"><u><u></u></u><span></span></p><p class="bq-tt"><span>Kit de rotina</span><s>R$ 237,00</s><b></b></p></div>""" % ''.join(
    '<li><i>%s</i><b>%s</b><small>R$ %s</small><u>%s</u></li>' % (emb(e), n, v, I_CK) for e, n, v in _kt)
q_prg = """<div class="bt-ui bq bq-prg"><p class="bq-h"><b>Sua sacola</b><small></small></p><ol><li><b>2 itens</b><span>10%% off</span></li><li><b>3 itens</b><span>15%% off</span></li><li><b>4 itens</b><span>20%% off</span></li></ol>
 <ul>%s</ul><p class="bq-tt"><span>Desconto progressivo</span><s></s><b></b></p></div>""" % ''.join('<li><i>%s</i><span><b>Máscara capilar</b><small>%s · 200 ml</small></span><strong>R$ 60,00</strong></li>' % (emb('bisnaga'), n) for n in ['Hidratação', 'Nutrição', 'Reconstrução', 'Brilho'])
_av = [('Ana', 'Pele oleosa', 'Seca rápido e não pesa. Uso todo dia antes do protetor.'), ('Júlia', 'Pele seca', 'A textura é leve e a pele fica macia o dia todo.'), ('Bruna', 'Pele mista', 'Em duas semanas já vi diferença nas manchas.')]
q_ava = """<div class="bq-av"><div class="bt-ui bq-gg"><small>sualoja.com.br › serum-facial</small><b>Sérum facial vitamina C | Sua Loja</b><p><span class="bq-st">★★★★★</span> 4,9 · 312 avaliações · R$ 89,00</p></div>
 <div class="bq-rv">%s</div></div>""" % ''.join('<div class="bt-ui"><p><span class="bq-st">★★★★★</span><em>%s</em></p><p>%s</p><small>%s · compra verificada</small></div>' % (t_, x, n) for n, t_, x in _av)
_pd = [('#66251', 'Site', 'Sérum facial', '89,00'), ('#66252', 'TikTok Shop', 'Batom matte', '49,90'), ('#66253', 'Mercado Livre', 'Kit de rotina', '199,00')]
q_can = """<div class="bt-ui bq bq-can"><p class="bq-h"><b>Pedidos</b><small>Todos os canais no mesmo painel</small></p>
 <p class="bq-cn"><span data-c="Site">Site <b>12</b></span><span data-c="TikTok Shop">TikTok Shop <b>5</b></span><span data-c="Mercado Livre">Mercado Livre <b>8</b></span></p>
 <ul>%s</ul></div>""" % ''.join('<li data-c="%s"><span><b>%s</b><small>%s</small></span><em>%s</em><strong>R$ %s</strong></li>' % (c, n, pr, c, v) for n, c, pr, v in _pd)
q_bri = """<div class="bt-ui bq bq-bri"><p class="bq-h"><b>Brinde da semana</b><small>Compras acima de R$ 150</small></p>
 <p class="bq-pg"><u><u></u></u><span></span></p>
 <p class="bq-gf"><i>%s</i><span><b>Miniatura de sérum 5 ml</b><small>Brinde</small></span><em>R$ 0</em></p>
 <p class="bq-tt"><span>Subtotal</span><b></b></p></div>""" % emb('serum')
QUADROS = [('tom', 'Cada tom na mesma ficha', 'Cada cor tem a sua foto e o seu estoque.', q_tom, ''),
           ('kit', 'Monte o seu kit', 'O cliente escolhe os produtos e paga o preço de kit.', q_kit, 'cor'),
           ('prg', 'Desconto progressivo', 'Quanto mais itens na sacola, maior o desconto.', q_prg, ''),
           ('ava', 'Avaliações com estrelas', 'As notas aparecem também no resultado do Google.', q_ava, ''),
           ('can', 'TikTok Shop e Mercado Livre', 'Os pedidos dos marketplaces chegam no mesmo painel do site.', q_can, ''),
           ('bri', 'Brinde por valor', 'A miniatura entra na sacola quando a compra passa do valor.', q_bri, '')]
FAQ = [('Preciso cadastrar cada tom como um produto?', 'Não. Cada produto tem uma ficha só, e os tons, fragrâncias e volumes ficam dentro dela como variações. Cada uma tem foto, preço e estoque próprios.'),
       ('Como funciona a reposição programada?', 'O cliente escolhe o produto e a frequência, e o pedido se repete no prazo combinado. Ele pode pausar, pular uma entrega, trocar o produto ou mudar a frequência.'),
       ('Dá para mostrar ingredientes e modo de uso?', 'Sim. A página do produto é desenhada com a sua marca e pode reunir ingredientes, modo de uso, vídeo e avaliações.'),
       ('Consigo vender com influenciadores?', 'Sim. O conteúdo das redes pode levar direto ao produto, e o programa de afiliados mostra quanto cada parceiro vendeu.'),
       ('A Convertize integra com o meu ERP?', 'As integrações fazem parte do projeto. No diagnóstico mapeamos os sistemas que você usa e definimos como conectá-los à loja.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-beleza">
    <p class="cv-eyebrow">Beleza e cosméticos</p>
    <h1 class="cv-h1" id="t-beleza">Da primeira compra à reposição de todo mês.</h1>
    <p class="cv-lg cv-muted">Ajude o cliente a achar o tom certo, traga-o de volta quando o frasco acabar e venda onde a sua marca já é assunto. A Convertize cuida do layout, da plataforma e da implantação.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#recursos">Ver os recursos</a></div>
    <div class="bz-prat" aria-hidden="true"><ol>%(prat)s</ol><i></i><p><b></b><span></span><span></span></p></div>
  </section>

  <figure class="cv-sheet md-gente" style="--foco:50%% 30%%"><img src="assets/beleza-editorial.webp" srcset="assets/beleza-editorial-m.webp 1100w, assets/beleza-editorial.webp 2400w" sizes="(min-width:1240px) 1200px, 100vw" alt="Mulher sorrindo de olhos fechados, com creme no rosto" width="2400" height="1600" loading="lazy"></figure>

  <section class="cv-sheet md-diz">
    <h2 class="cv-h2">Beleza pede confiança antes do clique.</h2>
    <div><p>Na loja física, o cliente testa na mão, sente o cheiro e pergunta para a vendedora. Na tela, quem responde é a página: o tom, a textura, o resultado.</p><p>Quem acerta na primeira compra não vende uma vez só. O produto acaba, e o cliente volta.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">Três momentos que decidem a venda</h2><p class="cv-lg cv-muted">Escolher, repor e indicar. A loja precisa funcionar bem em todos eles.</p></div>
    %(l1)s
    %(l2)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Comece pela vitrine e avance quando a operação pedir.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section dk fx fx-bento a t-beleza" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia <span>de uma marca de beleza.</span></h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  @@CONTATO@@
</main>
''' % dict(prat=prat,
    l1=linha('tom', 'O tom certo, sem adivinhar', 'Tipo de pele, subtom e acabamento viram filtros simples. O cliente chega ao produto que combina com ele e compra com mais segurança.', ['Filtros por pele, cabelo e necessidade', 'Cada tom com foto e estoque próprios'], tom),
    l2=linha('rep', 'O próximo chega antes de acabar', 'Quem usa todo dia precisa repor todo mês. Com a reposição programada, o cliente define a frequência e a sua marca ganha uma receita mais previsível.', ['Pausar, pular ou trocar quando quiser', 'Frequência escolhida pelo cliente'], rep, 'inv'),
    l3=linha('look', 'Do conteúdo para a sacola', 'A rotina que aparece no vídeo do influenciador é a mesma que o cliente compra. Foto, vídeo e kit ficam no mesmo lugar.', ['Rotinas e kits montados pela marca', 'Vendas por afiliado medidas de perto'], rotina),
    fases=fases(FASES), cap=quadros(QUADROS, 'Recursos para beleza'), faq=perguntas(FAQ))

monta('beleza', 'E-commerce de beleza: tons, recompra e conteúdo em uma loja | Convertize',
      'Plataforma de e-commerce para cosméticos e cuidados pessoais. Tons e volumes em uma ficha, reposição programada, kits e implantação completa com a Convertize.',
      corpo, FAQ, 'Vamos planejar a loja da sua marca de beleza.', 'Um especialista da Convertize conversa com você sobre catálogo, recompra e canais.')
