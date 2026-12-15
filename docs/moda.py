#!/usr/bin/env python3
"""Monta dist/moda.html. Uso: python3 docs/moda.py
(estilos em dist/segmento.css e moda.css; movimento em dist/segmento.js e moda.js)"""
import re
from casca import *

# ---------- as roupas: frente plana, 120 de largura, gancho no topo ----------
CAB = '<path class="q" d="M60 12c0-5 6-5 6-10S56-5 55 1M60 12 24 29M60 12l36 17"/>'
R = {
 'camiseta': '<path class="t" d="M42 22 18 33 3 64l20 10 8-13v84h58V61l8 13 20-10-15-31-24-11c-5 13-31 13-36 0Z"/><path class="l" d="M39 23c5 18 37 18 42 0"/>',
 'listrada': '<path class="t" d="M42 22 18 33 3 64l20 10 8-13v84h58V61l8 13 20-10-15-31-24-11c-5 13-31 13-36 0Z"/><path class="l" d="M39 23c5 18 37 18 42 0M31 62h58M31 74h58M31 86h58M31 98h58M31 110h58M31 122h58M31 134h58M33 50h54M17 46l-4 10M103 46l4 10"/>',
 'camisa': '<path class="t" d="M44 20 20 31 6 122l17 4 9-58v82c18 5 38 5 56 0V68l9 58 17-4-14-91-24-11-16 14Z"/><path class="l" d="M60 34v119M44 20l-5 8 11 17 10-11M76 20l5 8-11 17-10-11M69 72h13v15l-6.500 4-6.500-4zM7 113l17 4M113 113l-17 4"/><g class="d"><circle cx="60" cy="58" r="1.300"/><circle cx="60" cy="80" r="1.300"/><circle cx="60" cy="102" r="1.300"/><circle cx="60" cy="124" r="1.300"/></g>',
 'blazer': '<path class="t" d="M44 19 18 31 5 130l19 4 8-62-5 84c11 5 22 5 33 0 11 5 22 5 33 0l-5-84 8 62 19-4-13-99-26-12-16 70Z"/><path class="l" d="M44 19l-9 33 11 5-7 6 21 34 21-34-7-6 11-5-9-33M60 97v59M35 122h17M68 122h17M72 76h11"/><g class="d"><circle cx="64" cy="106" r="1.700"/><circle cx="64" cy="122" r="1.700"/></g>',
 'vestido': '<path class="t" d="M46 20v14l-7 4c2 14 3 24 5 34L15 178c28 10 62 10 90 0L76 72c2-10 3-20 5-34l-7-4V20c-2 18-26 18-28 0Z"/><path class="l" d="M44 72c10 4 22 4 32 0M50 76l-14 104M60 77v108M70 76l14 104M39 38c12 8 30 8 42 0"/>',
 'calca': '<path class="t" d="M35 26h50l9 154H67L60 78l-7 102H26Z"/><path class="l" d="M34 37h52M60 37v41M60 60c-5 0-7-4-7-23M34 40c1 8 6 12 13 12M86 40c-1 8-6 12-13 12M27 172h26M67 172h26"/>',
 'saia': '<path class="t" d="M38 26h44l20 106c-28 9-56 9-84 0Z"/><path class="l" d="M37 37h46M47 37 37 136M56 37l-4 102M64 37l4 102M73 37l10 99"/>',
 'moletom': '<path class="t" d="M41 23 19 36 5 126l18 4 9-54v74h56V76l9 54 18-4-14-90-22-13C74 4 46 4 41 23Z"/><path class="l" d="M41 23c3 18 35 18 38 0M46 22c5 9 23 9 28 0M32 142h56M40 138l6-26h28l6 26M6 118l18 4M114 118l-18 4M54 37v18M66 37v18"/>',
 'regata': '<path class="t" d="M44 20v13c0 13-5 21-13 25v84h58V58c-8-4-13-12-13-25V20h-7c0 26-18 26-18 0Z"/><path class="l" d="M31 134h58M40 60v74" opacity=".0"/>',
}
roupa = lambda n, cab=True: '<svg class="rp" viewBox="-2 -8 124 198" aria-hidden="true">%s%s</svg>' % (CAB if cab else '', re.sub(r'(\.\d)00', r'\1', R[n]))

