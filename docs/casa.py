#!/usr/bin/env python3
"""Monta dist/casa.html. Uso: python3 docs/casa.py
(estilos em dist/segmento.css e casa.css; movimento em dist/segmento.js e casa.js)"""
from casca import *

# ---------- abertura: a vitrine, com a etiqueta que passa de produto em produto ----------
# (ícone, face, escala, nome, à vista, parcelas, seguro)
VIT = [('refrigerator', [0], 1.0, 'Geladeira frost free 375 L', 3299, 12, 249), ('washing-machine', [2, 3], .74, 'Lavadora 12 kg', 2199, 12, 179),
       ('tv', [1], .78, 'Smart TV 55″', 2799, 12, 199), ('sofa', [0, 1], .82, 'Sofá 3 lugares', 1899, 10, 0),
       ('microwave', [0, 1], .52, 'Micro-ondas 32 L', 699, 10, 59), ('armchair', [0, 1], .6, 'Poltrona', 899, 10, 0), ('lamp-floor', [1], 1.0, 'Luminária de piso', 349, 5, 0)]
br = lambda v: ('%.2f' % v).replace('.', ',') if v < 1000 else '{:,.2f}'.format(v).replace(',', 'X').replace('.', ',').replace('X', '.')
vitrine = ''.join('<li style="--s:%s" data-n="%s" data-v="R$ %s" data-p="%dx de R$ %s" data-g="%s">%s</li>' % (
    s, n, br(v), p, br(v / p), ('Seguro 12 meses + R$ %s' % br(g)) if g else '', ic(i, cls='lu rp')) for i, f, s, n, v, p, g in VIT)
etiqueta = '<div class="ca-et"><b></b><strong></strong><span></span><em>%s<i></i></em></div>' % ic('shield-check')

# ---------- recursos ----------
PAGA = [('qr-code', 'Pix', 'Aprovação na hora'), ('credit-card', 'Cartão de crédito', 'Em até 12x'), ('wallet', 'Crediário da loja', 'Parcelas no carnê ou no app')]
cred = '''<div class="ca-ck"><p class="ca-h"><b>Pagamento</b><small>Smart TV 55″ · R$ 2.799,00</small></p>
  <ul class="ca-pg">%s</ul>
  <div class="ca-cr"><p class="ca-lim"><span>Limite disponível</span><b>R$ 4.500,00</b></p>
    <div class="ca-pa"><span>6x<small>R$ 466,50</small></span><span>10x<small>R$ 279,90</small></span><span>12x<small>R$ 233,25</small></span></div>
    <p class="ca-ok">%s<span>Crediário aprovado · 1º vencimento em 15/01</span></p></div></div>''' % (
    ''.join('<li><i>%s</i><span><b>%s</b><small>%s</small></span><u></u></li>' % (ic(i), n, d) for i, n, d in PAGA), ic('check'))
seg = '''<div class="ca-cart"><p class="ca-h"><b>Sacola</b><small>1 produto</small></p>
  <div class="ca-it"><i>%s</i><span><b>Smart TV 55″</b><small>4K · 127 V</small></span><strong>R$ 2.799,00</strong></div>
  <div class="ca-it ca-sg"><i>%s</i><span><b>Seguro Smart TV</b><small>12 meses · quebra e defeito</small></span><strong>R$ 199,00</strong></div>
  <div class="ca-pt"><p>%s<b>Proteja sua TV</b></p><div><span data-v="199">12 meses<small>+ R$ 199,00</small></span><span>24 meses<small>+ R$ 329,00</small></span><span>Sem seguro</span></div></div>
  <footer><span>Total</span><strong><span>R$ 2.799,00</span><span>R$ 2.998,00</span></strong></footer><i class="ca-dedo"></i></div>''' % (ic('tv'), ic('shield-check'), ic('shield-check'))
