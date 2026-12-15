#!/usr/bin/env python3
"""Monta as páginas de necessidade de negócio (b2c, b2b, whatsapp, pedidos, marketplace).
Molde inspirado nas páginas de caso de uso da Telli; textos próprios da Convertize.
Uso: python3 docs/necessidades.py   (estilos em dist/nc.css, movimento em dist/nc.js)"""
from casca import *

LOGOS = [('logo-farma', 'Farma Ponte'), ('logo-drogalider', 'Droga Lider'), ('logo-casa', 'Casa Affonso'), ('logo-morifarma', 'Morifarma'), ('logo-mix', 'Mix Lar'), ('logo-novaera', 'Nova Era Cosméticos'), ('logo-pet', 'Petcamp'), ('logo-newnutrition', 'New Nutrition'), ('logo-edmil', 'Edmil'), ('logo-oboto', 'O Boto')]
logos = '<section class="cv-sheet nc-lg" aria-label="Clientes"><p>Lojas que vendem com a Convertize</p><ul>%s</ul></section>' % ''.join('<li><img src="assets/%s.svg" alt="%s" loading="lazy"></li>' % x for x in LOGOS)

# composição dos cartões de recursos em cada página (estilos em dist/segmento.css, bloco .fx)
FX = {'loja': 'fx fx-bento b', 'personalizacao': 'fx fx-trilho', 'busca': 'fx fx-bento a', 'b2c': 'fx fx-onda', 'b2b': 'fx fx-trilho', 'whatsapp': 'fx fx-palco', 'pedidos': 'fx fx-bento b', 'marketplace': 'fx fx-palco'}

def pagina(p):
    fluxo = ''.join('<li><i>%s</i><span><b>%s</b><small>%s</small></span></li>' % (ic(i), t, d) for i, t, d in p['fluxo'])
    como = '' if p.get('telas') else ''.join('<div><i>%s</i><h3>%s</h3><p>%s</p><ul>%s</ul></div>' % (ic(i), t, d, ''.join('<li>%s</li>' % x for x in tg)) for i, t, d, tg in p['como'])
    sit = ''.join('<li>%s<span>%s</span></li>' % (ic(i), t) for i, t in p['sit'])
    rec = '' if p.get('telas') else ''.join('<div><span class="nc-tag">%s%s</span><i>%s</i><p><b>%s</b> %s</p></div>' % (ic(i), tg, ic(i), a, b) for i, tg, a, b in p['rec'])
    zap = '''
  <section class="cv-sheet cv-section" aria-labelledby="t-zap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-zap">Veja a venda acontecer</h2><p class="cv-lg cv-muted">A compra dentro da conversa e a vitrine de vídeos com produto, do jeito que o cliente já assiste.</p></div>
    @@ZAP@@
  </section>''' if p.get('zap') else ''
    if p.get('telas'):
        meio = '''
  <section class="cv-sheet cv-section dk %s" id="como" aria-labelledby="t-como">
    <div class="cv-head left"><h2 class="cv-h2" id="t-como">%s</h2></div>
    %s
  </section>''' % (FX.get(p['nome'], 'fx fx-bento a') + ' ' + p.get('tema', ''), p['cap_t'], quadros(p['telas'], p['eyebrow'], auto=True))
        fim_rec = ''
    else:
        meio = '''
  <section class="cv-sheet cv-section" id="como" aria-labelledby="t-como">
    <div class="cv-head left"><h2 class="cv-h2" id="t-como">%s</h2></div>
    <div class="nc-como">%s</div>
  </section>''' % (p['como_t'], como)
        fim_rec = '''
  <section class="cv-sheet cv-section" aria-labelledby="t-rec">
    <div class="nc-rh"><div><h2 class="cv-h2" id="t-rec">%s</h2><p class="cv-lg cv-muted">%s</p></div><div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="index.html#plataforma">Ver a plataforma</a></div></div>
    <div class="nc-rec">%s</div>
  </section>''' % (p['rec_t'], p['rec_s'], rec)
    SEC = {}
    SEC['fluxo'] = '''
  <section class="cv-sheet cv-section nc-flx" aria-labelledby="t-flx">
    <div class="nc-ft"><h2 class="cv-h2" id="t-flx">%s</h2><p class="cv-lg cv-muted">%s</p></div>
    <div class="nc-fx" aria-hidden="true"><i class="nc-fio"></i><i class="nc-pt"></i><ol>%s</ol></div>
  </section>''' % (p['fluxo_t'], p['fluxo_s'], fluxo)
    SEC['logos'] = logos
    SEC['meio'] = meio
    SEC['zap'] = zap
    SEC['sit'] = '''
  <section class="cv-sheet cv-section" aria-labelledby="t-sit">
    <div class="cv-head left"><h2 class="cv-h2" id="t-sit">%s</h2></div>
    <ul class="nc-sit">%s</ul>
  </section>''' % (p['sit_t'], sit)
    SEC['rec'] = fim_rec
    ordem = p.get('ordem') or ['fluxo', 'logos', 'meio', 'zap', 'sit', 'rec']
    MEIO_PAGINA = ''.join(SEC[k] for k in ordem)
    corpo = '''<main id="conteudo" class="md nc">
  <section class="nc-hero%(esc)s" style="--img:url(assets/img/%(img)s.webp)" aria-labelledby="t-nc">
    <div class="nc-hi"><div class="nc-ht"><p class="cv-eyebrow">%(eyebrow)s</p><h1 class="cv-h1" id="t-nc">%(h1)s</h1><p class="cv-lg">%(sub)s</p></div>
      <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#como">Como funciona</a></div></div>
    %(tel)s
  </section>
%(MEIO_PAGINA)s
  <section class="cv-sheet cv-section nc-faq" id="perguntas" aria-labelledby="t-perguntas">
    <div><p class="cv-eyebrow">Perguntas</p><h2 class="cv-h2" id="t-perguntas">Suas dúvidas, respondidas</h2></div>
    %(faq)s
  </section>
  @@CONTATO@@
</main>
''' % dict(p, esc=' esc' if p.get('esc') else '', tel='<div class="nc-tel" aria-hidden="true"><div class="fm-m zw"></div></div>' if p.get('tel') else '', MEIO_PAGINA=MEIO_PAGINA, faq=perguntas(p['faq']))
    monta(p['nome'], p['titulo'], p['desc'], corpo, p['faq'], p['ct_h'], p['ct_p'], zap=bool(p.get('zap') or p.get('tel')), arq='nc')

