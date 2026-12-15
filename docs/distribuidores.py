#!/usr/bin/env python3
"""Monta dist/distribuidores.html. Uso: python3 docs/distribuidores.py
(estilos em dist/segmento.css e distribuidores.css; movimento em dist/segmento.js e distribuidores.js)
Só entram recursos confirmados no produto: tabela por cliente, pedido mínimo, múltiplo, orçamento,
representantes com carteira e comissão, crédito e varejo com atacado. Split e NF-e não existem."""
from casca import *
FOTO = '''  <figure class="cv-sheet md-gente" style="--foco:30% 40%"><img src="assets/distribuidores-editorial.webp" srcset="assets/distribuidores-editorial-m.webp 1100w, assets/distribuidores-editorial.webp 2400w" sizes="(min-width:1240px) 1200px, 100vw" alt="Conferente de capacete azul conferindo uma prateleira do estoque" width="2400" height="1351" loading="lazy"></figure>

'''

I_CK, I_CX = ic('check'), ic('package')
_cl = [('Mercado Bom Preço', 'Tabela Ouro', '21,90'), ('Empório da Vila', 'Tabela Prata', '23,40'), ('Cliente sem tabela', 'Preço de lista', '26,90')]
q_tab = """<div class="bt-ui ui dq-tab"><p class="ui-h"><b>Tabela de preço</b><small>Café torrado 500 g · caixa com 10</small></p>
 <ul class="ui-ls">%s</ul><p class="ui-tt"><span>Mercado Bom Preço vê</span><b>R$ 21,90</b></p></div>""" % ''.join('<li class="ui-rw" data-n="%s" style="grid-template-columns:1fr auto"><span><b>%s</b><small>%s</small></span><strong>R$ %s</strong></li>' % (n, n, tb, v) for n, tb, v in _cl)
q_min = """<div class="bt-ui ui dq-min"><p class="ui-h"><b>Seu pedido</b><small>Pedido mínimo de R$ 800,00</small></p><p class="ui-pg"><u><u></u></u><span></span></p>
 <ul class="ui-ls"><li class="ui-rw"><i>%s</i><span><b>Café torrado 500 g</b><small>Vendido em caixas de 10</small></span><strong></strong></li></ul>
 <p class="dq-st"><i>−</i><b></b><i>+</i></p><em class="ui-bt off">Fechar pedido</em></div>""" % I_CX
_et = [('Orçamento enviado', 'O cliente monta a lista e pede o orçamento'), ('Em análise pela distribuidora', 'A equipe revisa preço e condição'), ('Orçamento aprovado', 'Virou o pedido #66280')]
q_orc = """<div class="bt-ui ui dq-orc"><p class="ui-h"><b>Orçamento #1042</b><small>Empório da Vila · 18 itens</small></p>
 <ul class="ui-ls dq-et">%s</ul><p class="ui-tt"><span>Total do orçamento</span><b>R$ 4.318,00</b></p></div>""" % ''.join('<li class="ui-rw" style="grid-template-columns:auto 1fr"><i>%s</i><span><b>%s</b><small>%s</small></span></li>' % (I_CK, x, y) for x, y in _et)
_cr = [('Mercado Bom Preço', 'R$ 12.480,00'), ('Empório da Vila', 'R$ 4.318,00'), ('Padaria Trigo Bom', 'R$ 2.960,00')]
q_rep = """<div class="bt-ui ui dq-rep"><p class="ui-h"><b>Carteira da Marina</b><small>Representante · 3 clientes ativos</small></p>
 <ul class="ui-ls">%s</ul><p class="ui-tt"><span>Comissão do mês (3%%)</span><b></b></p></div>""" % ''.join('<li class="ui-rw" style="grid-template-columns:1fr auto"><span><b>%s</b><small>Pedidos do mês</small></span><strong>%s</strong></li>' % x for x in _cr)
q_crd = """<div class="bt-ui ui dq-crd"><p class="ui-h"><b>Crédito do cliente</b><small>Mercado Bom Preço</small></p><p class="ui-pg"><u><u></u></u><span></span></p>
 <p class="ui-kv" style="margin-top:12px!important"><span>Limite</span><b>R$ 20.000,00</b></p><p class="ui-kv"><span>Em aberto</span><b class="dq-ab"></b></p><p class="ui-kv"><span>Disponível</span><b class="dq-dp"></b></p>
 <div class="ui-ms"><p class="on"><i>%s</i><span><b></b><small></small></span></p></div></div>""" % I_CK