volt = '''<div class="ca-vt"><div class="ca-vh"><i>%s</i><p><b>Micro-ondas 32 L</b><small>Escolha a voltagem da sua casa</small></p></div>
  <div class="ca-vs"><span>127 V</span><span>220 V</span><i></i></div>
  <dl><div><dt>Capacidade</dt><dd>32 L</dd></div><div><dt>Potência</dt><dd>1.400 W</dd></div><div class="ca-vd"><dt>Voltagem</dt><dd><span>127 V</span><span>220 V</span></dd></div><div class="ca-vq"><dt>Em estoque</dt><dd><span>18 unidades</span><span>4 unidades</span></dd></div></dl>
  <p class="ca-av">%s<span>Mesma ficha, estoque e preço por voltagem</span></p></div>''' % (ic('microwave'), ic('plug-zap'))

FASES = [('Fundação', 'A loja no ar com o catálogo certo', 'Layout sob medida, ficha técnica completa, voltagem como variação e integração com o ERP e as formas de pagamento da loja.', 'etapa-2-criar'),
         ('Expansão', 'A loja física vendendo junto', 'Retirada na loja, televendas e Loja WhatsApp usando o mesmo estoque, com crediário e seguro em todos os canais.', 'omni'),
         ('Crescimento', 'Mais sortimento e mais canais', 'Marketplaces, marcas parceiras e campanhas para aumentar o ticket de quem já compra com você.', 'marketplace')]
# ---------- quadros do dia a dia (padrão telas-demo, kit ui-) ----------
I_CK = ic('check')
_pr = [('lamp-floor', 'Luminária de piso', 'R$ 389,00'), ('microwave', 'Micro-ondas 32 L', 'R$ 749,00'), ('armchair', 'Poltrona', 'R$ 1.290,00')]
q_lst = """<div class="bt-ui ui cq-lst"><p class="ui-h"><b>Lista de casamento</b><small>Ana e Pedro · 12 de abril</small></p><p class="ui-pg"><u><u></u></u><span></span></p>
 <ul class="ui-ls">%s</ul></div>""" % ''.join('<li class="ui-rw"><i>%s</i><span><b>%s</b><small>%s</small></span><em class="ui-chip">Disponível</em></li>' % (ic(i), n, v) for i, n, v in _pr)
_fr = [('truck', 'Transportadora', '6 dias úteis', 'R$ 189,00'), ('store', 'Entrega da loja', 'Loja Centro · 2 dias úteis', 'R$ 89,00'), ('map-pin', 'Retire na loja', 'Pronto hoje', 'Grátis')]
q_frt = """<div class="bt-ui ui cq-frt"><p class="ui-h"><b>Frete e prazo</b><small>Geladeira frost free 375 L · 78 kg</small></p><p class="cq-cep">%s<b>CEP 13560-000</b></p>
 <ul class="ui-ls">%s</ul></div>""" % (ic('map-pin'), ''.join('<li class="ui-rw"><i>%s</i><span><b>%s</b><small>%s</small></span><strong>%s</strong></li>' % (ic(i), n, s, v) for i, n, s, v in _fr))
_kt = [('tv', 'Smart TV 55″', '2.799,00'), ('package', 'Suporte de parede', '149,00'), ('plug-zap', 'Cabo HDMI 2 m', '59,00')]
q_kit = """<div class="bt-ui ui cq-kit"><p class="ui-h"><b>Compre junto</b><small>Quem leva a TV também leva</small></p><ul class="ui-ls">%s</ul>
 <p class="ui-tt"><span>Total</span><s>R$ 3.007,00</s><b></b></p></div>""" % ''.join('<li class="ui-rw"><i>%s</i><span><b>%s</b></span><strong>R$ %s</strong></li>' % (ic(i), n, v) for i, n, v in _kt)
