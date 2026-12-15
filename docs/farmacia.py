#!/usr/bin/env python3
"""Monta dist/farmacia.html. Uso: python3 docs/farmacia.py
(estilos em dist/segmento.css e farmacia.css; movimento em dist/segmento.js e farmacia.js)"""
from casca import *

# cartela de remédio: 2 x 4 comprimidos, um deles em laranja
def cartela(cls='fa-cx'):
    pil = ''.join('<rect class="%s" x="%d" y="%d" width="22" height="13" rx="6.5"/><path class="b" d="M%d %dh10"/>' % ('o' if (c, l) == (2, 1) else 'p', 13 + c * 25, 17 + l * 28, 19 + c * 25, 21 + l * 28) for l in range(2) for c in range(4))
    return '<svg class="%s" viewBox="0 0 120 84" aria-hidden="true"><rect class="f" x="4" y="6" width="112" height="72" rx="9"/><path class="d" d="M10 42h100M35 12v60M60 12v60M85 12v60"/>%s</svg>' % (cls, pil)
CAIXA = cartela()

# ---------- abertura: uma compra com PBM, no celular na mão, com avisos dos dois lados ----------
PASSOS = ['CPF', 'Consulta', 'Desconto', 'Compra']
I_ID, I_PIL, I_USR, I_TAG, I_BAG = ic('id-card'), ic('pill'), ic('user-plus'), ic('tag'), ic('shopping-bag')
I_LOJA = ic('loja')
MINI = '<p class="fa-mini">' + ''.join('<img src="assets/pbm/%s.png" alt="">' % n for n in ('interplayers', 'epharma', 'funcional')) + '<b>Zicard</b></p>'
# (lado, passo em que acende, ícone, título, texto, extra)
AVISOS = [('e', 1, I_ID, 'CPF informado', 'O cliente se identifica no produto', ''),
          ('e', 2, I_USR, 'CPF e EAN conferidos', 'O programa valida ainda no carrinho', ''),
          ('e', 3, I_TAG, 'Desconto de laboratório', 'Losartana 50 mg · −R$ 15,56', ''),
          ('d', 2, I_PIL, 'Programa consultado', 'Benefício ativo para este remédio', MINI),
          ('d', 4, I_BAG, 'Pedido #66212 confirmado', 'Pix · R$ 23,34 com o desconto', ''),
          ('d', 4, I_TAG, 'Economia na hora', 'R$ 23,34 em vez de R$ 38,90', '')]
avisos = ''.join('<div class="fa-av fa-%s%d" data-p="%d"><i>%s</i><span><b>%s</b><small>%s</small></span>%s</div>' % (l, k, p, i, t, s, x) for k, (l, p, i, t, s, x) in enumerate(AVISOS))
tela = '''<div class="fa-tl"><div class="fa-ui">
  <div class="fa-top"><b>9:41</b><i></i><span>%s</span></div>
  <div class="fa-hd"><span>%s</span><b>Sua Farmácia</b><span>%s</span></div>
  <div class="fa-pr">%s<small>Genérico · 30 comprimidos</small><b>Losartana potássica 50 mg</b></div>
  <div class="fa-op on"><p class="fa-ot"><i></i>Desconto de laboratório</p>
    <p class="fa-pc"><s>R$ 38,90</s><strong><span>R$ 38,90</span><span>R$ 23,34</span></strong><em>−R$ 15,56</em></p>
    <label>Digite seu CPF para ativar o desconto</label><div class="fa-cpf"><b></b><u></u></div>
    <p class="fa-st"><span>Desconto do programa do laboratório</span><span>Consultando o programa…</span><span>Benefício ativo para este CPF</span></p>
    <em class="fa-bt"><span>Comprar com desconto</span><span>Comprar com desconto</span></em></div>
  <div class="fa-op"><p class="fa-ot"><i></i>Oferta da loja</p><p class="fa-pc"><strong><span>R$ 38,90</span></strong></p></div>
  <div class="fa-ok"><i>%s</i><b>Pedido confirmado</b><small>Pix · R$ 23,34 · você economizou R$ 15,56</small></div>
  <i class="fa-dedo"></i>
</div></div>''' % (ic('signal'), ic('chevron-left'), ic('shopping-bag'), CAIXA, ic('check'))
palco = '''<div class="fa-palco" aria-hidden="true" data-sem-pausa><div class="fa-in">
  %s
  <div class="fa-mao"><img src="assets/celular-mao.webp" alt="" width="930" height="1260">%s</div>
  <ol class="fa-ps">%s</ol>
</div></div>''' % (avisos, tela, ''.join('<li>%s</li>' % x for x in PASSOS))
LOGOS = [('interplayers', 'Interplayers'), ('epharma', 'e-Pharma'), ('funcional', 'Funcional')]
# a Zicard ainda não tem arquivo de logo: entra como nome, e o Dermaclub aparece como programa que roda por ela
logos = ''.join('<li><img src="assets/pbm/%s.png" alt="%s" loading="lazy"></li>' % x for x in LOGOS) + '<li class="fa-zi"><b>Zicard</b><small>com <img src="assets/pbm/dermaclub.png" alt="Dermaclub" loading="lazy"></small></li>'