# ================= telas das páginas de plataforma (kit de casca.py; só recursos confirmados no produto) =================
_PG = [('qr-code', 'Pix', 'Aprovação na hora', 'R$ 229,00', 'Pix escolhido: o pedido é aprovado na hora'), ('credit-card', 'Cartão de crédito', 'Em até 10x', '10x R$ 22,90', 'Cartão escolhido: parcelas na mesma tela'), ('file-text', 'Boleto', 'Vence em 3 dias', 'R$ 229,00', 'Boleto escolhido: o pedido aguarda o pagamento')]
_LJ = [('store', 'Loja Centro', '1,2 km · tem o produto', '', 'Retirada na Loja Centro, quando o pedido estiver pronto'), ('store', 'Loja Jardins', '3,4 km · tem o produto', '', 'Retirada na Loja Jardins, quando o pedido estiver pronto'), ('store', 'Loja Vila Nova', '5,8 km · tem o produto', '', 'Retirada na Loja Vila Nova, quando o pedido estiver pronto')]
_OR = [('store', 'Loja Centro', '2 km do cliente', '4 peças', 'Sai da Loja Centro, a mais perto com estoque'), ('store', 'Loja Jardins', '5 km do cliente', '2 peças', 'Retirada no balcão da Loja Jardins'), ('warehouse', 'Centro de distribuição', '38 km do cliente', '60 peças', 'Sem estoque nas lojas: sai do centro de distribuição')]
_CN = [('', '#66291 · Camisa de linho', 'Site', 'R$ 229,00', 'Pedido do site na fila'), ('', '#66292 · Batom matte', 'TikTok Shop', 'R$ 49,90', 'Pedido do TikTok Shop na mesma fila'), ('', '#66293 · Micro-ondas 32 L', 'Mercado Livre', 'R$ 749,00', 'Pedido do Mercado Livre na mesma fila'), ('', '#66294 · Ração 15 kg', 'Loja WhatsApp', 'R$ 219,90', 'Pedido da Loja WhatsApp na mesma fila')]
_TV = t_msg('Carrinho da Ana', 'Montado pela loja', [('shopping-bag', 'Camisa de linho', 'Musgo · M', 'R$ 229,00'), ('shopping-bag', 'Calça reta', 'Areia · 40', 'R$ 219,00')], [('Carrinho montado', 'O atendente escolhe com a cliente'), ('Link enviado no WhatsApp', 'O link leva direto ao pagamento'), ('Pagamento aprovado', 'Pix · pedido #66295')], ('Total', 'R$ 448,00'))
_L3 = t_add('Sua sacola', 'Leve 3, pague 2 em camisetas', [('shopping-bag', 'Camiseta básica', 'Off-white · M', 'R$ 99,00'), ('shopping-bag', 'Camiseta básica', 'Areia · M', 'R$ 99,00'), ('shopping-bag', 'Camiseta básica', 'Musgo · M', 'Grátis')], ['', 'R$ 99,00', 'R$ 198,00', 'R$ 198,00'], 'Total')
_JN = t_sel('Entrega agendada', 'Sai da Loja Centro · raio de 6 km', [('clock', 'Hoje', '14h às 18h · 3 vagas', 'R$ 9,90', 'Chega hoje, entre 14h e 18h'), ('clock', 'Hoje', '18h às 21h · 5 vagas', 'R$ 12,90', 'Chega hoje, entre 18h e 21h'), ('clock', 'Amanhã', '8h às 12h · 8 vagas', 'R$ 7,90', 'Chega amanhã, entre 8h e 12h')])

