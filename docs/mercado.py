#!/usr/bin/env python3
"""Monta dist/mercado.html. Uso: python3 docs/mercado.py
(estilos em dist/segmento.css e mercado.css; movimento em dist/segmento.js e mercado.js)"""
from casca import *

# ---------- a compra da semana: os itens caem na cesta, um de cada vez ----------
# ícones do Lucide (ISC), redesenhados em linha de 0,7px
IT = {
 'leite': '<path d="M8 2h8"/> <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"/> <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/>',
 'pao': '<path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487"/> <path d="M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132"/> <path d="M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42"/> <path d="M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14"/> <path d="M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676"/>',
 'laranja': '<path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"/> <path d="M19.65 15.66A8 8 0 0 1 8.35 4.34"/> <path d="m14 10-5.5 5.5"/> <path d="M14 17.85V10H6.15"/>',
 'arroz': '<path d="M2 22 16 8"/> <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"/> <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"/> <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"/> <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4"/> <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/> <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/> <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0"/>',
 'cafe': '<path d="M10 2v2"/> <path d="M14 2v2"/> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/> <path d="M6 2v2"/>',
 'ovos': '<path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"/>',
 'banana': '<path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5"/> <path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11"/>',
 'suco': '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/> <path d="M5 8h14"/> <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/> <path d="m12 8 1-6h2"/>',
}
item = lambda n: '<svg class="rp me-ic" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % IT[n]
COMPRA = [('leite', 'Leite integral 1 L', 5.49, -96, 6, 1), ('pao', 'Croissant', 9.90, -50, -8, .72), ('laranja', 'Laranja pera · 1 kg', 6.98, -8, 4, .5), ('arroz', 'Trigo em grão 1 kg', 27.90, 38, -6, .96),
          ('cafe', 'Café torrado 500 g', 18.90, 92, 8, .64), ('ovos', 'Ovos brancos · 12 un.', 12.90, -74, -4, .44), ('banana', 'Banana prata · 1 kg', 6.49, 14, 12, .84), ('suco', 'Suco integral 1 L', 11.90, 64, -10, .8)]