# ---------- recursos ----------
busca = '<div class="fa-bx"><div class="fa-q">%s<span></span><u></u></div><ul>%s</ul><p></p></div>' % (ic('search'), ('<li><i>%s</i><span></span><small></small></li>' % CAIXA) * 3)
RECEITA = '''<svg class="rp fa-rx" viewBox="0 0 160 200" aria-hidden="true"><path class="t" d="M22 10h116v180H22Z"/><path class="l" d="M36 30h40M36 40h28M106 26h18v18h-18ZM40 70l8 16m-8 0 8-16M40 70h7a5 5 0 0 1 0 10h-7"/>
<path class="l" d="M62 76h62M62 88h50M36 104h88M36 116h70M36 128h80"/><path class="l" d="M36 166c8-10 14 6 22-4s12 8 20-2"/><path class="l" d="M92 172h34"/>
<g class="selo"><circle class="o" cx="112" cy="154" r="17"/><path class="l" d="m104 154 6 6 11-12"/></g></svg>'''
rec = '%s<div class="fa-rc"><b>Pedido #66212</b><ol>%s</ol></div>' % (RECEITA, ''.join('<li><i>%s</i><p>%s<small>%s</small></p></li>' % (ic('check'), a, b) for a, b in [('Receita anexada', 'receita_medica.pdf'), ('Chegou com o pedido', 'O arquivo fica no pedido, no painel'), ('Conferida pela equipe', 'Antes de separar o pedido')]))
# receita manipulada: o pote enche de cápsulas enquanto o pedido passa pelas etapas
import random as _r
_r.seed(7)
_CAPS = [(30 + c * 19 + (9 if l % 2 else 0), 150 - l * 12, _r.choice([-24, -12, 0, 10, 22])) for l in range(4) for c in range(4 if l % 2 else 5)]
POTE = '''<svg class="rp fa-pote" viewBox="0 0 140 170" aria-hidden="true"><path class="t" d="M34 36h72v14H34Z"/><path class="l" d="M34 43h72"/>
<path class="t" d="M30 54a6 6 0 0 1 6-4h68a6 6 0 0 1 6 4l4 10v92a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V64Z"/>
%s
<path class="t" d="M40 62h60v32H40Z"/><path class="l" d="M48 72h28M48 80h44M48 87h34"/><g class="selo"><circle class="o" cx="90" cy="72" r="5"/></g></svg>''' % ''.join(
    '<rect class="cp%s" style="--d:%d" x="%d" y="%d" width="18" height="9" rx="4.5" transform="rotate(%d %d %d)"/>' % (' o' if k == 7 else '', k, x, y, a, x + 9, y + 4)
    for k, (x, y, a) in enumerate(_CAPS))
ETAPAS = ['Receita', 'Orçamento', 'Pagamento', 'Manipulação', 'Entrega']
MSG = [('Receita enviada', 'foto_receita.jpg · aguardando análise'), ('Orçamento pronto', 'Confira a fórmula e aprove pela loja'), ('Pagamento aprovado', 'Pix · a fórmula entra na fila'),
       ('Em manipulação', 'O farmacêutico prepara a sua fórmula'), ('Saiu para entrega', 'Também pode ser retirada na loja')]
