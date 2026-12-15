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
SVG = lambda d: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % d
I_ID = SVG('<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.7-1.6 1.9-2.3 3.2-2.3s2.5.7 3.2 2.3M14.5 10h4M14.5 13.5h3"/>')
I_PIL = SVG('<path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7Z"/><path d="m7 10 7 7"/>')
I_USR = SVG('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5M17.5 4.5v4M15.5 6.5h4"/>')
I_TAG = SVG('<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.7 7.7a1 1 0 0 1-1.4 0Z"/><circle cx="8" cy="8" r="1.4"/>')
I_BAG = SVG('<path d="M5 8h14l1 13H4zM9 8V7a3 3 0 0 1 6 0v1"/><path d="m9.5 14.5 1.8 1.8 3.4-3.6"/>')
I_LOJA = ic('loja')
MINI = '<p class="fa-mini">' + ''.join('<img src="assets/pbm/%s.png" alt="">' % n for n in ('interplayers', 'epharma', 'funcional', 'dermaclub')) + '</p>'
# (lado, passo em que acende, ícone, título, texto, extra)
AVISOS = [('e', 1, I_ID, 'CPF informado', 'O cliente se identifica no produto', ''),
          ('e', 2, I_USR, 'Primeira vez no programa?', 'O cadastro é feito ali mesmo', ''),
          ('e', 3, I_TAG, 'Desconto de laboratório', 'Losartana 50 mg · −R$ 15,56', ''),
          ('d', 2, I_PIL, 'Programa consultado', 'Benefício ativo para este remédio', MINI),
          ('d', 4, I_BAG, 'Pedido #66212 confirmado', 'Pix · R$ 23,34 com o desconto', ''),
          ('d', 4, I_TAG, 'Economia na hora', 'R$ 23,34 em vez de R$ 38,90', '')]
avisos = ''.join('<div class="fa-av fa-%s%d" data-p="%d"><i>%s</i><span><b>%s</b><small>%s</small></span>%s</div>' % (l, k, p, i, t, s, x) for k, (l, p, i, t, s, x) in enumerate(AVISOS))
tela = '''<div class="fa-tl"><div class="fa-ui">
  <div class="fa-top"><b>9:41</b><i></i><span>%s</span></div>
  <div class="fa-hd"><span>‹</span><b>Sua Farmácia</b><span>%s</span></div>
  <div class="fa-pr">%s<small>Genérico · 30 comprimidos</small><b>Losartana potássica 50 mg</b></div>
  <div class="fa-op on"><p class="fa-ot"><i></i>Desconto de laboratório</p>
    <p class="fa-pc"><s>R$ 38,90</s><strong><span>R$ 38,90</span><span>R$ 23,34</span></strong><em>−R$ 15,56</em></p>
    <label>Digite seu CPF para ativar o desconto</label><div class="fa-cpf"><b></b><u></u></div>
    <p class="fa-st"><span>Desconto do programa do laboratório</span><span>Consultando o programa…</span><span>Benefício ativo para este CPF</span></p>
    <em class="fa-bt"><span>Comprar com desconto</span><span>Comprar com desconto</span></em></div>
  <div class="fa-op"><p class="fa-ot"><i></i>Oferta da loja</p><p class="fa-pc"><strong><span>R$ 38,90</span></strong></p></div>
  <div class="fa-ok"><i>%s</i><b>Pedido confirmado</b><small>Pix · R$ 23,34 · você economizou R$ 15,56</small></div>
  <i class="fa-dedo"></i>
</div></div>''' % (SVG('<path d="M2 20h2M7 20v-4M12 20v-8M17 20V8M22 20V4"/>'), SVG('<path d="M5 8h14l1 13H4zM9 8V7a3 3 0 0 1 6 0v1"/>'), CAIXA, ic('check'))
palco = '''<div class="fa-palco" aria-hidden="true" data-sem-pausa><div class="fa-in">
  %s
  <div class="fa-mao"><img src="assets/celular-mao.webp" alt="" width="930" height="1260">%s</div>
  <ol class="fa-ps">%s</ol>
</div></div>''' % (avisos, tela, ''.join('<li>%s</li>' % x for x in PASSOS))
LOGOS = [('interplayers', 'Interplayers'), ('epharma', 'ePharma'), ('funcional', 'Funcional Card'), ('dermaclub', 'Dermaclub')]
logos = ''.join('<li><img src="assets/pbm/%s.png" alt="%s" loading="lazy"></li>' % x for x in LOGOS)