ARARA = [('camisa', 'Camisa de linho', '5 cores', 'PP ao GG'), ('calca', 'Calça reta', '4 cores', '36 ao 46'), ('vestido', 'Vestido midi', '3 estampas', 'PP ao G'), ('moletom', 'Moletom com capuz', '6 cores', 'P ao GGG'), ('blazer', 'Blazer de alfaiataria', '3 cores', '36 ao 46'), ('listrada', 'Camiseta listrada', '4 cores', 'PP ao GG'), ('saia', 'Saia plissada', '5 cores', 'PP ao G'), ('regata', 'Regata de treino', '8 cores', 'PP ao GG'), ('camiseta', 'Camiseta básica', '12 cores', 'PP ao XGG')]
arara = ''.join('<li data-n="%s" data-c="%s" data-t="%s">%s</li>' % (n, c, t, roupa(r)) for r, n, c, t in ARARA)

CORES = [('Off-white', '#f4efe5'), ('Areia', '#d8c4a2'), ('Musgo', '#7b8560'), ('Terracota', '#b5583a'), ('Grafite', '#55565a')]
TAM = ['PP', 'P', 'M', 'G', 'GG']
QT = [[12, 18, 24, 9, 4], [6, 14, 20, 11, 3], [2, 8, 16, 7, 0], [3, 9, 13, 5, 1], [15, 21, 27, 12, 6]]
grade = '<div class="md-g" style="--n:5"><span></span>%s%s</div>' % (''.join('<b>%s</b>' % t for t in TAM), ''.join('<em><i style="background:%s"></i>%s</em>%s' % (cor, n, ''.join('<span data-q="%d"%s>%d</span>' % (q, ' class="z"' if not q else '', q) for q in QT[k])) for k, (n, cor) in enumerate(CORES)))

# estoque: o pedido chega, a loja confere o saldo de cada origem e escolhe de onde sai
ORI = [('loja', 'Loja Centro', '2 km', 30, 28), ('loja', 'Loja Jardins', '5 km', 76, 66), ('loja', 'Loja Norte', '14 km', 80, 14), ('caixa', 'Centro de distribuição', '38 km', 20, 86)]
CLI = (48, 52)
mapa = """<div class="rt"><div class="rt-map"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="rua" d="M0 22h100M0 58h100M0 90h100M12 0v100M38 0v100M64 0v100M90 0v100M0 44 100 6M36 100 100 42"/>%s</svg>
  %s<i class="rt-c" style="left:%d%%;top:%d%%">%s<b>Cliente</b></i><i class="rt-dot"></i></div>
 <div class="bt-ui rt-card"><p class="rt-h"><small>Pedido online · <u>#66231</u></small><b>Camisa de linho</b><span><u>Musgo · M</u><em>Entrega</em></span></p>
  <ul>%s</ul><p class="rt-r"><i>%s</i><span></span></p></div></div>""" % (
    ''.join('<path class="rota" d="M%d %dL%d %d"/>' % (x, y, CLI[0], CLI[1]) for *_, x, y in ORI),
    ''.join('<i class="rt-p" style="left:%d%%;top:%d%%" data-x="%d" data-y="%d">%s<b>%s</b></i>' % (x, y, x, y, ic(i), n.replace('Centro de distribuição', 'CD').replace('Loja ', '')) for i, n, d, x, y in ORI),
    CLI[0], CLI[1], ic('house', padrao=False),
    ''.join('<li><span><b>%s</b><small>%s do cliente</small></span><em></em></li>' % (n, d) for _, n, d, *_ in ORI), ic('check'))

LOOK = [(27, 44, 'Blazer de alfaiataria', 389), (60, 74, 'Camiseta listrada', 99), (33, 90, 'Calça jeans reta', 219)]
rs = lambda v: 'R$ ' + str(v)
look = '<figure class="md-foto"><img src="assets/moda.jpg" alt="" width="1000" height="667" loading="lazy">%s</figure><div class="md-lk"><ul>%s</ul><div><span>Look completo</span><b>%s</b></div></div>' % (
    ''.join('<i style="left:%d%%;top:%d%%"></i>' % (x, y) for x, y, *_ in LOOK), ''.join('<li><i>%s</i><span>%s</span><b>%s</b></li>' % (ic('check'), n, rs(v)) for _, _, n, v in LOOK), rs(sum(v for *_, v in LOOK)))

