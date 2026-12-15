#!/usr/bin/env python3
"""Monta as páginas de necessidade de negócio (b2c, b2b, whatsapp, pedidos, marketplace).
Molde inspirado nas páginas de caso de uso da Telli; textos próprios da Convertize.
Uso: python3 docs/necessidades.py   (estilos em dist/nc.css, movimento em dist/nc.js)"""
from casca import *

LOGOS = [('logo-farma', 'Farma Ponte'), ('logo-drogalider', 'Droga Lider'), ('logo-casa', 'Casa Affonso'), ('logo-morifarma', 'Morifarma'), ('logo-mix', 'Mix Lar'), ('logo-novaera', 'Nova Era Cosméticos'), ('logo-pet', 'Petcamp'), ('logo-newnutrition', 'New Nutrition'), ('logo-edmil', 'Edmil'), ('logo-oboto', 'O Boto')]
logos = '<section class="cv-sheet nc-lg" aria-label="Clientes"><p>Lojas que vendem com a Convertize</p><ul>%s</ul></section>' % ''.join('<li><img src="assets/%s.svg" alt="%s" loading="lazy"></li>' % x for x in LOGOS)

def pagina(p):
    fluxo = ''.join('<li><i>%s</i><span><b>%s</b><small>%s</small></span></li>' % (ic(i), t, d) for i, t, d in p['fluxo'])
    como = ''.join('<div><i>%s</i><h3>%s</h3><p>%s</p><ul>%s</ul></div>' % (ic(i), t, d, ''.join('<li>%s</li>' % x for x in tg)) for i, t, d, tg in p['como'])
    sit = ''.join('<li>%s<span>%s</span></li>' % (ic(i), t) for i, t in p['sit'])
    rec = ''.join('<div><span class="nc-tag">%s%s</span><i>%s</i><p><b>%s</b> %s</p></div>' % (ic(i), tg, ic(i), a, b) for i, tg, a, b in p['rec'])
    zap = '''
  <section class="cv-sheet cv-section" aria-labelledby="t-zap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-zap">Veja a compra acontecer</h2><p class="cv-lg cv-muted">Da primeira mensagem ao pedido entregue, sem sair da conversa.</p></div>
    @@ZAP@@
  </section>''' if p.get('zap') else ''
    corpo = '''<main id="conteudo" class="md nc">
  <section class="nc-hero" style="--img:url(assets/img/%(img)s.webp)" aria-labelledby="t-nc">
    <div class="nc-hi"><div class="nc-ht"><p class="cv-eyebrow">%(eyebrow)s</p><h1 class="cv-h1" id="t-nc">%(h1)s</h1><p class="cv-lg">%(sub)s</p></div>
      <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#como">Como funciona</a></div></div>
    %(tel)s
  </section>
  <section class="cv-sheet cv-section nc-flx" aria-labelledby="t-flx">
    <div class="nc-ft"><h2 class="cv-h2" id="t-flx">%(fluxo_t)s</h2><p class="cv-lg cv-muted">%(fluxo_s)s</p></div>
    <div class="nc-fx" aria-hidden="true"><i class="nc-fio"></i><i class="nc-pt"></i><ol>%(fluxo)s</ol></div>
  </section>
  %(logos)s
  <section class="cv-sheet cv-section" id="como" aria-labelledby="t-como">
    <div class="cv-head left"><h2 class="cv-h2" id="t-como">%(como_t)s</h2></div>
    <div class="nc-como">%(como)s</div>
  </section>%(zap)s
  <section class="cv-sheet cv-section" aria-labelledby="t-sit">
    <div class="cv-head left"><h2 class="cv-h2" id="t-sit">%(sit_t)s</h2></div>
    <ul class="nc-sit">%(sit)s</ul>
  </section>
  <section class="cv-sheet cv-section" aria-labelledby="t-rec">
    <div class="nc-rh"><div><h2 class="cv-h2" id="t-rec">%(rec_t)s</h2><p class="cv-lg cv-muted">%(rec_s)s</p></div><div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="index.html#plataforma">Ver a plataforma</a></div></div>
    <div class="nc-rec">%(rec)s</div>
  </section>
  <section class="cv-sheet cv-section nc-faq" id="perguntas" aria-labelledby="t-perguntas">
    <div><p class="cv-eyebrow">Perguntas</p><h2 class="cv-h2" id="t-perguntas">Suas dúvidas, respondidas</h2></div>
    %(faq)s
  </section>
  @@CONTATO@@
</main>
''' % dict(p, tel='<div class="nc-tel" aria-hidden="true"><div class="fm-m zw"></div></div>' if p.get('tel') else '', fluxo=fluxo, logos=logos, como=como, sit=sit, rec=rec, zap=zap, faq=perguntas(p['faq']))
    monta(p['nome'], p['titulo'], p['desc'], corpo, p['faq'], p['ct_h'], p['ct_p'], zap=bool(p.get('zap') or p.get('tel')), arq='nc')