# ---------- recursos ----------
busca = '<div class="fa-bx"><div class="fa-q">%s<span></span><u></u></div><ul>%s</ul><p></p></div>' % (ic('lupa') if 'lupa' in IC else '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>', ('<li><i>%s</i><span></span><small></small></li>' % CAIXA) * 3)
RECEITA = '''<svg class="rp fa-rx" viewBox="0 0 160 200" aria-hidden="true"><path class="t" d="M22 10h116v180H22Z"/><path class="l" d="M36 30h40M36 40h28M106 26h18v18h-18ZM40 70l8 16m-8 0 8-16M40 70h7a5 5 0 0 1 0 10h-7"/>
<path class="l" d="M62 76h62M62 88h50M36 104h88M36 116h70M36 128h80"/><path class="l" d="M36 166c8-10 14 6 22-4s12 8 20-2"/><path class="l" d="M92 172h34"/>
<g class="selo"><circle class="o" cx="112" cy="154" r="17"/><path class="l" d="m104 154 6 6 11-12"/></g></svg>'''
rec = '%s<div class="fa-rc"><b>Pedido #66212</b><ol>%s</ol></div>' % (RECEITA, ''.join('<li><i>%s</i><p>%s<small>%s</small></p></li>' % (ic('check'), a, b) for a, b in [('Receita anexada', 'receita_medica.pdf'), ('Análise do farmacêutico', 'Conferência de CRM, data e dosagem'), ('Receita validada', 'Pedido liberado para separação')]))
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
uso = '<div class="fa-uso"><b>Losartana potássica 50 mg</b><small>Uso contínuo · envio a cada 30 dias</small><ol>%s</ol><p></p><div><span>15 dias</span><span class="on">30 dias</span><span>60 dias</span></div></div>' % ('<li></li>' * 30)

FASES = [('Fundação', 'A farmácia no ar do jeito certo', 'Catálogo com validade e lote, busca por princípio ativo, receita digital e PBM no checkout desde o primeiro dia.', 'etapa-2-criar'),
         ('Expansão', 'Lojas e online na mesma operação', 'Retirada na loja, envio a partir da unidade mais próxima, estoque unificado e assinaturas de uso contínuo.', 'omni'),
         ('Crescimento', 'Dados para vender melhor', 'Recomendação pelo histórico, fidelidade, campanhas e o benefício certo aplicado automaticamente em cada canal.', 'b2c')]
CAP = [('barcode', 'Validade e lote', 'Controle de prazo e lote por unidade, para nunca vender um item vencido ou indisponível.'),
       ('store', 'Retire na loja', 'O cliente compra de casa e retira na farmácia mais perto, no dia e horário que escolher.'),
       ('inventory-management', 'Estoque unificado', 'Lojas e e-commerce enxergam o mesmo saldo, e o pedido sai do ponto mais eficiente.'),
       ('mobile', 'Aplicativo próprio', 'Mesmo catálogo, estoque e checkout do site, com aviso na hora da recompra.'),
       ('chat', 'Loja WhatsApp', 'O cliente pede pela conversa e acompanha cada etapa do pedido por lá.'),
       ('security', 'Dados de saúde protegidos', 'Receitas e dados sensíveis tratados conforme a LGPD, com acesso controlado.')]