manip = '''%s<div class="fa-mp"><ol class="fa-et">%s</ol>
  <div class="fa-msg">%s</div>
  <div class="fa-orc"><p><b>Melatonina 3 mg</b><small>60 cápsulas · fórmula manipulada</small></p><strong>R$ 64,90</strong><em><span>Aprovar orçamento</span><span>Orçamento aprovado</span></em></div></div>''' % (
    POTE, ''.join('<li><i></i>%s</li>' % e for e in ETAPAS), ''.join('<p><i>%s</i><span><b>%s</b><small>%s</small></span></p>' % (ic('check'), a, b) for a, b in MSG))
# televendas: o balconista monta o carrinho e manda o link de pagamento pelo WhatsApp
TV_IT = [('Losartana potássica 50 mg', '30 comprimidos', 'R$ 38,90'), ('Vitamina D3 2.000 UI', '60 cápsulas', 'R$ 29,90')]
TV_MSG = [('Carrinho montado', 'O balconista escolhe os itens com o cliente'), ('Link enviado no WhatsApp', 'O link leva direto ao pagamento'), ('Pagamento aprovado', 'Pix · pedido #66213 na fila de separação')]
tv = '<div class="fa-tv"><p class="fa-tvh"><b>Carrinho da Ana</b><small>Montado pela loja</small></p><ul>%s</ul><p class="fa-tvt"><span>Total</span><b>R$ 68,80</b></p><div class="fa-msg">%s</div></div>' % (
    ''.join('<li><i>%s</i><span><b>%s</b><small>%s</small></span><strong>%s</strong></li>' % (CAIXA, a, b, c) for a, b, c in TV_IT),
    ''.join('<p><i>%s</i><span><b>%s</b><small>%s</small></span></p>' % (ic('check'), a, b) for a, b in TV_MSG))

FASES = [('Fundação', 'A farmácia no ar do jeito certo', 'Catálogo com receita por SKU, busca tolerante a erro, PBM e gestão de pedidos. Uma base certa para crescer sem retrabalho.', 'etapa-2-criar'),
         ('Expansão', 'Lojas e online na mesma operação', 'Clique e Retire, envio pela loja mais próxima, estoque por loja atualizado pelo ERP e entrega própria por raio.', 'omni'),
         ('Crescimento', 'Dados para vender melhor', 'Recomendação por co-compra, cashback em vale, televendas e preço especial por grupo de clientes.', 'b2c')]
# ---------- quadros do dia a dia (cartões com demonstração) ----------
# receita: a página do produto pede a receita, o arquivo sobe e chega ao pedido no painel
q_rx = """<div class="fx-rx"><div class="bt-ui fx-pdp">
  <div class="fx-ph">%s<span>Venda sob prescrição</span></div>
  <b>Amoxicilina 500 mg</b><small>21 cápsulas · Genérico</small><strong>R$ 24,90</strong>
  <div class="fx-up"><i>%s</i><p class="a"><b>Anexar receita</b><small>Foto ou PDF, até 4 MB</small></p><p class="b"><b>receita_medica.pdf</b><u><u></u></u></p><em>%s</em></div>
  <em class="fx-buy">Adicionar à sacola</em></div>
 <div class="bt-ui fx-ord"><small>Painel · Pedido #66212</small><b>Aguardando conferência</b><b>Receita conferida</b>
  <p><i>%s</i><span>receita_medica.pdf<small>Anexada pelo cliente</small></span><i>%s</i></p>
  <ol><li>Amoxicilina 500 mg<span>1 un.</span></li></ol><em><span>Conferir receita</span><span>%s Liberado para separar</span></em></div></div>""" % (CAIXA, ic('upload', padrao=False), ic('check'), ic('file-text'), ic('download', padrao=False), ic('check'))