T_LOJA = [('var', 'Variações na mesma ficha', 'Cor, tamanho e voltagem com foto, preço e estoque próprios.', fone(t_sel('Camisa de linho', 'R$ 229,00 · escolha a cor', [('', 'Off-white', 'PP ao GG', '12 em estoque'), ('', 'Areia', 'PP ao GG', '8 em estoque'), ('', 'Musgo', 'P ao GG', '5 em estoque'), ('', 'Grafite', 'PP ao G', '9 em estoque')])), 'fone'),
          ('ck', 'Checkout em uma tela', 'Pix, cartão e boleto lado a lado, sem recarregar a página.', t_sel('Pagamento', 'Total do pedido: R$ 229,00', _PG), ''),
          ('pro', 'Promoções pelo painel', '14 mecânicas prontas, do brinde ao leve 3, pague 2.', _L3, 'cor'),
          ('vit', 'Vitrine por seções', 'A sua equipe monta a página inicial sem esperar o desenvolvedor.', t_sel('Página inicial', 'Vitrine de outono', [('layout-template', 'Banner da coleção', '', '', 'Seção em edição: banner da coleção'), ('tag', 'Ofertas da semana', '', '', 'Seção em edição: ofertas da semana'), ('shopping-bag', 'Compre o look', '', '', 'Seção em edição: compre o look')]), ''),
          ('frt', 'Frete pelo CEP', 'Transportadora, entrega da loja ou retirada, com prazo na hora.', t_sel('Frete e prazo', 'CEP 01310-100', [('truck', 'Transportadora', '4 dias úteis', 'R$ 18,90'), ('store', 'Entrega da loja', 'Hoje, das 18h às 21h', 'R$ 9,90'), ('map-pin', 'Retire na loja', 'Quando o pedido estiver pronto', 'Grátis')]), ''),
          ('ava', 'Avaliações com estrelas', 'As notas dos clientes aparecem também no resultado do Google.', t_msg('Sérum facial vitamina C', '★★★★★ 4,9 · 312 avaliações', [], [('Seca rápido e não pesa', 'Ana · compra verificada'), ('A pele fica macia o dia todo', 'Júlia · compra verificada'), ('Em duas semanas vi diferença', 'Bruna · compra verificada')]), '')]
T_APP = [('home', 'A sua loja no celular do cliente', 'O mesmo catálogo do site, organizado para o toque.', fone(t_sel('Sua Loja', 'Olá, Ana', [('tag', 'Ofertas da semana', '24 produtos', ''), ('shopping-bag', 'Novidades', '18 produtos', ''), ('package', 'Meus pedidos', '1 a caminho', ''), ('map-pin', 'Lojas perto de você', '3 unidades', '')])), 'fone'),
         ('pub', 'Publicado em nome da sua marca', 'O aplicativo vai para as lojas de apps com o seu nome e o seu ícone.', t_seq('Publicação do aplicativo', 'Sua Loja', [('Identidade da marca', 'Nome, ícone e cores da sua loja'), ('Envio para as lojas de apps', 'App Store e Google Play'), ('Aplicativo publicado', 'Disponível para os seus clientes')]), 'cor'),
         ('igual', 'Mesmo preço, mesmo estoque', 'Site e aplicativo usam a mesma API da loja.', t_tog('Site', 'Aplicativo', [('Camisa de linho', 'R$ 229,00', 'R$ 229,00'), ('Estoque · Musgo M', '5 peças', '5 peças'), ('Promoção ativa', 'Leve 3, pague 2', 'Leve 3, pague 2')]), ''),
         ('ck', 'O checkout da loja', 'Pix, cartão e boleto, como no site.', t_sel('Pagamento', 'Total do pedido: R$ 229,00', _PG), ''),
         ('ret', 'Retire na loja', 'O cliente escolhe a unidade entre as que têm o produto.', t_sel('Retirar na loja', 'Lojas com Camisa de linho perto de você', _LJ), ''),
         ('ped', 'Pedidos no mesmo painel', 'O que vende no aplicativo entra na mesma fila do site.', t_sel('Pedidos', 'Todos os canais', [('', '#66301 · Camisa de linho', 'Aplicativo', 'R$ 229,00', 'Pedido do aplicativo na fila'), ('', '#66302 · Calça reta', 'Site', 'R$ 219,00', 'Pedido do site na mesma fila'), ('', '#66303 · Vestido midi', 'Aplicativo', 'R$ 289,00', 'Pedido do aplicativo na mesma fila')]), '')]