FASES = [('Fundação', 'Loja no ar com a sua cara', 'Layout sob medida, catálogo organizado por grade e integrações com ERP, pagamento e frete. É a base que deixa as próximas coleções mais rápidas.', 'etapa-2-criar'),
         ('Conexão', 'Lojas físicas na mesma operação', 'O estoque de cada loja chega pelo ERP, o pedido sai da loja mais perto e o cliente pode retirar no balcão.', 'omni'),
         ('Expansão', 'Mais canais, mesma identidade', 'Loja WhatsApp, Mercado Livre e TikTok Shop no mesmo painel, com o mesmo catálogo e a mesma identidade.', 'marketplace')]
# ---------- quadros do dia a dia: um cartão por recurso, cada um com a sua demonstração ----------
_sw = [('Off-white', '#f4efe5', 12), ('Areia', '#d8c4a2', 8), ('Musgo', '#7b8560', 5), ('Terracota', '#b5583a', 0), ('Grafite', '#55565a', 9)]
q_var = '<div class="bt-fone"><div class="bt-ui bt-var"><p class="bt-sb"><b>9:41</b><i></i><span></span></p><p class="bt-lh">%s<b>Sua Loja</b>%s</p><div class="bt-vp" style="--c:#f4efe5">%s<span>1/4</span></div><div><small>Camisa de linho</small><b>R$ 229,00</b><p class="bt-cor">Cor: <span>Off-white</span></p><ul class="bt-sw">%s</ul><ul class="bt-tm">%s</ul><p class="bt-est"><i></i><span>12 em estoque</span></p><em class="bt-buy">Adicionar à sacola</em></div></div></div>' % (
    ic('chevron-left'), ic('shopping-bag'), roupa('camisa', False), ''.join('<li data-n="%s" data-q="%d" style="--c:%s"></li>' % (n, q, c) for n, c, q in _sw), ''.join('<li>%s</li>' % x for x in TAM))
_md = [('PP', 88, 72, 68), ('P', 92, 76, 70), ('M', 96, 80, 72), ('G', 102, 86, 74), ('GG', 108, 92, 76)]
q_med = '<div class="bt-ui bt-med"><p><b>Tabela de medidas</b><small>Camisa de linho · em cm</small></p><table><thead><tr><th>Tam.</th><th>Busto</th><th>Cintura</th><th>Compr.</th></tr></thead><tbody>%s</tbody></table><p class="bt-fit"><i></i>Seu tamanho é <b>M</b></p></div>' % ''.join('<tr><td>%s</td><td>%d</td><td>%d</td><td>%d</td></tr>' % x for x in _md)
# promoções: a sacola enche e as mecânicas agem sobre ela (brinde por valor e leve 3, pague 2)
_sc = [('Off-white', '#f4efe5'), ('Areia', '#d8c4a2'), ('Musgo', '#7b8560')]
q_pro = """<div class="bt-ui bt-sac"><p class="sc-h"><b>Sua sacola</b><small></small></p>
 <div class="sc-pg"><p><i>%s</i><span></span></p><u><u></u></u></div>
 <ul>%s<li class="sc-br"><i>%s</i><span><b>Ecobag da coleção</b><small>Brinde · compras acima de R$ 150</small></span><strong>R$ 0</strong></li></ul>
 <p class="sc-t"><span>Total</span><s>R$ 297</s><b></b></p>
 <p class="sc-m"><small>Ativas no painel</small><span>Brinde</span><span>Leve 3, pague 2</span><span>Progressivo</span><span>+11</span></p></div>""" % (
    ic('gift', padrao=False), ''.join('<li><i style="--tecido:%s">%s</i><span><b>Camiseta básica</b><small>%s · M · <u>Leve 3, pague 2</u></small></span><strong>R$ 99</strong></li>' % (c, roupa('camiseta', False), n) for n, c in _sc), ic('gift', padrao=False))