FAQ = [('O que é PBM?', 'PBM é o Programa de Benefício em Medicamentos. A indústria, ou uma empresa para os seus funcionários, subsidia parte do preço para o paciente pagar menos e manter o tratamento.'),
       ('Quando o desconto é aplicado?', 'Na hora da compra. O cliente informa o CPF na página do produto ou no carrinho, o programa confirma o benefício e o preço já aparece com o desconto antes do pagamento.'),
       ('Quais PBMs estão integrados?', 'Interplayers, ePharma, Funcional Card e Dermaclub. A adesão a cada programa é feita entre a sua farmácia e o parceiro, e a Convertize orienta o caminho.'),
       ('O desconto vale no app e no balcão?', 'Sim. A consulta acontece onde o pedido é montado, então a mesma condição vale no site, no aplicativo e na loja física.'),
       ('O cliente consegue enviar a receita pelo site?', 'Sim. Ele anexa a foto ou o PDF da receita no checkout, e o farmacêutico responsável valida antes de liberar o pedido.'),
       ('O cliente pode enviar receita para manipulação?', 'Pode. Ele envia a foto da receita pela loja, a farmácia analisa e responde com o orçamento, e o cliente aprova e paga sem sair do site. Depois acompanha a fórmula até a entrega ou a retirada.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-farmacia">
    <p class="cv-eyebrow">Farmácias e drogarias</p>
    <h1 class="cv-h1" id="t-farmacia">O desconto do PBM aplicado direto no carrinho.</h1>
    <p class="cv-lg cv-muted">Programas de benefício integrados ao site, ao aplicativo e ao balcão, com busca por princípio ativo, receita digital e recompra de uso contínuo. A Convertize cuida do layout, da plataforma e da implantação.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#pbm">Como funciona o PBM</a></div>
    %(palco)s
  </section>

  <section class="cv-sheet fa-lg" aria-labelledby="t-logos">
    <h2 id="t-logos">Programas de benefício integrados à Convertize</h2>
    <ul>%(logos)s</ul>
  </section>

  <section class="cv-sheet md-diz" id="pbm">
    <h2 class="cv-h2">Quando o remédio pesa, o tratamento para.</h2>
    <div><p>Hipertensão, diabetes e colesterol pedem o mesmo remédio por anos. Quando o preço aperta, o paciente espaça a dose ou deixa de comprar, e a farmácia perde uma venda que era certa todo mês.</p><p>Com o PBM, o desconto do laboratório entra na hora da compra, só com o CPF. O cliente paga menos, continua o tratamento e volta para comprar de novo.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">O que uma farmácia digital precisa resolver</h2><p class="cv-lg cv-muted">Encontrar o remédio, seguir as regras e garantir a próxima compra.</p></div>
    %(l1)s
    %(l2)s
    %(l4)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Comece com uma base dentro das regras e cresça no ritmo da sua rede.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia de uma farmácia</h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  @@CONTATO@@
</main>
''' % dict(palco=palco, logos=logos,
    l1=linha('busca', 'O remédio certo, do jeito que o cliente procura', 'Pelo nome, pela marca, pelo princípio ativo, pelo sintoma ou com erro de digitação. A busca entende o que o cliente quis dizer.', ['Princípio ativo, marca e sinônimo', 'Correção de erros de digitação'], busca),
    l2=linha('receita', 'Receita digital, dentro das regras', 'O cliente anexa a receita no checkout e o farmacêutico responsável valida antes do envio. O processo continua seguro, só que sem papel no balcão.', ['Validação pelo farmacêutico responsável', 'Retenção de receita na retirada'], rec, 'inv'),
    l4=linha('manip', 'Receita manipulada, do envio à entrega', 'O cliente envia a foto da receita pela loja, a farmácia responde com o orçamento e ele aprova e paga ali mesmo. Depois é só acompanhar a fórmula até a entrega.', ['Orçamento enviado pela própria loja', 'Cada etapa avisada ao cliente'], manip),
    l3=linha('uso', 'Uso contínuo comprado no automático', 'Quem toma o mesmo remédio todo mês escolhe a frequência uma vez. A reposição sai sozinha e o tratamento não fica sem remédio.', ['Frequência de 7 a 90 dias', 'Desconto fixo para assinantes'], uso, 'inv'),
    fases=fases(FASES), cap=capacidades(CAP), faq=perguntas(FAQ))

monta('farmacia', 'E-commerce para farmácias com PBM integrado | Convertize',
      'Plataforma de e-commerce para farmácias e drogarias com PBM no carrinho (Interplayers, ePharma, Funcional Card e Dermaclub), receita digital, busca por princípio ativo e recompra.',
      corpo, FAQ, 'Vamos colocar o PBM no seu checkout.', 'Um especialista da Convertize conversa com você sobre PBM, receita e retirada na loja.')