T_PERS = [('vit', 'Vitrine por seções', 'Troque banners e coleções pelo painel, no ritmo das suas campanhas.', t_sel('Página inicial', 'Vitrine de outono', [('layout-template', 'Banner da coleção', '', '', 'Seção em edição: banner da coleção'), ('tag', 'Ofertas da semana', '', '', 'Seção em edição: ofertas da semana'), ('shopping-bag', 'Compre o look', '', '', 'Seção em edição: compre o look'), ('package', 'Mais vendidos', '', '', 'Seção em edição: mais vendidos')]), ''),
          ('lp', 'Landing pages da sua equipe', 'Uma página nova para cada campanha, sem abrir chamado.', t_seq('Nova página', 'Dia das Mães', [('Página criada', 'Endereço e título definidos'), ('Seções montadas', 'Banner, vitrine e texto'), ('Página publicada', 'No ar, com o layout da sua marca')]), 'cor'),
          ('grp', 'Preço por grupo de clientes', 'Cada grupo entra na loja e vê o preço combinado com ele.', t_sel('Camisa de linho', 'Preço por grupo', [('', 'Cliente sem grupo', '', 'R$ 229,00', 'Bruno entra e vê R$ 229,00'), ('', 'Clube da marca', '', 'R$ 206,10', 'Ana entra e vê R$ 206,10'), ('', 'Funcionários', '', 'R$ 183,20', 'Carla entra e vê R$ 183,20')]), ''),
          ('reg', 'Catálogo por região', 'Restrinja produtos por faixa de CEP e mostre só o que você entrega ali.', t_tog('CEP 01310-100', 'CEP 69900-000', [('Geladeira 375 L', 'Disponível', 'Não entregamos nesta região'), ('Micro-ondas 32 L', 'Disponível', 'Disponível'), ('Sofá 3 lugares', 'Disponível', 'Não entregamos nesta região')]), ''),
          ('pro', 'Promoções do seu jeito', '14 mecânicas configuradas pelo painel, sem código.', _L3, ''),
          ('rec', 'Recomendação por compra conjunta', 'A loja sugere o que os clientes costumam levar junto.', t_sel('Quem comprou também levou', 'Smart TV 55″', [('package', 'Suporte de parede', 'Levado junto em 4 de cada 10 pedidos', 'R$ 149,00'), ('plug-zap', 'Cabo HDMI 2 m', 'Levado junto em 3 de cada 10 pedidos', 'R$ 59,00'), ('shield-check', 'Seguro 12 meses', 'Levado junto em 2 de cada 10 pedidos', 'R$ 249,00')]), '')]