q_vit = '<div class="bt-ui bt-vit"><p><b>Página inicial</b><small>Vitrine de outono</small></p><ol><li class="bt-s1"><i></i>Banner da coleção</li><li class="bt-s2"><i></i>Novidades</li><li class="bt-s3"><i></i>Compre o look</li><li class="bt-s4"><i></i>Mais vendidos</li></ol><em>Publicar</em></div>'
_av = [('Ana', 'Caimento perfeito, comprei o M e serviu certinho.'), ('Júlia', 'O linho é leve e a cor é igual à da foto.'), ('Bruna', 'Chegou rápido e troquei o tamanho sem custo.')]
q_ava = '<div class="bt-ui bt-gg"><small>sualoja.com.br › camisa-de-linho</small><b>Camisa de linho off-white | Sua Loja</b><p><span class="bt-st">★★★★★</span> 4,8 · 126 avaliações · R$ 229,00</p></div><div class="bt-rev">%s</div>' % ''.join('<div class="bt-ui"><span class="bt-st">★★★★★</span><p>%s</p><small>%s</small></div>' % (b, a) for a, b in _av)
q_avi = '<div class="bt-ui bt-avi"><p><i>%s</i><b>Vestido midi</b><small>Tamanho M · Terracota</small><em>Esgotado</em></p><p class="bt-cam">Seu e-mail</p><em class="bt-avb">Avise-me quando voltar</em><p class="bt-avn"><i></i><span><b>O tamanho M voltou</b><br><small>Aviso enviado para ana@email.com</small></span></p></div>' % roupa('vestido', False)
QUADROS = [('var', 'Cor e tamanho na mesma ficha', 'Cada combinação tem a sua foto, o seu preço e o seu estoque.', q_var, ''),
           ('med', 'Tabela de medidas', 'Em cada peça, para o cliente acertar o tamanho e trocar menos.', q_med, ''),
           ('pro', 'Promoções da coleção', 'Brinde, Compre e Ganhe e desconto progressivo, configurados pelo painel.', q_pro, 'cor'),
           ('vit', 'Vitrine por seções', 'Montada pelo painel, sem esperar o desenvolvedor.', q_vit, ''),
           ('ava', 'Avaliações com estrelas', 'As notas das clientes aparecem também no resultado do Google.', q_ava, ''),
           ('avi', 'Avise-me', 'O cliente deixa o contato e é avisado quando o tamanho volta ao estoque.', q_avi, '')]
