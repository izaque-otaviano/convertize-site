#!/usr/bin/env python3
"""Monta dist/mercado.html. Uso: python3 docs/mercado.py
(estilos em dist/segmento.css e mercado.css; movimento em dist/segmento.js e mercado.js)"""
from casca import *

# ---------- a compra da semana: os itens caem na cesta, um de cada vez ----------
IT = {
 'leite': '<path class="t" d="M22 32 31 18h18l9 14v54H22Z"/><path class="l" d="M22 32h36M31 18l-3 14M49 18l3 14"/><path class="t" d="M31 11h18v7H31Z"/><path class="l" d="M28 52h24M28 60h16"/>',
 'pao': '<path class="t" d="M8 72c0-22 14-34 32-34s32 12 32 34v6a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z"/><path class="l" d="M24 50l7 10M38 45l7 12M52 48l7 10"/>',
 'laranja': '<circle class="t" cx="40" cy="60" r="24"/><path class="l" d="M40 36v-5M40 36c3-7 9-10 16-9-3 7-9 10-16 9Z"/><g class="d"><circle cx="31" cy="54" r=".8"/><circle cx="47" cy="66" r=".8"/><circle cx="36" cy="70" r=".8"/></g>',
 'banana': '<path class="t" d="M14 38c4 28 22 44 50 42 6 0 8-4 4-6-22 0-37-14-43-36-2-5-11-5-11 0Z"/><path class="l" d="M13 37l-2-7M22 54c8 12 20 20 34 22"/>',
 'ovos': '<ellipse class="t" cx="18" cy="52" rx="7" ry="9"/><ellipse class="t" cx="32" cy="50" rx="7" ry="9"/><ellipse class="t" cx="46" cy="52" rx="7" ry="9"/><ellipse class="t" cx="60" cy="50" rx="7" ry="9"/><path class="t" d="M6 58h68l-6 26H12Z"/><path class="l" d="M20 58v26M34 58v26M48 58v26M62 58v26"/>',
 'cafe': '<path class="t" d="M18 28h44l4 58H14Z"/><path class="t" d="M22 18h36l4 10H18Z"/><path class="l" d="M28 52h24M30 60h20"/><ellipse class="l" cx="40" cy="73" rx="5" ry="3.5"/><path class="l" d="M37 73h6"/>',
 'suco': '<path class="t" d="M33 8h14v10c0 6 11 8 11 20v44a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V38c0-12 11-14 11-20Z"/><path class="l" d="M33 14h14M22 50h36M22 70h36"/>',
 'arroz': '<path class="t" d="M16 24h48l4 62H12Z"/><path class="t" d="M22 14h36l6 10H16Z"/><path class="l" d="M22 46h36M26 54h28M26 62h20"/>',
}
item = lambda n: '<svg class="rp" viewBox="0 0 80 90" aria-hidden="true">%s</svg>' % IT[n]
COMPRA = [('leite', 'Leite integral 1 L', 5.49, -118, 6), ('pao', 'Pão de forma', 9.90, -70, -8), ('laranja', 'Laranja pera · 1 kg', 6.98, -18, 4), ('arroz', 'Arroz agulhinha 5 kg', 27.90, 34, -6),
          ('cafe', 'Café torrado 500 g', 18.90, 86, 8), ('ovos', 'Ovos brancos · 12 un.', 12.90, -96, -4), ('banana', 'Banana prata · 1 kg', 6.49, 2, 12), ('suco', 'Suco integral 1 L', 11.90, 62, -10)]
cesta_itens = ''.join('<li class="%s" style="--i:%d;--c:%d;--r:%d;--ox:%dpx;--rz:%ddeg" data-n="%s" data-v="%.2f">%s</li>' % ('lar' if n == 'laranja' else '', k, k % 4, k // 4, ox, rz, t, v, item(n)) for k, (n, t, v, ox, rz) in enumerate(COMPRA))
CESTA_FUNDO = '<svg class="me-cf" viewBox="0 0 340 170" aria-hidden="true"><path class="l" d="M70 46C70-6 270-6 270 46"/><path class="l" d="M78 46C78 4 262 4 262 46"/><path class="t" d="M14 40h312v8H14Z"/></svg>'
CESTA_FRENTE = '<svg class="me-cv" viewBox="0 0 340 170" aria-hidden="true"><path class="t" d="M8 44h324l-26 120H34Z"/><path class="l" d="M6 36h328v14H6ZM20 74h300M26 102h288M32 130h276M66 50l8 114M118 50l4 114M170 50v114M222 50l-4 114M274 50l-8 114"/></svg>'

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