T_BUSCA = [('erro', 'Acha mesmo com erro de digitação', 'O cliente escreve do jeito dele e chega ao produto certo.', fone(t_sel('Buscar na Sua Loja', 'O que o cliente digitou', [('search', 'protetor solr', '', '', 'Mostrando resultados para protetor solar'), ('search', 'losartana', '', '', 'Encontrado pela palavra-chave do produto'), ('search', 'camiza linho', '', '', 'Mostrando resultados para camisa de linho'), ('search', 'racao 15kg', '', '', 'Mostrando resultados para ração 15 kg')])), 'fone'),
           ('campo', 'Nome, marca, categoria e palavra-chave', 'A busca lê o cadastro do produto por inteiro.', t_sel('Resultados para "terra"', '3 produtos', [('package', 'Vaso terracota', 'Encontrado pelo nome', ''), ('package', 'Luminária de mesa', 'Encontrado pela marca Ateliê Terra', ''), ('package', 'Batom matte', 'Encontrado pela palavra-chave', '')]), ''),
           ('filt', 'Filtros que encurtam o caminho', 'Tamanho, cor, marca e preço em poucos toques.', t_sel('Filtrar camisas', '48 produtos', [('', 'Tamanho M', '', '31 produtos', 'Filtro aplicado: 31 camisas no tamanho M'), ('', 'Cor Musgo', '', '6 produtos', 'Filtro aplicado: 6 camisas na cor musgo'), ('', 'Até R$ 250', '', '4 produtos', 'Filtro aplicado: 4 camisas até R$ 250')]), 'cor'),
           ('chave', 'Palavras-chave pelo cadastro', 'A sua equipe ensina à busca como o cliente chama o produto.', t_seq('Losartana potássica 50 mg', 'Palavras-chave do produto', [('Palavra-chave cadastrada', 'losartana, pressão alta'), ('Produto indexado', 'A busca passa a ler o termo'), ('Cliente encontra', 'Busca por "pressão alta" traz o produto')]), ''),
           ('rec', 'Recomendação por compra conjunta', 'Depois da busca, a loja sugere o que costuma ir junto.', t_sel('Quem comprou também levou', 'Protetor solar FPS 50', [('package', 'Protetor facial FPS 60', 'Levado junto em 4 de cada 10 pedidos', 'R$ 69,00'), ('package', 'Pós-sol 200 ml', 'Levado junto em 3 de cada 10 pedidos', 'R$ 39,00'), ('package', 'Protetor labial', 'Levado junto em 2 de cada 10 pedidos', 'R$ 19,00')]), ''),
           ('avi', 'Avise-me quando voltar', 'O produto esgotado continua na busca e guarda o contato do cliente.', t_seq('Sofá 3 lugares', 'Esgotado', [('Cliente pede o aviso', 'ana@email.com'), ('Produto volta ao estoque', '4 unidades'), ('Aviso enviado', 'A cliente volta para comprar')]), '')]
T_ZAP = [('loja', 'A loja abre no link da conversa', 'O cliente vê a vitrine e monta a sacola sem sair do WhatsApp.', fone(t_sel('Sua Loja', 'Aberta pelo WhatsApp', [('shopping-bag', 'Vaso terracota', 'Ateliê Terra', 'R$ 189,00'), ('shopping-bag', 'Luminária de mesa', 'Casa Clara', 'R$ 249,00'), ('shopping-bag', 'Jogo de taças', 'Cristal', 'R$ 139,00'), ('shopping-bag', 'Kit presente', 'Sua Loja', 'R$ 99,00')])), 'fone'),
         ('tv', 'O atendente fecha a venda', 'A equipe monta o carrinho e envia o link de pagamento.', _TV, 'cor'),
         ('ck', 'Pix, cartão e boleto', 'O pagamento acontece ali, sem trocar de aplicativo.', t_sel('Pagamento', 'Total do pedido: R$ 229,00', _PG), ''),
         ('igual', 'Mesmo preço e mesmo estoque', 'A Loja WhatsApp usa o catálogo do seu e-commerce.', t_tog('Site', 'Loja WhatsApp', [('Vaso terracota', 'R$ 189,00', 'R$ 189,00'), ('Estoque', '7 unidades', '7 unidades'), ('Cupom da semana', 'Vale', 'Vale')]), ''),
         ('ret', 'Retire na loja', 'O cliente escolhe a unidade entre as que têm o produto.', t_sel('Retirar na loja', 'Lojas com Vaso terracota perto de você', _LJ), ''),
         ('ped', 'Pedidos no mesmo painel', 'O que vende na conversa entra na mesma fila do site.', t_sel('Pedidos', 'Todos os canais', _CN), '')]
T_OMNI = [('sfs', 'A loja mais perto entrega', 'O pedido sai da unidade mais próxima que tem o produto.', t_sel('Pedido #66231', 'Camisa de linho · Musgo M', _OR), ''),
          ('ret', 'Clique e Retire', 'O cliente compra de casa e retira na loja que escolher.', t_sel('Retirar na loja', 'Lojas com o produto perto de você', _LJ), ''),
          ('est', 'Estoque de cada loja', 'O saldo de cada unidade chega do seu ERP pela API.', t_bar('Camisa de linho · Musgo M', 'Saldo por unidade', [[70, 'ERP via API · Loja Centro 4 → 3', 0, '65 peças'], [60, 'ERP via API · Loja Jardins 2 → 1', 0, '64 peças'], [100, 'ERP via API · Centro de distribuição 60 → 84', 1, '88 peças']], 'Saldo da rede'), 'cor'),
          ('jan', 'Entrega própria com janela', 'Por raio, bairro ou faixa de CEP, com limite de pedidos por horário.', _JN, ''),
          ('tv', 'O balcão vende online', 'O vendedor monta o carrinho e envia o link de pagamento.', _TV, ''),
          ('mkt', 'Mercado Livre e TikTok Shop', 'Os marketplaces entram no mesmo painel da loja.', t_sel('Pedidos', 'Todos os canais', _CN), '')]