# retirada: mapa com as lojas que têm o produto, lista e aviso de pedido pronto
_lj = [('Loja Centro', 'Rua das Flores, 120', '1,2 km', 84, 46), ('Loja Jardins', 'Al. dos Ipês, 48', '3,4 km', 90, 70), ('Loja Vila Nova', 'Av. do Lago, 900', '5,8 km', 80, 90)]
_ruas = 'M0 70h520M0 170h520M0 250h520M90 0v320M210 0v320M330 0v320M440 0v320M0 20l520 250M130 320 420 0'
q_ret = """<div class="fx-ret"><div class="fx-map"><svg viewBox="0 0 520 320" preserveAspectRatio="xMidYMid slice"><path d="%s"/></svg><i class="fx-eu"></i>%s</div>
 <div class="bt-ui fx-lst"><p><i>%s</i><b>CEP 01310-100</b><small>3 lojas com Losartana 50 mg</small></p><ul>%s</ul></div>
 <div class="bt-ui fx-toast"><i>%s</i><span><b>Pedido pronto para retirada</b><small><u>Loja Centro</u> · pedido #66214</small></span></div></div>""" % (
    _ruas, ''.join('<i class="fx-pin" style="left:%d%%;top:%d%%">%s</i>' % (x, y, ic('map-pin', padrao=False)) for *_, x, y in _lj), ic('map-pin'),
    ''.join('<li><span><b>%s</b><small>%s</small></span><em>Tem o produto</em><u></u></li>' % (n, d) for n, e, d, *_ in _lj), ic('check'))