q_ata = """<div class="bt-ui ui dq-ata"><p class="ui-sg"><span class="on">Consumidor</span><span>Revendedor</span></p>
 <ul class="ui-ls"><li class="ui-rw"><i>%s</i><span><b>Café torrado 500 g</b><small class="dq-un">1 unidade</small></span></li></ul>
 <p class="ui-tt"><span class="dq-tb">Preço de varejo</span><b>R$ 32,90</b></p>
 <p class="ui-kv dq-at"><span>Pedido mínimo</span><b>R$ 800,00</b></p><p class="ui-kv dq-at"><span>Vendido em múltiplos de</span><b>10 unidades</b></p></div>""" % I_CX
QUADROS = [('tab', 'Tabela de preço por cliente', 'Cada cliente entra e vê o preço que foi negociado com ele.', q_tab, ''),
           ('min', 'Pedido mínimo e múltiplo', 'A loja só fecha o pedido dentro das regras da distribuidora.', q_min, ''),
           ('orc', 'Orçamento', 'O cliente pede o orçamento, e o aprovado vira pedido.', q_orc, 'cor'),
           ('rep', 'Representantes', 'Cada representante tem a sua carteira de clientes e a sua comissão.', q_rep, ''),
           ('crd', 'Limite de crédito', 'O cliente compra a prazo até o limite combinado.', q_crd, ''),
           ('ata', 'Varejo e atacado', 'Consumidor e revendedor na mesma loja, cada um com a sua condição.', q_ata, '')]
FAQ = [('Cada cliente pode ter o seu preço?', 'Sim. A tabela de preço pode ser definida por cliente, por grupo, por vendedor ou por estado, com data de vigência.'),
       ('Consigo exigir pedido mínimo e venda em caixa fechada?', 'Sim. O pedido mínimo é configurado por distribuidora, e cada produto pode ter múltiplo de venda e unidade de medida próprios.'),
       ('O cliente pode pedir orçamento em vez de comprar direto?', 'Pode. Ele monta a lista e envia o orçamento, a sua equipe analisa e o orçamento aprovado segue como pedido.'),
       ('Os representantes conseguem vender pela loja?', 'Sim. Cada representante tem a sua carteira de clientes e a sua comissão, e a equipe de televendas monta pedidos respeitando o preço mínimo de cada produto.'),
       ('Dá para vender no varejo e no atacado na mesma loja?', 'Sim. Consumidor e revendedor compram na mesma plataforma, cada um com o seu preço e a sua condição.'),
       ('A plataforma emite nota fiscal?', 'Não. A nota é emitida pelo seu ERP, que recebe os pedidos da loja pela integração.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = """<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-dist">
    <p class="cv-eyebrow">Distribuidores e atacado</p>
    <h1 class="cv-h1" id="t-dist">O pedido do seu cliente, com o preço que vocês combinaram.</h1>
    <p class="cv-lg cv-muted">Tabela de preço por cliente, pedido mínimo, venda em caixa fechada, orçamento e representantes na mesma loja. A Convertize cuida do layout, da plataforma e da implantação.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#recursos">Ver os recursos</a></div>
  </section>

@@FOTO@@  <section class="cv-sheet md-diz">
    <h2 class="cv-h2">Atacado se vende com regra.</h2>
    <div><p>Cada cliente tem um preço, um prazo e um limite. Hoje essas regras vivem na cabeça do representante, na planilha e no telefone, e o pedido demora a sair.</p><p>Na loja, a regra já vem aplicada. O cliente compra sozinho a qualquer hora, e o representante cuida de vender mais.</p></div>
  </section>

  <section class="cv-sheet cv-section dk fx fx-palco t-dist" id="recursos" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia <span>de uma distribuidora.</span></h2></div>
    @@CAP@@
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    @@FAQ@@
  </section>

  @@CONTATO@@
</main>
""".replace('@@CAP@@', quadros(QUADROS, 'Recursos para distribuidores')).replace('@@FAQ@@', perguntas(FAQ)).replace('@@FOTO@@', FOTO)

monta('distribuidores', 'E-commerce para distribuidores e atacado: tabela por cliente e pedido mínimo | Convertize',
      'Plataforma de e-commerce B2B para distribuidores e atacado: tabela de preço por cliente, pedido mínimo, múltiplo de venda, orçamento, representantes com carteira e comissão.',
      corpo, FAQ, 'Vamos colocar os seus clientes para comprar pela loja.', 'Conte quantos clientes você atende e qual ERP usa. Mostramos a tabela de preço, o pedido mínimo e o orçamento funcionando.')