T_PED = [('fila', 'Todos os canais numa fila', 'Site, Loja WhatsApp e marketplaces no mesmo painel.', t_sel('Pedidos', 'Hoje · 37 pedidos', _CN), ''),
         ('st', 'Cada etapa à vista', 'A equipe sabe onde está cada pedido, sem planilha.', t_seq('Pedido #66231', 'Camisa de linho · Loja Centro', [('Pagamento aprovado', 'Pix · 10h12'), ('Em separação', 'Loja Centro · 10h20'), ('Enviado', 'Entrega da loja · 14h05'), ('Entregue', 'Hoje · 16h40')]), 'cor'),
         ('or', 'O pedido vai para a loja certa', 'A unidade mais perto com estoque recebe o pedido.', t_sel('Pedido #66232', 'De onde sai', _OR), ''),
         ('exp', 'Expedição do dia', 'Os pedidos conferidos entram na lista de saída.', t_add('Expedição de hoje', 'Loja Centro', [('package', 'Pedido #66231', 'Entrega da loja', 'Conferido'), ('package', 'Pedido #66233', 'Transportadora', 'Conferido'), ('package', 'Pedido #66236', 'Retirada no balcão', 'Conferido')], ['', '1 pedido pronto', '2 pedidos prontos', '3 pedidos prontos'], 'Prontos para sair'), ''),
         ('can', 'Motivos de cancelamento', 'Cada cancelamento tem um motivo, e você enxerga onde melhorar.', t_sel('Cancelamentos do mês', '18 pedidos', [('', 'Pagamento não aprovado', '', '9 pedidos', 'Metade dos cancelamentos vem do pagamento'), ('', 'Cliente desistiu', '', '6 pedidos', 'Um terço vem de desistência'), ('', 'Produto sem estoque', '', '3 pedidos', 'Três pedidos caíram por falta de estoque')]), ''),
         ('car', 'Carrinhos que não viraram pedido', 'A equipe vê quem parou no caminho e pode chamar o cliente.', t_sel('Carrinhos abandonados', 'Últimas 24 horas', [('shopping-bag', 'Ana · 2 itens', 'Parou no frete', 'R$ 448,00'), ('shopping-bag', 'Bruno · 1 item', 'Parou no pagamento', 'R$ 229,00'), ('shopping-bag', 'Carla · 3 itens', 'Parou na sacola', 'R$ 317,00')]), '')]