# estoque: saldo de cada loja com barra, e o registro do que o ERP acabou de mandar
_es = [('Loja Centro', 14, 30), ('Loja Jardins', 6, 30), ('Loja Vila Nova', 21, 30), ('Centro de distribuição', 180, 240)]
q_est = """<div class="fx-est"><div class="fx-log"><i>%s</i><span><small>ERP via API · <u>agora</u></small><b>Loja Centro 14 → 13</b></span></div>
 <div class="bt-ui"><p><b>Losartana potássica 50 mg</b><small>Saldo por unidade</small></p><ul>%s</ul></div></div>""" % (
    ic('refresh-cw', padrao=False), ''.join('<li data-m="%d"><span>%s</span><u><u style="width:%d%%"></u></u><b>%d</b></li>' % (m, n, q * 100 // m, q) for n, q, m in _es))
# entrega: o raio da loja no mapa, o entregador a caminho e as janelas do dia
_jn = [('Hoje', '14h–18h', 'R$ 9,90', 3), ('Hoje', '18h–21h', 'R$ 12,90', 5), ('Amanhã', '8h–12h', 'R$ 7,90', 8)]
_rota = 'M150 150C190 150 180 96 222 92S258 62 276 58'
q_ent = """<div class="fx-ent"><div class="fx-raio"><div class="fx-geo"><svg viewBox="0 0 300 220"><circle cx="150" cy="150" r="150"/><circle cx="150" cy="150" r="96"/><circle cx="150" cy="150" r="44"/><path d="%s"/></svg>
  <i class="fx-lj">%s</i><i class="fx-casa">%s</i><i class="fx-moto" style="offset-path:path('%s')">%s</i></div><span>Raio de 6 km</span></div>
 <div class="bt-ui"><p><b>Receba em casa</b><small>Sai da Loja Centro · 2,1 km</small></p><ul>%s</ul></div></div>""" % (
    _rota, ic('loja'), ic('house', padrao=False), _rota, ic('bike', padrao=False),
    ''.join('<li><b>%s</b><small>%s</small><strong>%s</strong><em data-v="%d">%d vagas</em></li>' % (d, h, v, n, n) for d, h, v, n in _jn))
# cashback: o vale cresce a cada pedido entregue
_cb = [('Pedido #66213', 'R$ 68,80 · entregue', '3,44'), ('Pedido #66198', 'R$ 104,40 · entregue', '5,22'), ('Pedido #66170', 'R$ 42,00 · entregue', '2,10')]
q_cb = """<div class="fx-cb"><div class="fx-vale"><small>Saldo em vale</small><b>R$ <span>0,00</span></b><p>%s<span>Ana · Sua Farmácia</span></p></div>
 <ul class="bt-ui">%s</ul></div>""" % (ic('wallet'), ''.join('<li data-v="%s"><span><b>%s</b><small>%s</small></span><em>+R$ %s</em></li>' % (v, a, b, v) for a, b, v in _cb))
_gr = [('Cliente sem grupo', '38,90', 'Bruno', 'sem grupo'), ('Convênio Empresa Azul', '31,90', 'Ana', 'Convênio Empresa Azul'), ('Funcionários da rede', '29,90', 'Carla', 'Funcionários da rede')]
q_grp = '<div class="bt-ui fx-grp"><p><b>Losartana potássica 50 mg</b><small>Preço por grupo de clientes</small></p><ul>%s</ul><p><i>A</i><span><u>Ana</u> entra e vê</span><b>R$ 31,90</b></p></div>' % ''.join(
    '<li data-n="%s"><span>%s</span><b>R$ %s</b></li>' % (n, g, v) for g, v, n, _ in _gr)
QUADROS = [('rx', 'Receita por SKU', 'Você escolhe quais produtos exigem receita, e o arquivo chega anexado ao pedido.', q_rx, ''),
           ('ret', 'Retire na loja', 'O cliente escolhe a unidade entre as que têm o produto.', q_ret, ''),
           ('est', 'Estoque por loja', 'O saldo de cada unidade é atualizado pelo seu ERP via API.', q_est, 'cor'),
           ('ent', 'Entrega própria', 'Por raio, bairro ou faixa de CEP, com janela agendada e limite por dia.', q_ent, ''),
           ('cb', 'Cashback', 'Um percentual de cada produto volta como vale para a próxima compra.', q_cb, ''),
           ('grp', 'Preço por grupo', 'Preço especial para convênios e outros grupos de clientes.', q_grp, '')]
FAQ = [('O que é PBM?', 'PBM é o Programa de Benefício em Medicamentos. A indústria subsidia parte do preço para o paciente pagar menos e manter o tratamento.'),
       ('Quais PBMs estão integrados?', 'São 4 PBMs integrados ao carrinho: Interplayers, e-Pharma, Funcional e Zicard (com Dermaclub). A adesão a cada programa é feita entre a sua farmácia e o parceiro. Para convênio de empresa, use preço especial por grupo de clientes.'),
       ('Quando o desconto é aplicado?', 'No carrinho, antes do pagamento. O programa valida o CPF e o EAN do produto, a autorização sai com o pedido, a captura com a nota fiscal e o estorno no cancelamento.'),
       ('O desconto do PBM vale no balcão?', 'Não. O desconto funciona no site e em qualquer frente conectada pela API da loja. No balcão, a venda segue pelo sistema da sua loja física.'),
       ('O cliente consegue enviar a receita pelo site?', 'Sim. Ele anexa a foto ou o PDF da receita no produto ou no carrinho. O arquivo chega junto com o pedido no painel, e a sua equipe confere antes de separar.'),
       ('O cliente pode enviar receita para manipulação?', 'Pode. Ele envia a foto da receita pela loja, a farmácia analisa e responde com o orçamento, e o cliente aprova e paga sem sair do site. Depois acompanha a fórmula até a entrega ou a retirada.'),
       ('A plataforma segue as regras da Anvisa?', 'A plataforma dá as ferramentas: receita obrigatória por SKU, arquivo da receita anexado ao pedido e tarja como especificação do produto. A conformidade com a Anvisa (farmacêutico responsável, retenção de receita, AFE) é da farmácia, e a gente configura a loja de acordo com ela.'),
       ('A busca encontra pelo princípio ativo?', 'Encontra quando ele está cadastrado no produto, nas palavras-chave ou como filtro. A busca lê nome, marca, categoria e palavras-chave e tolera erro de digitação.'),
       ('Integra com o meu ERP?', 'Integra pela API: o estoque e o preço de cada loja chegam do seu ERP. As integrações nativas são Bling, Linx Microvix (produtos) e Millennium.'),
       ('Por que a Convertize e não outra plataforma?', 'PBM, envio pela loja mais próxima e televendas vêm da própria plataforma, e um time dedicado cuida da sua loja do projeto ao go-live.'),
       ('Consigo migrar sem perder o Google?', 'Trazemos catálogo, clientes e saldo de fidelidade (como vale) e redirecionamos as URLs antigas para não perder posições no Google.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-farmacia">
    <p class="cv-eyebrow">Farmácias e drogarias</p>
    <h1 class="cv-h1" id="t-farmacia">O e-commerce da sua rede de farmácias, entregando da loja mais próxima.</h1>
    <p class="cv-lg cv-muted">Desconto PBM validado pelo CPF no carrinho, receita anexada ao pedido, Clique e Retire e entrega própria a partir de cada loja. Tecnologia própria e time dedicado, do projeto ao go-live.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#pbm">Ver como o PBM funciona</a></div>
    %(palco)s
    <p class="fa-nota">Exemplo ilustrativo, com preços e pedido fictícios.</p>
  </section>

  <section class="cv-sheet md-diz fa-omni" aria-labelledby="t-omni">
    <div><p class="cv-eyebrow">Omnichannel para redes</p><h2 class="cv-h2" id="t-omni">Cada loja da rede vira estoque, ponto de retirada e balcão online.</h2></div>
    <div><p>O cliente compra no site e o pedido sai da loja mais próxima que tem o produto, calculada pela distância do CEP. Se ele preferir, retira na loja que escolher. O estoque de cada unidade é atualizado pelo seu ERP via API, e o balconista vende pelo site quando o cliente chama no WhatsApp.</p>
      <ul>%(omni)s</ul></div>
  </section>

  <section class="cv-sheet fa-lg" aria-labelledby="t-logos">
    <h2 id="t-logos">4 PBMs integrados ao carrinho</h2>
    <ul>%(logos)s</ul>
  </section>

  <section class="cv-sheet md-diz" id="pbm">
    <h2 class="cv-h2">Quando o remédio pesa, o tratamento para.</h2>
    <div><p>Hipertensão, diabetes e colesterol pedem o mesmo remédio por anos. Quando o preço aperta, o paciente espaça a dose ou deixa de comprar, e a farmácia perde uma venda que era certa todo mês.</p><p>Com o PBM, o desconto do laboratório é validado pelo CPF no carrinho, antes do pagamento. O cliente paga menos, continua o tratamento e volta para comprar de novo.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">O que uma farmácia digital precisa resolver</h2><p class="cv-lg cv-muted">Encontrar o remédio, receber a receita e vender também pelo balcão.</p></div>
    %(l1)s
    %(l2)s
    %(l4)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Comece com uma base certa e cresça no ritmo da sua rede.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section dk fx fx-onda t-farmacia" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia <span>de uma rede de farmácias.</span></h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  @@CONTATO@@
</main>
''' % dict(palco=palco, logos=logos, omni=''.join('<li>%s%s</li>' % (marca, x) for x in ['Pedido sai da loja mais próxima com estoque, sem passar pelo CD.', 'Entrega própria por raio ou bairro, com janela agendada e limite por dia.', 'Balconista monta o carrinho e envia o link de pagamento.']),
    l1=linha('busca', 'O remédio certo, do jeito que o cliente procura', 'Por nome, marca ou princípio ativo cadastrado no produto, e mesmo com erro de digitação. O cliente chega ao remédio certo sem saber escrever o nome direito.', ['Nome, marca e princípio ativo cadastrado', 'Tolera erro de digitação'], busca),
    l2=linha('receita', 'Receita anexada ao pedido', 'O cliente tira foto da receita e anexa no produto ou no carrinho. Você pode exigir a receita SKU a SKU, e ela chega anexada ao pedido no painel para a sua equipe conferir antes de separar.', ['Receita exigida produto a produto', 'Arquivo no pedido, no painel da loja'], rec, 'inv'),
    l4=linha('manip', 'Receita manipulada, do envio à entrega', 'O cliente envia a foto da receita pela loja, a farmácia responde com o orçamento e ele aprova e paga ali mesmo. Depois é só acompanhar a fórmula até a entrega.', ['Orçamento enviado pela própria loja', 'Cada etapa avisada ao cliente'], manip),
    l3=linha('tv', 'O cliente chama no WhatsApp, o balconista fecha a venda', 'O atendente entra como cliente, monta o carrinho com o preço permitido e envia o link que leva direto ao pagamento.', ['Carrinho montado pela loja', 'Link de pagamento pelo WhatsApp'], tv, 'inv'),
    fases=fases(FASES), cap=quadros(QUADROS, 'Recursos para farmácia'), faq=perguntas(FAQ))

monta('farmacia', 'Plataforma de e-commerce para farmácia com PBM | Convertize',
      'E-commerce para redes de farmácia: desconto PBM no carrinho, a loja mais próxima entregando, Clique e Retire, receita anexada ao pedido e televendas. Fale com um especialista.',
      corpo, FAQ, 'Vamos colocar a sua rede para vender pelo site?', 'Conte quantas lojas você tem e qual ERP usa. Mostramos o PBM, a retirada e a entrega pela loja mais próxima funcionando.')