bento = quadros(QUADROS, 'Recursos para moda')
FAQ = [('Dá para mostrar a tabela de medidas de cada peça?', 'Sim. A tabela de medidas aparece na página do produto, junto da escolha do tamanho, e pode ser diferente para cada peça ou modelagem.'),
       ('Preciso cadastrar cada cor e tamanho como um produto?', 'Não. Cada peça tem uma ficha só, e as combinações de cor, tamanho e modelagem ficam dentro dela. Você controla preço, foto e estoque de cada variação, e o cliente vê apenas o que está disponível.'),
       ('O cliente pode comprar no site e retirar na loja?', 'Pode. O cliente escolhe a loja entre as que têm a peça. O pedido também pode sair da loja mais perto com estoque, calculada pela distância do CEP.'),
       ('Dá para lançar uma coleção sem depender de desenvolvedor?', 'Sim. Depois do go-live, a sua equipe troca banners, monta vitrines e cria landing pages pelo painel. O layout sob medida continua valendo em cada página nova.'),
       ('A Convertize integra com o meu ERP?', 'Integra pela API: estoque e preço de cada loja chegam do seu ERP. As integrações nativas são Bling, Linx Microvix (produtos) e Millennium, e no diagnóstico definimos como conectar os outros sistemas.'),
       ('Consigo vender pelo WhatsApp?', 'Sim. Com a Loja WhatsApp, o cliente abre a loja pelo link da conversa, monta a sacola e paga sem sair do aplicativo. Os avisos do pedido chegam na mesma conversa.'),
       ('Consigo vender também em marketplaces?', 'Sim. Mercado Livre e TikTok Shop ficam no mesmo painel da loja, com o mesmo catálogo.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

TIT = 'E-commerce de moda: grade, coleção e lojas em uma operação | Convertize'
DESC = 'Plataforma de e-commerce para redes de moda, calçados e esporte com loja física: grade de cor e tamanho, envio pela loja mais perto, Clique e Retire, Mercado Livre e TikTok Shop no mesmo painel.'
corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-moda">
    <p class="cv-eyebrow">Moda, calçados e esporte</p>
    <h1 class="cv-h1" id="t-moda">A próxima coleção não pode esperar pela tecnologia.</h1>
    <p class="cv-lg cv-muted">Grade de cor e tamanho, o pedido saindo da loja mais perto e Mercado Livre e TikTok Shop no mesmo painel. A Convertize cuida do layout, da plataforma e da implantação para a sua rede lançar no ritmo da moda.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#recursos">Ver os recursos</a></div>
    <div class="md-arara" aria-hidden="true"><i class="md-barra"></i><ol>%(arara)s</ol><p><b></b><span></span><span></span></p></div>
  </section>

  <figure class="cv-sheet md-gente"><img src="assets/moda-editorial.webp" srcset="assets/moda-editorial-m.webp 1100w, assets/moda-editorial.webp 2400w" sizes="(min-width:1240px) 1200px, 100vw" alt="Mulher agachada na rua, de conjunto bege e bota preta" width="2400" height="1600" loading="lazy"></figure>

  <section class="cv-sheet md-diz">
    <h2 class="cv-h2">Moda tem pressa e tem detalhe.</h2>
    <div><p>Cada peça vira dezenas de combinações de cor e tamanho. Cada estação troca a vitrine inteira. E o cliente espera encontrar na loja física o que viu no celular.</p><p>Quando a plataforma não acompanha, a coleção chega tarde, o estoque encalha e a venda vai para outro lugar.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">O que só quem vende moda precisa resolver</h2><p class="cv-lg cv-muted">Para redes com loja física, a coleção precisa chegar ao site e às lojas ao mesmo tempo.</p></div>
    %(l1)s
    %(l2)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="whatsapp" aria-labelledby="t-whatsapp">
    <div class="cv-head">
      <p class="cv-eyebrow">Loja WhatsApp</p>
      <h2 class="cv-h2" id="t-whatsapp">A vitrine cabe na conversa — e no vídeo.</h2>
    </div>
    @@ZAP@@
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Nenhuma marca muda tudo de uma vez. O projeto começa pela base e cresce conforme a operação pede.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section dk" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia <span>de quem vende moda.</span></h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  %(contato)s
</main>
''' % dict(arara=arara,
    l1=linha('grade', 'Uma ficha por peça, com a grade inteira dentro', 'Cor e tamanho deixam de virar produto repetido. Preço, foto e estoque ficam em cada variação, e o cliente só escolhe o que existe de verdade.', ['Foto e estoque em cada cor e tamanho', 'Aviso quando o tamanho volta'], '<div class="md-cam">%s<p><b></b><span></span></p></div>%s' % (roupa('camisa'), grade)),
    l2=linha('estoque', 'Cada loja vira estoque do e-commerce', 'A peça que falta no centro de distribuição pode estar na loja da esquina. O estoque de cada loja chega pelo ERP, e o pedido sai da loja mais perto que tem a peça ou espera o cliente no balcão.', ['Envio a partir da loja física', 'Compra online com retirada na loja'], mapa, 'inv'),
    l3=linha('look', 'Venda o look, não só a peça', 'Com o Compre Junto, a página da peça já mostra as outras do look. O cliente leva a produção completa sem procurar item por item.', ['Compre Junto com as peças do look', 'Kits com preço próprio'], look),
    fases=fases(FASES), cap=bento, faq=perguntas(FAQ), contato='@@CONTATO@@')

monta('moda', TIT, DESC, corpo, FAQ, 'Vamos planejar a próxima coleção da sua rede.', 'Conte quantas lojas você tem e qual ERP usa. Mostramos a grade, o envio pela loja mais perto e os marketplaces funcionando.', zap=True)