_tm = [('Carrinho montado', 'O vendedor escolhe com o cliente'), ('Link enviado no WhatsApp', 'O link leva direto ao pagamento'), ('Pagamento aprovado', 'Crediário · pedido #66270')]
q_tv = """<div class="bt-ui ui cq-tv"><p class="ui-h"><b>Carrinho do Sr. Jorge</b><small>Montado pela loja</small></p>
 <ul class="ui-ls"><li class="ui-rw"><i>%s</i><span><b>Lavadora 12 kg</b><small>127 V</small></span><strong>R$ 2.199,00</strong></li><li class="ui-rw"><i>%s</i><span><b>Seguro 12 meses</b></span><strong>R$ 179,00</strong></li></ul>
 <p class="ui-tt"><span>12x no crediário</span><b>R$ 198,17</b></p><div class="ui-ms">%s</div></div>""" % (ic('washing-machine'), ic('shield-check'), ''.join('<p><i>%s</i><span><b>%s</b><small>%s</small></span></p>' % (I_CK, x, y) for x, y in _tm))
_pd = [('#66271', 'Site', 'Smart TV 55″', '2.799,00'), ('#66272', 'Mercado Livre', 'Micro-ondas 32 L', '749,00'), ('#66273', 'Loja WhatsApp', 'Poltrona', '1.290,00')]
q_can = """<div class="bt-ui ui cq-can"><p class="ui-h"><b>Pedidos</b><small>Todos os canais no mesmo painel</small></p>
 <ul class="ui-ls">%s</ul></div>""" % ''.join('<li class="ui-rw" style="grid-template-columns:1fr auto"><span><b>%s · %s</b><small>%s</small></span><span style="text-align:right"><em class="ui-chip">%s</em><br><strong>R$ %s</strong></span></li>' % (n, pr, 'Pagamento aprovado', c, v) for n, c, pr, v in _pd)
q_avi = """<div class="bt-ui ui cq-avi"><ul><li class="ui-rw" style="background:none;padding:0"><i style="background:#f6f3ee;width:40px;height:40px">%s</i><span><b>Sofá 3 lugares</b><small>Linho cinza</small></span><em class="ui-chip al">Esgotado</em></li></ul>
 <p class="cq-cam">Seu e-mail</p><em class="ui-bt">Avise-me quando voltar</em><div class="ui-ms"><p><i>%s</i><span><b>O sofá voltou ao estoque</b><small>Aviso enviado para jorge@email.com</small></span></p></div></div>""" % (ic('sofa'), I_CK)
QUADROS = [('lst', 'Lista de casamento', 'Os convidados compram os presentes direto na loja dos noivos.', q_lst, ''),
           ('frt', 'Frete para produto grande', 'Transportadora, entrega da loja ou retirada, com prazo pelo CEP.', q_frt, ''),
           ('kit', 'Compre junto', 'A TV puxa o suporte e o cabo, com preço de kit.', q_kit, 'cor'),
           ('tv', 'Televendas', 'O vendedor monta o carrinho, com seguro e crediário, e envia o link.', q_tv, ''),
           ('can', 'Mercado Livre no mesmo painel', 'Os pedidos de todos os canais chegam na mesma fila.', q_can, ''),
           ('avi', 'Avise-me', 'O cliente deixa o contato e é avisado quando o produto volta.', q_avi, '')]