PRAZO = ('Quanto tempo leva para entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')
ERP = ('A Convertize integra com o meu ERP?', 'As integrações fazem parte do projeto. No diagnóstico mapeamos os sistemas que você usa e definimos como conectá-los à loja.')
NOVAS = [
 dict(nome='loja', esc=True, img='23-canion-ambar', telas=T_LOJA, tema='', cap_t='Tudo o que a sua loja precisa <span>para vender mais.</span>', titulo='Loja virtual sob medida: layout, checkout e promoções | Convertize',
  desc='Loja virtual com layout sob medida, checkout com Pix, cartão e boleto, promoções e vitrines pelo painel. A Convertize cuida do layout, da plataforma e da implantação.',
  eyebrow='Loja virtual', h1='A loja com a cara da sua marca, pronta para crescer.',
  sub='Nós desenhamos o layout sob medida e entregamos a loja completa: vitrine, checkout e promoções no mesmo painel. Você vende mais hoje e evolui sem trocar de plataforma.',
  fluxo_t='Da vitrine ao pedido', fluxo_s='Cada etapa da compra foi pensada para o seu cliente chegar ao fim sem atrito.',
  fluxo=[('layout-template', 'Layout sob medida', 'Desenhado para a sua marca'), ('search', 'Catálogo e busca', 'O cliente acha o que procura'), ('credit-card', 'Checkout', 'Pix, cartão e boleto na mesma tela'), ('truck', 'Entrega', 'Da loja mais perto ou do centro de distribuição')],
  sit_t='Para cada momento da sua operação', sit=[('shopping-bag', 'Lançamento de coleção'), ('ticket-percent', 'Campanhas e cupons'), ('truck', 'Frete calculado na hora'), ('store', 'Retirada na loja'), ('bell', 'Aviso quando o produto volta'), ('users', 'Preço por grupo de clientes')],
  faq=[('O layout é um tema pronto?', 'Não. Nós criamos o layout da sua loja sob medida, a partir da sua marca, e ele continua valendo em cada página nova que a sua equipe montar.'),
       ('Quais formas de pagamento a loja aceita?', 'Pix, cartão de crédito e boleto na mesma tela de checkout. No diagnóstico definimos com você os meios de pagamento da operação.'),
       ('Consigo mudar a vitrine sem desenvolvedor?', 'Sim. A sua equipe troca banners, monta vitrines e cria landing pages pelo painel.'), ERP, PRAZO],
  ct_h='Vamos criar a loja da sua marca.', ct_p='Um especialista da Convertize conversa com você sobre layout, catálogo e canais.'),
 dict(nome='aplicativo', ordem=['meio', 'fluxo', 'sit', 'logos'], esc=True, img='13-rede-mineral', telas=T_APP, tema='t-dist', cap_t='O aplicativo da sua marca, <span>com a força da sua loja.</span>', titulo='Aplicativo próprio para a sua loja | Convertize',
  desc='Aplicativo próprio da sua marca, com o mesmo catálogo, preço, estoque e checkout da loja virtual, e os pedidos no mesmo painel.',
  eyebrow='Aplicativo próprio', h1='A sua marca na tela inicial do cliente.',
  sub='O aplicativo leva o seu nome e usa o mesmo catálogo, o mesmo preço e o mesmo checkout da loja. Você conquista um canal seu, sem montar outra operação.',
  fluxo_t='Uma loja, dois caminhos', fluxo_s='Site e aplicativo conversam com a mesma plataforma, então tudo o que você configura vale para os dois.',
  fluxo=[('smartphone', 'Aplicativo', 'Publicado em nome da sua marca'), ('package', 'Catálogo', 'O mesmo do site, sem cadastro duplo'), ('credit-card', 'Checkout', 'Pix, cartão e boleto'), ('clipboard-list', 'Painel', 'Os pedidos caem na mesma fila')],
  sit_t='Onde o aplicativo faz diferença', sit=[('users', 'Cliente que compra sempre'), ('store', 'Retirada na loja'), ('tag', 'Mesmas promoções do site'), ('map-pin', 'Lojas perto do cliente'), ('package', 'Acompanhar o pedido'), ('shopping-bag', 'Compra em poucos toques')],
  faq=[('O aplicativo é publicado em nome da minha marca?', 'Sim. Ele vai para a App Store e para o Google Play com o nome e o ícone da sua loja.'),
       ('Preciso cadastrar os produtos de novo?', 'Não. O aplicativo usa a mesma API da loja, então catálogo, preço, estoque e promoções são os mesmos do site.'),
       ('Os pedidos do aplicativo chegam em outro lugar?', 'Não. Eles entram na mesma fila de pedidos do site, no mesmo painel.'), PRAZO],
  ct_h='Vamos colocar a sua marca no celular do cliente.', ct_p='Um especialista da Convertize conversa com você sobre o aplicativo e a loja.'),
 dict(nome='personalizacao', ordem=['fluxo', 'meio', 'sit', 'logos'], esc=True, img='15-falesia-rosada', telas=T_PERS, tema='t-beleza', cap_t='A loja muda no ritmo <span>das suas campanhas.</span>', titulo='Personalização da loja: vitrines, landing pages e preço por grupo | Convertize',
  desc='Personalize a loja pelo painel: vitrines por seções, landing pages, preço por grupo de clientes, catálogo por região e 14 mecânicas de promoção.',
  eyebrow='Personalização da loja', h1='A sua equipe no comando da loja.',
  sub='Vitrines, landing pages, preços e promoções mudam pelo painel, sem abrir chamado. Você lança a campanha no dia certo, com o layout da sua marca.',
  fluxo_t='Da ideia à página no ar', fluxo_s='O caminho de uma campanha, feito pela sua própria equipe.',
  fluxo=[('layout-template', 'Monte a vitrine', 'Seções prontas, na ordem que você quiser'), ('tag', 'Escolha a promoção', '14 mecânicas no painel'), ('users', 'Defina o público', 'Preço por grupo de clientes'), ('globe', 'Publique', 'No ar, com o layout da marca')],
  sit_t='Para cada momento do calendário', sit=[('shopping-bag', 'Troca de coleção'), ('ticket-percent', 'Black Friday'), ('gift', 'Datas comemorativas'), ('users', 'Clube de clientes'), ('map-pin', 'Oferta por região'), ('layout-template', 'Landing page de campanha')],
  faq=[('Preciso de desenvolvedor para mudar a vitrine?', 'Não. Banners, coleções e landing pages são montados por seções, pelo painel.'),
       ('Dá para ter preços diferentes por cliente?', 'Sim. Você define o preço por grupo de clientes, e cada grupo vê a sua condição ao entrar na loja.'),
       ('Consigo esconder produtos de uma região?', 'Sim. A restrição de produto por faixa de CEP mostra em cada região só o que você entrega ali.'), PRAZO],
  ct_h='Vamos dar à sua equipe o comando da loja.', ct_p='Um especialista da Convertize conversa com você sobre vitrines, campanhas e preços.'),
 dict(nome='busca', ordem=['logos', 'meio', 'fluxo', 'sit'], esc=True, img='24-falesia-terracota', telas=T_BUSCA, tema='t-mercado', cap_t='O cliente procura do jeito dele <span>e encontra.</span>', titulo='Busca e navegação: o cliente acha o produto certo | Convertize',
  desc='Busca que lê nome, marca, categoria e palavras-chave do produto, tolera erro de digitação e trabalha com filtros e recomendação por compra conjunta.',
  eyebrow='Busca e navegação', h1='Quem encontra rápido, compra mais.',
  sub='A busca lê o nome, a marca, a categoria e as palavras-chave de cada produto e entende mesmo com erro de digitação. O seu cliente chega ao produto certo em poucos toques.',
  fluxo_t='Da palavra ao produto', fluxo_s='O que acontece entre o cliente digitar e colocar na sacola.',
  fluxo=[('search', 'O cliente digita', 'Do jeito que ele fala'), ('package-search', 'A busca entende', 'Nome, marca, categoria e palavra-chave'), ('tag', 'Os filtros afinam', 'Tamanho, cor, marca e preço'), ('shopping-bag', 'Vai para a sacola', 'Com sugestão do que vai junto')],
  sit_t='Onde a busca resolve', sit=[('search', 'Catálogo grande'), ('pill', 'Nome difícil de escrever'), ('tag', 'Muitas marcas'), ('package', 'Produto com variações'), ('bell', 'Item esgotado'), ('smartphone', 'Compra pelo celular')],
  faq=[('A busca entende erro de digitação?', 'Sim. Ela tolera erros comuns de digitação e leva o cliente ao produto certo.'),
       ('Por onde a busca procura?', 'Pelo nome, pela marca, pela categoria e pelas palavras-chave cadastradas em cada produto.'),
       ('Consigo ensinar um termo novo à busca?', 'Sim. Basta cadastrar o termo como palavra-chave do produto, e a busca passa a encontrá-lo.'), PRAZO],
  ct_h='Vamos encurtar o caminho até o produto.', ct_p='Um especialista da Convertize conversa com você sobre catálogo, busca e filtros.'),
]