PRAZO = ('Quanto tempo leva para entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')
ERP = ('A Convertize integra com o meu ERP?', 'As integrações fazem parte do projeto. No diagnóstico mapeamos os sistemas que você usa e definimos como conectá-los à loja.')

PAGINAS = [
 dict(nome='b2c', tel=True, img='11-cratera-dourada', fluxo_t='Um cliente, todos os canais', fluxo_s='O mesmo catálogo, o mesmo preço e o mesmo estoque, onde quer que o cliente prefira comprar.', titulo='E-commerce B2C e omnichannel: loja própria e lojas físicas juntas | Convertize',
  desc='Loja com layout sob medida, checkout com Pix, cartão e boleto, estoque único entre site, aplicativo e lojas físicas, retirada e envio pela loja.',
  eyebrow='B2C e omnichannel', h1='Uma loja com a sua cara, vendendo junto com as lojas físicas.',
  sub='Layout sob medida, checkout com Pix, cartão e boleto, busca que entende o cliente e o estoque das lojas no mesmo sistema. A Convertize cuida do layout, da plataforma e da implantação.',
  fluxo=[('globe', 'Site', 'Layout sob medida, pensado no celular'), ('smartphone', 'Aplicativo', 'Mesmo catálogo, preço e checkout'), ('store', 'Loja física', 'Retire na loja ou envio a partir dela'), ('message-circle', 'Loja WhatsApp', 'A compra inteira dentro da conversa')],
  como_t='Como a Convertize vende em todos os canais',
  como=[('layout-template', 'Uma loja que parece sua', 'Design, vitrines e regras feitos para a sua marca, não um tema que centenas de lojas também usam.', ['Layout sob medida', 'Celular primeiro']),
        ('credit-card', 'Checkout sem atrito', 'Pix, cartão e boleto na mesma tela, frete calculado na hora e cupom aplicado sem recarregar a página.', ['Pix', 'Cartão', 'Boleto']),
        ('warehouse', 'Um estoque só', 'Loja física, site e aplicativo consultam o mesmo saldo. O que vende em um canal desconta nos outros.', ['Estoque único', 'Preço igual']),
        ('store', 'A loja vira ponto de entrega', 'O cliente compra online e retira no balcão, ou o pedido sai da unidade mais perto dele.', ['Retire na loja', 'Envio da loja'])],
  sit_t='Para cada momento da operação',
  sit=[('shopping-bag', 'Lançamento de coleção'), ('ticket-percent', 'Campanhas e cupons'), ('truck', 'Frete calculado na hora'), ('user-check', 'Cliente reconhecido em qualquer canal'), ('arrow-left-right', 'Troca em qualquer loja'), ('bell', 'Aviso quando o produto volta')],
  rec_t='Ferramentas para vender mais em cada canal', rec_s='Três recursos que a sua equipe usa todos os dias.',
  rec=[('layout-template', 'Vitrines', 'Monte a vitrine sem programar.', 'Banners, coleções e landing pages pelo painel, sempre com o layout da sua marca.'),
       ('package-search', 'Recomendação', 'Mostre o produto certo.', 'Recomendação pelo comportamento real do cliente, para o ticket subir sem esforço da equipe.'),
       ('store', 'Envio da loja', 'Use as lojas como centro de distribuição.', 'O pedido sai da unidade mais perto ou espera o cliente no balcão.')],
  faq=[('O preço é o mesmo em todos os canais?', 'Sim. Preço, promoção e estoque ficam sincronizados entre loja física, site e aplicativo, então o cliente encontra a mesma condição onde comprar.'),
       ('O cliente pode trocar na loja o que comprou no site?', 'Pode. O histórico do cliente é único, então a troca e a devolução podem ser feitas em qualquer canal.'),
       ('Consigo migrar de outra plataforma sem perder clientes?', 'Sim. Migramos catálogo, clientes e histórico de compra, com cuidado para não perder posições no Google durante a transição.'), ERP, PRAZO],
  ct_h='Vamos montar a loja da sua marca.', ct_p='Um especialista da Convertize conversa com você sobre a loja, os canais e as lojas físicas.'),
 dict(nome='b2b', img='22-encosta-de-basalto', fluxo_t='Do login à nota fiscal', fluxo_s='Cada etapa da compra corporativa acontece na loja, com as regras que você já combinou com o cliente.', titulo='E-commerce B2B: tabela por cliente, catálogo exclusivo e aprovação | Convertize',
  desc='Loja B2B com tabela de preço por cliente ou CNPJ, catálogo exclusivo, pedido mínimo, aprovação de orçamento, condições negociadas e NF-e integrada ao ERP.',
  eyebrow='E-commerce B2B', h1='O seu cliente empresa merece mais que um login genérico.',
  sub='Tabela de preço por cliente, catálogo exclusivo, pedido mínimo, aprovação de orçamento e condições negociadas, numa loja que funciona como a sua operação B2B.',
  fluxo=[('building-2', 'O comprador entra', 'Vê o catálogo e o preço do CNPJ dele'), ('clipboard-list', 'Monta o pedido', 'Pedido mínimo e múltiplos respeitados'), ('users', 'O gestor aprova', 'Orçamento aprovado antes de virar pedido'), ('file-text', 'NF-e emitida', 'Faturado e integrado ao ERP')],
  como_t='Como a Convertize atende o comprador B2B',
  como=[('tag', 'O preço de cada cliente', 'Tabela por cliente, grupo ou CNPJ, por volume ou por contrato. A regra certa entra sozinha no carrinho.', ['Tabela por CNPJ', 'Preço por volume']),
        ('layout-template', 'Catálogo por perfil', 'Cada comprador vê só o que pode comprar, com os preços que negociou.', ['Catálogo exclusivo']),
        ('users', 'Aprovação e orçamento', 'O comprador monta o pedido, o gestor aprova e só então a ordem é gerada. Sem e-mail e sem planilha.', ['Aprovação', 'Orçamento']),
        ('file-text', 'Do pedido à nota', 'Boleto, faturado ou prazo, conforme o combinado, com a NF-e emitida e integrada ao ERP.', ['Faturado', 'NF-e'])],
  sit_t='Para cada tipo de cliente empresa',
  sit=[('building-2', 'Distribuidores e revendas'), ('clipboard-list', 'Pedido recorrente com lista salva'), ('wallet', 'Condição de pagamento por cliente'), ('package', 'Pedido mínimo e múltiplo por produto'), ('file-text', 'Histórico e segunda via de pedidos'), ('truck', 'Rastreio no portal do cliente')],
  rec_t='Ferramentas para o comprador resolver sozinho', rec_s='Menos pedido por telefone, mais pedido no portal.',
  rec=[('clipboard-list', 'Recompra', 'O pedido do mês em poucos cliques.', 'Listas salvas e recompra simplificada para quem compra os mesmos itens sempre.'),
       ('building-2', 'Portal do cliente', 'O comprador se atende quando quiser.', 'Histórico de pedidos, rastreamento e documentos no mesmo lugar.'),
       ('tag', 'Varejo e atacado', 'Dois públicos, uma plataforma.', 'A loja do consumidor e a do comprador empresa no mesmo painel, cada uma com a sua regra.')],
  faq=[('Consigo ter um preço diferente para cada cliente?', 'Sim. A tabela pode ser por cliente, grupo ou CNPJ, por volume ou por contrato, e a regra é aplicada sozinha no carrinho.'),
       ('O pedido pode passar por aprovação?', 'Pode. O comprador monta o pedido e envia para aprovação; só depois de aprovado ele vira ordem.'),
       ('Atendo varejo e atacado na mesma plataforma?', 'Sim. Cada público tem o seu catálogo, o seu preço e as suas condições, no mesmo painel.'), ERP, PRAZO],
  ct_h='Vamos levar o seu B2B para o digital.', ct_p='Um especialista da Convertize conversa com você sobre tabelas, catálogo e aprovação.'),
 dict(nome='whatsapp', img='18-fenda-azul', fluxo_t='Da mensagem ao rastreio', fluxo_s='A conversa vira loja, a loja vira pedido e o pedido volta para a conversa a cada etapa.', titulo='Loja WhatsApp: a loja inteira dentro da conversa | Convertize', zap=True,
  desc='Vitrine, sacola e pagamento dentro do WhatsApp, com os avisos do pedido na conversa e os pedidos no mesmo painel da loja.',
  eyebrow='Loja WhatsApp', h1='A sua loja inteira dentro da conversa.',
  sub='O cliente abre a vitrine pelo link da conversa, monta a sacola e paga sem sair do WhatsApp. Os avisos do pedido chegam na mesma conversa.',
  fluxo=[('message-circle', 'Conversa', 'O cliente chama a loja no WhatsApp'), ('shopping-bag', 'Lojinha', 'A vitrine abre pelo link, com o seu catálogo'), ('qr-code', 'Pix', 'Pagamento sem sair do aplicativo'), ('truck', 'Rastreio', 'Cada etapa chega como mensagem')],
  como_t='Como a Loja WhatsApp funciona',
  como=[('message-circle', 'Atendimento que vende', 'A equipe envia o link da loja na conversa e o cliente compra sozinho, com o estoque e o preço do site.', ['Link da loja']),
        ('shopping-bag', 'Sacola e pagamento', 'Vitrine, busca, sacola e pagamento dentro do navegador do WhatsApp.', ['Pix']),
        ('bell', 'Avisos do pedido', 'Pagamento confirmado, separação e saída para entrega chegam como mensagem.', ['Status do pedido']),
        ('package', 'A mesma operação', 'Os pedidos entram no mesmo painel do site, com o mesmo estoque e a mesma expedição.', ['Estoque único'])],
  sit_t='Para quem já vende pela conversa',
  sit=[('store', 'Vendedor da loja atendendo pelo WhatsApp'), ('tag', 'Ofertas para a sua lista de clientes'), ('users', 'Clientes que não usam o site'), ('shopping-bag', 'Recompra pela conversa'), ('smartphone', 'Compra no celular, sem baixar app'), ('bell', 'Pedido acompanhado pela conversa')],
  rec_t='O que a sua equipe ganha', rec_s='Menos digitação de pedido, mais venda concluída.',
  rec=[('shopping-bag', 'Lojinha', 'O cliente escolhe sozinho.', 'Ele navega no catálogo e monta a sacola, sem a equipe digitar pedido.'),
       ('bell', 'Rastreio na conversa', 'Menos "cadê meu pedido".', 'Os avisos de cada etapa chegam no mesmo lugar em que o cliente comprou.'),
       ('store', 'Televendas', 'A loja física vende junto.', 'O vendedor atende pelo WhatsApp e usa o mesmo estoque e o mesmo checkout do site.')],
  faq=[('O cliente precisa baixar algum aplicativo?', 'Não. A loja abre no próprio navegador do WhatsApp, pelo link enviado na conversa.'),
       ('O cliente paga sem sair do WhatsApp?', 'Sim. A sacola e o pagamento ficam dentro da lojinha aberta pela conversa.'),
       ('Os pedidos entram no mesmo painel do site?', 'Sim. Estoque, pedidos e expedição são os mesmos da loja, então a operação não se divide.'), PRAZO],
  ct_h='Vamos colocar a sua loja no WhatsApp.', ct_p='Um especialista da Convertize mostra a Loja WhatsApp funcionando com o seu catálogo.'),
 dict(nome='pedidos', img='16-rocha-noturna', fluxo_t='O caminho de cada pedido', fluxo_s='Do pagamento confirmado à entrega, sem planilha e sem telefone no meio.', titulo='Gestão de pedidos e expedição: todos os canais num painel | Convertize',
  desc='Pedidos de site, aplicativo, Loja WhatsApp e marketplaces num painel só, roteados para a loja ou o CD mais perto, com separação, etiqueta e rastreio.',
  eyebrow='Pedidos e expedição', h1='Do pagamento à entrega, cada pedido no lugar certo.',
  sub='Pedidos de todos os canais num painel só, enviados para a loja ou o centro de distribuição mais perto, com separação, etiqueta e rastreio no mesmo fluxo.',
  fluxo=[('shopping-bag', 'Pedido pago', 'Site, aplicativo, WhatsApp ou marketplace'), ('store', 'Loja mais perto', 'Escolhida pelo endereço do cliente'), ('package', 'Separação', 'Itens conferidos e etiqueta pronta'), ('truck', 'Entrega', 'Rastreio enviado ao cliente')],
  como_t='Como a Convertize organiza a expedição',
  como=[('clipboard-list', 'Um painel para todos os canais', 'Site, aplicativo, Loja WhatsApp e marketplaces na mesma fila de pedidos.', ['Fila única']),
        ('store', 'O pedido vai para quem está perto', 'A unidade ou o centro de distribuição mais próximo, com estoque, recebe o pedido.', ['Envio da loja', 'Centro de distribuição']),
        ('package', 'Separação e etiqueta', 'A separação é conferida e as etiquetas de envio saem do próprio painel.', ['Etiquetas', 'Expedição']),
        ('bell', 'Cliente avisado', 'A cada etapa o cliente recebe a atualização, do pagamento à entrega.', ['Rastreio'])],
  sit_t='Para cada situação do dia a dia',
  sit=[('clipboard-list', 'Pedidos em quadro, por etapa'), ('store', 'Retirada no balcão'), ('truck', 'Frete por região'), ('file-text', 'Motivos de cancelamento registrados'), ('wallet', 'Pagamento conferido antes da separação'), ('bell', 'Status avisado ao cliente')],
  rec_t='Ferramentas para a expedição andar sozinha', rec_s='Menos planilha, menos telefone, mais pedido entregue no prazo.',
  rec=[('clipboard-list', 'Quadro de pedidos', 'A operação inteira de relance.', 'Cada pedido como um cartão que anda do pago ao entregue.'),
       ('file-text', 'Etiquetas', 'Imprima e despache.', 'Etiquetas de envio prontas no painel, sem sistema paralelo.'),
       ('store', 'Envio da loja', 'O estoque das lojas também vende.', 'A loja física vira um mini centro de distribuição, sem galpão novo.')],
  faq=[('Os pedidos de marketplace entram no mesmo painel?', 'Sim. Os pedidos dos marketplaces conectados entram na mesma fila do site, do aplicativo e da Loja WhatsApp.'),
       ('O pedido pode sair da loja física?', 'Pode. O pedido vai para a unidade mais próxima do cliente que tem o produto, ou espera o cliente no balcão.'),
       ('As etiquetas de envio saem da plataforma?', 'Sim. As etiquetas são geradas no painel, junto da separação do pedido.'), ERP, PRAZO],
  ct_h='Vamos organizar a sua expedição.', ct_p='Um especialista da Convertize conversa com você sobre canais, lojas e entrega.'),
 dict(nome='marketplace', img='21-fenda-noturna', fluxo_t='Do cadastro do seller ao repasse', fluxo_s='A sua equipe aprova, o seller vende na sua vitrine e o dinheiro se divide sozinho.', titulo='Marketplace próprio: sellers, comissão e repasse automático | Convertize',
  desc='Transforme a sua loja em marketplace: sellers parceiros, catálogo ampliado sem estoque próprio, comissão configurável e split de pagamento automático.',
  eyebrow='Marketplace próprio', h1='A sua loja vira marketplace, sem comprar estoque a mais.',
  sub='Convide sellers parceiros, amplie o catálogo e venda tudo numa vitrine só, com a sua marca, comissão configurável e repasse automático.',
  fluxo=[('building-2', 'O seller entra', 'Cadastro guiado, com documentos'), ('layout-template', 'Catálogo aprovado', 'A sua equipe revisa e publica'), ('shopping-bag', 'Venda na sua vitrine', 'Busca e checkout únicos, com a sua marca'), ('wallet', 'Repasse automático', 'Comissão dividida no pagamento')],
  como_t='Como funciona o marketplace da Convertize',
  como=[('building-2', 'Sellers vendendo em dias', 'Cadastro guiado, envio de documentos e importação de catálogo. A sua equipe aprova e o seller começa a vender.', ['Cadastro guiado']),
        ('tag', 'Comissão do seu jeito', 'Comissão por seller, categoria ou produto, aplicada sozinha em cada venda.', ['Comissão configurável']),
        ('wallet', 'Split no pagamento', 'No checkout, o valor já é dividido entre a sua loja e o seller, sem conciliação no fim do mês.', ['Split', 'Repasse']),
        ('layout-template', 'Uma vitrine só', 'O comprador vê uma loja, com a sua marca. Cada seller acompanha só os próprios pedidos.', ['Painel do seller'])],
  sit_t='Para crescer o catálogo sem risco',
  sit=[('store', 'Categorias novas sem estoque próprio'), ('users', 'Marcas e fornecedores parceiros'), ('package', 'Seller que envia direto ao cliente'), ('globe', 'Catálogo ampliado na mesma vitrine'), ('clipboard-list', 'Pedidos separados por seller'), ('wallet', 'Repasse com antecipação')],
  rec_t='O que o marketplace resolve', rec_s='Mais sortimento, menos capital parado em produto.',
  rec=[('building-2', 'Cadastro de sellers', 'Sem troca de planilha por e-mail.', 'O seller envia dados, documentos e catálogo num fluxo guiado.'),
       ('wallet', 'Split automático', 'Sem conciliação manual.', 'A comissão é separada no pagamento e o repasse vai direto ao seller.'),
       ('clipboard-list', 'Painel do seller', 'Cada um vê o que é seu.', 'O seller acompanha os próprios pedidos e repasses, e você vê tudo.')],
  faq=[('O comprador percebe que comprou de outro seller?', 'A vitrine, a busca e o checkout são os da sua loja, com a sua marca. O seller aparece onde você decidir mostrar.'),
       ('Como a comissão é calculada?', 'Você define a comissão por seller, por categoria ou por produto, e ela é aplicada sozinha em cada venda.'),
       ('Quem envia o pedido do seller?', 'O próprio seller, que acompanha os pedidos dele num painel separado.'), PRAZO],
  ct_h='Vamos transformar a sua loja em marketplace.', ct_p='Um especialista da Convertize conversa com você sobre sellers, comissão e repasse.'),
]
for p in PAGINAS:
    pagina(p)