cesta_itens = ''.join('<li class="%s" style="--i:%d;--c:%d;--r:%d;--ox:%dpx;--rz:%ddeg;--s:%s" data-n="%s" data-v="%.2f">%s</li>' % ('lar' if n == 'laranja' else '', k, k % 4, k // 4, ox, rz, s, t, v, item(n)) for k, (n, t, v, ox, rz, s) in enumerate(COMPRA))
# cesta do Lucide (shopping-basket): alças atrás dos itens, corpo na frente
CESTA_FUNDO = '<svg class="me-cf me-ic" viewBox="2 3 20 18" aria-hidden="true"><path d="m19 11-4-7"/><path d="m5 11 4-7"/></svg>'
CESTA_FRENTE = '<svg class="me-cv me-ic" viewBox="2 3 20 18" aria-hidden="true"><path class="c" d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M2 11h20"/><path d="m15 11-1 9"/><path d="m9 11 1 9"/><path d="M4.5 15.5h15"/></svg>'

# ---------- recursos ----------
subs = '''<div class="me-ped"><header><b>Pedido #66231</b><small>Em separação · Loja Centro</small></header><ul>
  <li><i>%(ok)s</i><span>Arroz agulhinha 5 kg</span><b>R$ 27,90</b></li>
  <li class="me-falta"><i>%(ok)s</i><span>Leite integral 1 L<small>Em falta nesta loja</small></span><b>R$ 5,49</b></li>
  <li class="me-sug"><i>%(ok)s</i><span>Leite integral 2 L<small>Mesma marca · sugestão da loja</small></span><b>R$ 8,69</b></li>
  <li><i>%(ok)s</i><span>Café torrado 500 g</span><b>R$ 18,90</b></li></ul>
  <p class="me-ap"><span>Aguardando o cliente</span><span>Cliente aprovou a troca</span></p>
  <footer><span>Total</span><strong><span>R$ 214,30</span><span>R$ 217,50</span></strong></footer></div>''' % {'ok': ic('check')}
SLOTS = [('Hoje', '18h–20h', 6), ('Hoje', '20h–22h', 2), ('Amanhã', '08h–10h', 9), ('Amanhã', '10h–12h', 7)]
janela = '''<div class="me-jn"><div class="me-tg"><span>Receber em casa</span><span>Retirar na loja</span><i></i></div>
  <div class="me-mod"><div class="me-sl">%s</div>
  <div class="me-rt"><i>%s</i><p><b>Loja Centro · 2,3 km</b><small>Pedido pronto em 1h, sem custo</small></p></div></div>
  <p class="me-orig">%s Sai da loja mais perto do CEP, com o estoque dela</p></div>''' % (''.join('<span data-v="%d"><small>%s</small><b>%s</b><em>%d vagas</em></span>' % (v, d, h, v) for d, h, v in SLOTS), ic('loja'), ic('loja'))
MINI = ['leite', 'arroz', 'cafe', 'laranja', 'ovos', 'pao']
lista = '''<div class="me-ls"><p class="me-lh"><b>Compra da semana</b><small>32 itens · última compra em 12/12</small></p>
  <ul>%s<li class="mais">+26</li></ul>
  <em class="me-rep"><span>Repetir pedido</span><span>Na sacola</span></em>
  <div class="me-sac"><span>Sacola</span><b><span class="me-n">0</span> itens</b><strong>R$ 428,90</strong><small>Entrega quinta, 18h–20h</small></div><i class="me-dedo"></i></div>''' % ''.join('<li class="%s">%s</li>' % ('lar' if n == 'laranja' else '', item(n)) for n in MINI)

FASES = [('Fundação', 'O mercado no ar do jeito certo', 'Busca que entende como o cliente pede, gestão de pedidos e integração com o ERP. A base para crescer sem retrabalho.', 'etapa-2-criar'),
         ('Expansão', 'Lojas e online na mesma operação', 'Entrega e retirada integradas, estoque unificado, envio a partir da loja e a recompra rodando no automático.', 'omni'),
         ('Crescimento', 'Dados para vender mais', 'Recomendação pelo histórico, fidelidade e campanhas na sua própria mídia para aumentar a frequência de quem já compra.', 'b2c')]
CAP = [('search', 'Busca que entende o cliente', 'Reconhece marca, medida, sinônimo e erro de digitação e leva direto ao produto certo.'),
       ('barcode', 'Validade e lote', 'Controle de prazo e lote por unidade, para não vender item vencido ou indisponível.'),
       ('inventory-management', 'Estoque unificado', 'Lojas e e-commerce enxergam o mesmo saldo, com menos ruptura e menos venda perdida.'),
       ('mobile', 'Aplicativo próprio', 'Mesmo catálogo, estoque e checkout do site, com aviso na hora da recompra.'),
       ('chat', 'Loja WhatsApp', 'O cliente faz a compra pela conversa e acompanha o pedido por lá.'),
       ('phone', 'Televendas', 'A equipe monta o pedido por telefone ou mensagem, no mesmo estoque e no mesmo checkout.')]
FAQ = [('A busca entende marca e medida?', 'Sim. A busca reconhece nome de marca, medida, sinônimos e erros de digitação comuns e leva o cliente ao produto certo.'),
       ('O que acontece quando um item está em falta?', 'A loja define as regras de substituição. Na separação, o item em falta pode ser trocado por uma sugestão, e o cliente aprova a troca antes de o pedido sair.'),
       ('Como funciona a retirada na loja?', 'O cliente compra pelo site ou pelo aplicativo e retira no mercado mais perto. Cada loja tem o próprio saldo, então só é oferecida a retirada do que a unidade tem.'),
       ('Como funciona a recompra automática?', 'O cliente escolhe a frequência, ganha um desconto fixo de assinante e recebe a reposição no automático. Ele pode ajustar os itens ou pausar quando quiser.'),
       ('Consigo migrar de outra plataforma sem perder histórico de clientes?', 'Sim. Migramos catálogo, clientes, histórico de compra e programa de fidelidade, com cuidado para não perder posições no Google durante a transição.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-mercado">
    <p class="cv-eyebrow">Supermercados e conveniência</p>
    <h1 class="cv-h1" id="t-mercado">A compra da semana, sem recomeçar do zero.</h1>
    <p class="cv-lg cv-muted">Lista de sempre em um toque, troca de item em falta aprovada pelo cliente e entrega ou retirada na loja mais perto. A Convertize cuida do layout, da plataforma e da implantação.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#recursos">Ver os recursos</a></div>
    <div class="me-palco" aria-hidden="true"><ol>%(cesta)s</ol><div class="me-cesta">%(fundo)s%(frente)s</div><p><b></b><span></span><span></span></p></div>
  </section>

  <section class="cv-sheet md-diz">
    <h2 class="cv-h2">Mercado se compra toda semana.</h2>
    <div><p>A compra é grande, cheia de perecível e quase sempre a mesma. O que falta na prateleira precisa de uma troca rápida, e o cliente quer receber no horário certo ou buscar na loja do bairro.</p><p>Quando a plataforma resolve a repetição, a loja física e o online passam a vender juntos.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">O que uma operação de mercado precisa resolver</h2><p class="cv-lg cv-muted">Do item que acabou na gôndola à compra que se repete toda quinta.</p></div>
    %(l1)s
    %(l2)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Comece com a base e una as lojas ao online no ritmo da sua rede.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia de um mercado</h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  @@CONTATO@@
</main>
''' % dict(cesta=cesta_itens, fundo=CESTA_FUNDO, frente=CESTA_FRENTE,
    l1=linha('subs', 'Faltou na gôndola? A troca é combinada', 'A loja define as regras de substituição. Na separação, o item em falta recebe uma sugestão, o cliente aprova e o total é recalculado antes de o pedido sair.', ['Regras de substituição por produto', 'Aprovação do cliente antes do envio'], subs),
    l2=linha('janela', 'Na casa do cliente ou no balcão da loja', 'O pedido sai da unidade mais perto, com o estoque dela. O cliente escolhe a janela de entrega ou passa para retirar quando estiver pronto.', ['Janelas de entrega com vagas por horário', 'Retirada na loja mais perto'], janela, 'inv'),
    l3=linha('lista', 'A lista de sempre, em um toque', 'Quem compra as mesmas coisas toda semana não precisa montar o carrinho de novo. A última compra volta inteira para a sacola, pronta para ajustar.', ['Repetir pedido com um toque', 'Recompra automática na frequência escolhida'], lista),
    fases=fases(FASES), cap=capacidades(CAP), faq=perguntas(FAQ))

monta('mercado', 'E-commerce para supermercados: recompra, substituição e retirada | Convertize',
      'Plataforma de e-commerce para supermercados e lojas de conveniência. Lista de sempre, substituição de item em falta, entrega por janela e retirada na loja, com implantação completa.',
      corpo, FAQ, 'Vamos levar o seu mercado para o digital.', 'Um especialista da Convertize conversa com você sobre lojas, entrega e recompra.')