PAGINAS = [
 dict(nome='b2c', telas=T_OMNI, tema='t-pet', cap_t='A sua rede vendendo <span>como uma loja só.</span>', tel=True, img='11-cratera-dourada', fluxo_t='Um cliente, todos os canais', fluxo_s='O mesmo catálogo, o mesmo preço e o mesmo estoque, onde quer que o cliente prefira comprar.', titulo='E-commerce B2C e omnichannel: loja própria e lojas físicas juntas | Convertize',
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
 dict(nome='b2b', ordem=['logos', 'meio', 'fluxo', 'sit', 'rec'], img='22-encosta-de-basalto', fluxo_t='Do login à nota fiscal', fluxo_s='Cada etapa da compra corporativa acontece na loja, com as regras que você já combinou com o cliente.', titulo='E-commerce B2B: tabela por cliente, catálogo exclusivo e aprovação | Convertize',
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
 dict(nome='whatsapp', ordem=['zap', 'meio', 'fluxo', 'logos', 'sit'], telas=T_ZAP, tema='t-farmacia', cap_t='A venda inteira <span>dentro da conversa.</span>', img='18-fenda-azul', fluxo_t='Da mensagem ao rastreio', fluxo_s='A conversa vira loja, a loja vira pedido e o pedido volta para a conversa a cada etapa.', titulo='Loja WhatsApp: a loja inteira dentro da conversa | Convertize', zap=True,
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
 dict(nome='pedidos', ordem=['meio', 'fluxo', 'logos', 'sit'], telas=T_PED, tema='t-casa', cap_t='Cada pedido <span>no lugar certo.</span>', img='16-rocha-noturna', fluxo_t='O caminho de cada pedido', fluxo_s='Do pagamento confirmado à entrega, sem planilha e sem telefone no meio.', titulo='Gestão de pedidos e expedição: todos os canais num painel | Convertize',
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
 dict(nome='marketplace', ordem=['meio', 'fluxo', 'sit', 'logos', 'rec'], img='21-fenda-noturna', fluxo_t='Do cadastro do seller ao repasse', fluxo_s='A sua equipe aprova, o seller vende na sua vitrine e o dinheiro se divide sozinho.', titulo='Marketplace próprio: sellers, comissão e repasse automático | Convertize',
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
for p in [x for x in PAGINAS + NOVAS if x['nome'] != 'aplicativo']:  # aplicativo.html agora vem de institucional.py
    pagina(p)