FAQ = [('Dá para vender no crediário pelo site?', 'Sim. O crediário aparece como forma de pagamento no checkout, ao lado de Pix e cartão. O cliente escolhe as parcelas e conclui o pedido sem ir à loja.'),
       ('Como funciona a venda de seguro junto com o produto?', 'O seguro aparece na página do produto e na sacola. O cliente escolhe o prazo e o seguro entra no mesmo pedido, sem uma compra separada.'),
       ('Como evitar erro de voltagem?', 'A voltagem é uma variação do produto, com preço e estoque próprios. O cliente escolhe 127 V ou 220 V antes de colocar na sacola.'),
       ('A loja física também usa o crediário do site?', 'Sim. Televendas, Loja WhatsApp e aplicativo usam o mesmo checkout, então as mesmas condições valem em todos os canais.'),
       ('A Convertize integra com o meu ERP?', 'As integrações fazem parte do projeto. No diagnóstico mapeamos os sistemas que você usa e definimos como conectá-los à loja.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-casa">
    <p class="cv-eyebrow">Casa, móveis e eletro</p>
    <h1 class="cv-h1" id="t-casa">Compra grande, com crediário e seguro no carrinho.</h1>
    <p class="cv-lg cv-muted">O cliente parcela no crediário da loja, protege o produto com o seguro e escolhe a voltagem certa sem sair do site. A Convertize cuida do layout, da plataforma e da implantação.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#recursos">Ver os recursos</a></div>
    <div class="ca-palco" aria-hidden="true">%(etiqueta)s<ol>%(vitrine)s</ol><i class="ca-chao"></i></div>
  </section>

  <section class="cv-sheet ca-cli" aria-label="Cliente">
    <img src="assets/logo-edmil.svg" alt="Lojas Edmil" width="132" height="55">
    <p>Na <b>Lojas Edmil</b>, o cliente compra no crediário e leva o seguro do produto no mesmo pedido, no site e na loja.</p>
  </section>

  <figure class="cv-sheet md-gente" style="--foco:50%% 30%%"><img src="assets/casa-editorial.webp" srcset="assets/casa-editorial-m.webp 1100w, assets/casa-editorial.webp 2400w" sizes="(min-width:1240px) 1200px, 100vw" alt="Casal sorrindo sentado no sofá da sala" width="2400" height="1600" loading="lazy"></figure>

  <section class="cv-sheet md-diz">
    <h2 class="cv-h2">Ninguém compra uma geladeira no impulso.</h2>
    <div><p>Eletro e móveis são compras grandes e planejadas. O cliente compara modelos, confere a voltagem e quer pagar do jeito que já paga na loja física, muitas vezes no crediário.</p><p>Quando o site oferece as mesmas condições do balcão, a venda não precisa esperar o cliente ir até a loja.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">O que vende eletro e móveis pela internet</h2><p class="cv-lg cv-muted">Condição de pagamento, proteção do produto e a escolha certa na primeira compra.</p></div>
    %(l1)s
    %(l2)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Comece pelo catálogo e leve o crediário para todos os canais da rede.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section dk fx fx-bento b t-casa" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia <span>de uma loja de casa e eletro.</span></h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  @@CONTATO@@
</main>
''' % dict(etiqueta=etiqueta, vitrine=vitrine,
    l1=linha('cred', 'Crediário da loja, direto no checkout', 'O cliente que compra no carnê na loja física encontra a mesma condição no site. Ele escolhe o crediário, vê o limite e as parcelas e fecha o pedido ali mesmo.', ['Crediário ao lado de Pix e cartão', 'Parcelas e vencimento à vista antes de pagar'], cred),
    l2=linha('seg', 'O seguro vai junto com o produto', 'Na hora de comprar a TV, o cliente já escolhe o seguro. A proteção entra no mesmo pedido e aumenta o ticket sem uma venda separada.', ['Seguro na página do produto e na sacola', 'Prazos e preços definidos pela loja'], seg, 'inv'),
    l3=linha('volt', 'A voltagem certa na primeira compra', 'Cada voltagem é uma variação do mesmo produto, com estoque e preço próprios. O cliente escolhe antes de colocar na sacola e a troca por erro diminui.', ['127 V e 220 V na mesma ficha', 'Ficha técnica completa e comparável'], volt),
    fases=fases(FASES), cap=quadros(QUADROS, 'Recursos para casa e eletro'), faq=perguntas(FAQ))

monta('casa', 'E-commerce para casa, móveis e eletro com crediário e seguro | Convertize',
      'Plataforma de e-commerce para lojas de eletrodomésticos e móveis: crediário no checkout, seguro junto com o produto, voltagem como variação e implantação completa.',
      corpo, FAQ, 'Vamos levar o crediário da sua loja para o site.', 'Um especialista da Convertize conversa com você sobre crediário, seguro e canais.')
