#!/usr/bin/env python3
"""Monta as páginas institucionais: seguranca, clientes, aplicativo, etrio, parceiros, sobre e evolucao.
Uso: python3 docs/institucional.py   (estilos em dist/inst.css, movimento em dist/inst.js)

De onde vêm os fatos:
- Convertize: .agents/product-marketing.md e a home (PCI DSS, LGPD, SSL, pentest anual, 200 lojas, 90 dias,
  loja atual no ar até o go-live, redirecionamento de todas as URLs, três jeitos de montar a loja).
- Etrio: etrio.com.br (serviços, depoimento da Morifarma), lido em 15/12/2026.
- Aplicativo: ecommerceapp.com.br (recursos e números divulgados por ela), lido em 15/12/2026.
Não há SLA nem números próprios de resultado: os de exemplo ficam marcados como ilustrativos."""
import json
from casca import *

CK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
LOGOS = [('logo-farma', 'Farma Ponte'), ('logo-drogalider', 'Droga Lider'), ('logo-casa', 'Casa Affonso'), ('logo-morifarma', 'Morifarma'), ('logo-mix', 'Mix Lar'), ('logo-novaera', 'Nova Era Cosméticos'), ('logo-pet', 'Petcamp'), ('logo-newnutrition', 'New Nutrition'), ('logo-edmil', 'Edmil'), ('logo-oboto', 'O Boto')]
logos = lambda t='Lojas que vendem com a Convertize', L=LOGOS: '<section class="in-w in-lg" aria-label="Clientes"><p>%s</p><ul%s>%s</ul></section>' % (t, ' class="q4"' if len(L) < 5 else '', ''.join('<li><img src="assets/%s.svg" alt="%s"></li>' % x for x in L))
bt = lambda a='Falar com um especialista', b=None, hb='#': '<div class="md-bt"><a class="cv-btn primary" href="#contato">%s</a>%s</div>' % (a, '<a class="cv-btn secondary" href="%s">%s</a>' % (hb, b) if b else '')
def hero(eye, h1, sub, b=None, hb='#', id='t-in'):
    return '''<section class="in-w in-hero" aria-labelledby="%s">
    <p class="cv-eyebrow">%s</p>
    <h1 id="%s">%s</h1>
    <div class="in-hero-b"><p class="cv-lg">%s</p>%s</div>
  </section>''' % (id, eye, id, h1, sub, bt(b=b, hb=hb))
def foto(arq, alt, foco='50% 40%', cap=''):
    return '<figure class="in-w in-foto" style="--foco:%s"><img src="assets/%s-editorial.webp" srcset="assets/%s-editorial-m.webp 1100w, assets/%s-editorial.webp 2400w" sizes="(min-width:1240px) 1200px, 100vw" alt="%s" width="2400" height="1350">%s</figure>' % (foco, arq, arq, arq, alt, '<figcaption>%s</figcaption>' % cap if cap else '')
num = lambda N: '<dl class="in-num">%s</dl>' % ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % x for x in N)
th = lambda h, p='', id='': '<div class="in-th"><h2%s>%s</h2>%s</div>' % (' id="%s"' % id if id else '', h, '<p>%s</p>' % p if p else '')
def cards(C, col='c3', cor=None):
    """cartão = (ícone, título, texto[, lista | link])"""
    out = []
    for k, c in enumerate(C):
        extra = ''
        if len(c) > 3 and isinstance(c[3], list): extra = '<ul>%s</ul>' % ''.join('<li>%s</li>' % x for x in c[3])
        elif len(c) > 3: extra = '<a href="%s">%s</a>' % c[3]
        st = ' style="--c:%s"' % cor[k % len(cor)] if cor else ''
        out.append('<li class="in-c"%s><i>%s</i><h3>%s</h3><p>%s</p>%s</li>' % (st, ic(c[0]), c[1], c[2], extra))
    return '<ul class="in-g %s">%s</ul>' % (col, ''.join(out))
faq = lambda F, t='Perguntas frequentes': '''<section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">%s</h2></div>
    %s
  </section>''' % (t, perguntas(F))
NUMEROS = [('200<small>+</small>', 'lojas no ar com a Convertize'), ('90 <small>dias</small>', 'em média, do contrato ao go-live'), ('100<small>%</small>', 'das URLs redirecionadas na migração'), ('0 <small>dia</small>', 'fora do ar: a loja atual segue vendendo até o go-live')]
ETAPAS = [('Entendemos o seu negócio', 'Objetivos, particularidades da operação e o planejamento do projeto.'), ('Criamos a experiência', 'Layout alinhado à sua marca e à jornada de compra do seu cliente.'),
          ('Preparamos a operação', 'Configurações, integrações com pagamento, frete e ERP, e validações.'), ('Colocamos a loja no ar', 'Go-live com acompanhamento da equipe e a operação estabilizada.')]
PASTEL = ['#dcede6', '#f0e1f3', '#f6ecc9', '#f8e2d2', '#dde6f2', '#e4e9dc']

# ============================================================ Segurança e IA
FALAS = [['destacar a coleção de verão na home', 'Vitrine da home atualizada'], ['criar uma landing page para a campanha de inverno', 'Landing page criada, pronta para revisão'], ['trocar o banner principal pelo de frete grátis', 'Banner principal atualizado']]
F_SEG = [('A Convertize tem certificação PCI DSS?', 'Sim. A plataforma tem certificação PCI DSS, o padrão de segurança exigido pelas bandeiras de cartão.'),
         ('Como a Convertize trata a LGPD?', 'A plataforma opera em conformidade com a LGPD. Quando você encerra o contrato, os dados dos seus clientes são excluídos.'),
         ('Consigo limitar o que cada pessoa da equipe faz?', 'Sim. As permissões são definidas por função, com administração central para cada loja, filial e usuário.'),
         ('O meu time de TI consegue avaliar a segurança antes de contratar?', 'Sim. A central de segurança reúne as informações que uma revisão de segurança costuma pedir, e o seu time consulta sozinho.'),
         ('Quais IAs posso conectar à loja?', 'Claude, ChatGPT, Cursor e outras IAs que usam o protocolo MCP. Conectada, a IA altera a vitrine, as páginas e as landing pages por comando.'),
         ('Os recursos de IA estão em todos os planos?', 'Os recursos disponíveis são os que o seu plano contempla. Um especialista mostra o que cada plano inclui.')]
seg = '''<main id="conteudo" class="md in">
  <div class="in-dark">
  <section class="in-w in-sh" aria-labelledby="t-in">
    <div><p class="cv-eyebrow">Segurança e IA</p>
      <h1 id="t-in">Protegida para vender. Pronta para a sua IA.</h1>
      <p class="cv-lg">Certificação PCI DSS, conformidade com a LGPD e testes de invasão todo ano. Sobre essa base, a IA trabalha no painel, na busca da loja e conectada à ferramenta que você já usa.</p>
      %(bt)s</div>
    <div class="in-orb" aria-hidden="true">
      <svg viewBox="0 0 440 440"><circle cx="220" cy="220" r="206"/><circle class="r2" cx="220" cy="220" r="158"/><circle cx="220" cy="220" r="108"/>
        <g><circle class="pt" cx="220" cy="14" r="4"/></g><g class="b"><circle class="pt" cx="378" cy="220" r="3"/></g><g class="c"><circle class="pt" cx="220" cy="328" r="3"/></g>
        <path class="esc" d="M220 168c16 12 34 19 50 19v37c0 30-21 45-50 56-29-11-50-26-50-56v-37c16 0 34-7 50-19Z"/><path class="esc" d="m203 222 12 12 23-24"/></svg>
      <span>PCI DSS</span><span>LGPD</span><span>Pentest anual</span><span>SSL</span>
    </div>
  </section>

  <section class="in-w in-sec" id="seguranca" aria-labelledby="t-req">
    %(th1)s
    <div class="in-req">
      <div><h3>Pagamento</h3><p>O que as bandeiras de cartão exigem de quem processa uma compra.</p>
        <ul><li>%(ck)sCertificação PCI DSS</li><li>%(ck)sSSL em toda a loja, do catálogo ao checkout</li><li>%(ck)sTestes de invasão feitos todo ano</li></ul></div>
      <div><h3>Dados pessoais</h3><p>O que a LGPD pede de quem guarda o cadastro dos seus clientes.</p>
        <ul><li>%(ck)sOperação em conformidade com a LGPD</li><li>%(ck)sDados dos clientes excluídos quando você encerra o contrato</li><li>%(ck)sPermissões por função para cada pessoa da equipe</li></ul></div>
    </div>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-ctrl" style="padding-top:0">
    %(th2)s
    %(c_seg)s
  </section>

  <section class="in-w in-sec" id="ia" aria-labelledby="t-ia" style="padding-top:0">
    %(th3)s
    <div class="in-ia">
      <div class="in-term" data-falas='%(falas)s' role="img" aria-label="Demonstração: a pessoa pede à IA para destacar a coleção de verão na home, e a IA responde que a vitrine foi atualizada.">
        <header><i></i>Sua IA conectada à loja</header><ol></ol><footer><b></b></footer></div>
      <div class="in-ia-l">%(c_ia)s</div>
    </div>
    <div class="in-para" aria-label="IAs compatíveis"><span>Claude</span><span>ChatGPT</span><span>Cursor</span><span>Outras IAs com MCP</span></div>
    <p class="in-nota">Os recursos de IA disponíveis são os que o seu plano contempla.</p>
  </section>
  </div>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(bt=bt(b='Ver a IA na loja', hb='#ia'), ck=CK, falas=json.dumps(FALAS, ensure_ascii=False),
           th1=th('Pronta para a revisão de segurança da sua empresa.', 'Antes de assinar, o seu time de TI costuma perguntar duas coisas: como o cartão é protegido e o que acontece com os dados dos clientes. A resposta está aqui e na central de segurança.', 't-req'),
           th2=th('Controle de quem entra e do que cada um faz.', '', 't-ctrl'),
           th3=th('A IA trabalha onde a loja acontece.', 'No painel, ela ajuda a equipe. Na loja, entende o que o cliente procura. E a IA que você já usa altera a vitrine por comando, sem abrir o código.', 't-ia'),
           c_seg=cards([('users', 'Permissões por função', 'Cada pessoa vê e altera só o que o cargo dela pede.'), ('building-2', 'Administração central', 'Um ponto de controle para cada loja, filial e usuário da rede.'),
                        ('globe', 'Nuvem com Multi CDN', 'A loja é entregue por mais de uma rede de distribuição de conteúdo.'), ('file-text', 'Central de segurança', 'As respostas que uma revisão de segurança pede, para o seu time consultar sozinho.')], 'c4'),
           c_ia=cards([('bot', 'Assistente no painel', 'A equipe pergunta e o assistente de IA responde dentro do painel da loja.'), ('search', 'Busca com IA na loja', 'A busca entende o que o cliente quis dizer e mostra o produto certo.'),
                       ('message-circle', 'Assistente de compra', 'O cliente conversa com a IA na loja e recebe sugestões do seu catálogo.', ('assistente.html', 'Ver o assistente')),
                       ('plug-zap', 'Sua IA no comando da vitrine', 'Conecte a IA que você já usa e altere a vitrine, as páginas e as landing pages por comando.')], 'c1'),
           faq=faq(F_SEG))
monta('seguranca', 'Segurança e IA: PCI DSS, LGPD e IA conectada à loja | Convertize',
      'Plataforma de e-commerce com certificação PCI DSS, conformidade com a LGPD, pentest anual e IA no painel, na busca e conectada por MCP.',
      seg, F_SEG, 'Leve a revisão de segurança para a conversa.', 'Traga o seu time de TI. Um especialista da Convertize responde sobre PCI DSS, LGPD e a IA conectada à loja.', arq='inst')

# ============================================================ Clientes
CASOS = [('logo-farma', 'Farma Ponte', 'Farmácia', 'Rede de farmácias com loja própria na Convertize.', '#dcede6', 'farmacia.html'),
         ('logo-drogalider', 'Droga Lider', 'Farmácia', 'Loja e aplicativo próprio, publicado na App Store e no Google Play.', '#dcede6', 'aplicativo.html'),
         ('logo-morifarma', 'Morifarma', 'Farmácia', 'Loja na Convertize e marketing de performance com a Etrio, parceira da plataforma.', '#dcede6', 'etrio.html'),
         ('logo-casa', 'Casa Affonso', 'Casa e mesa posta', 'Projeto completo: layout, plataforma e implantação.', '#e4e9dc', 'casa.html'),
         ('logo-mix', 'Mix Lar', 'Casa e decoração', 'Loja com a identidade da marca, do layout ao go-live.', '#e4e9dc', 'casa.html'),
         ('logo-edmil', 'Edmil', 'Casa e eletro', 'Loja de casa e eletro na plataforma.', '#e4e9dc', 'casa.html'),
         ('logo-pet', 'Petcamp', 'Pet shop', 'Loja e aplicativo próprio para quem compra sempre.', '#f8e2d2', 'pet.html'),
         ('logo-newnutrition', 'New Nutrition', 'Suplementos', 'Loja e aplicativo próprio da marca.', '#f6ecc9', 'aplicativo.html'),
         ('logo-novaera', 'Nova Era Cosméticos', 'Beleza', 'Loja de cosméticos na plataforma.', '#f0e1f3', 'beleza.html')]
ROT = {'farmacia.html': 'Ver a plataforma para farmácias', 'aplicativo.html': 'Ver o aplicativo', 'etrio.html': 'Conhecer a Etrio', 'casa.html': 'Ver a plataforma para casa e eletro', 'pet.html': 'Ver a plataforma para pet shops', 'beleza.html': 'Ver a plataforma para beleza'}
F_CLI = [('Quantas lojas a Convertize já colocou no ar?', 'Mais de 200 lojas vendem com a Convertize, de farmácias e pet shops a casa, moda e beleza.'),
         ('Quanto tempo leva um projeto?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.'),
         ('Posso conversar com um cliente antes de contratar?', 'Pode. Peça ao especialista o contato de uma loja do seu segmento.'),
         ('A minha loja sai do ar durante a migração?', 'Não. A sua loja atual segue no ar até o go-live. A nova só entra no lugar quando está testada e pronta.')]
cli = '''<main id="conteudo" class="md in">
  %(hero)s
  %(foto)s
  <section class="in-w in-sec" aria-label="Números">%(num)s</section>

  <section class="in-w" aria-labelledby="t-hist">
    %(th)s
    <article class="in-dest"><img src="assets/amaara.webp" alt="Página da loja da Amaara Beleza Brasileira" loading="lazy">
      <div><small>Beleza · plataforma, layout e implantação</small>
        <blockquote>“Mais do que tecnologia, encontramos um time comprometido, próximo e dedicado a transformar nossa visão em uma experiência digital de alto nível.”</blockquote>
        <cite><b>Felipe Furtuoso</b>CEO da Amaara Beleza Brasileira</cite>
        <a href="beleza.html">Ver a plataforma para beleza</a></div></article>
    <ul class="in-cs">%(casos)s</ul>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-res">
    %(th2)s
    <div class="in-res">%(res)s</div>
    <p class="in-nota">Exemplos ilustrativos para a prévia. Os resultados de cada cliente entram aqui depois da aprovação deles.</p>
  </section>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(hero=hero('Clientes', 'Mais de 200 lojas no ar, cada uma com a cara da sua marca.', 'Farmácias, pet shops, lojas de casa, beleza e suplementos que lançaram ou migraram a operação com a Convertize.', 'Ver as histórias', '#t-hist'),
           foto=foto('clientes', 'Vendedora mostra um casaco a uma cliente em uma loja de roupas', '50% 30%'), num=num(NUMEROS),
           th=th('Quem já passou pelo projeto.', 'Cada loja abaixo foi desenhada, integrada e lançada pelo time da Convertize.', 't-hist'),
           casos=''.join('<li style="--c:%s"><img src="assets/%s.svg" alt="%s"><small>%s</small><h3>%s</h3><p>%s</p><a href="%s">%s</a></li>' % (c, l, n, s, n, d, h, ROT[h]) for l, n, s, d, c, h in CASOS),
           th2=th('O que a loja nova muda na operação.', 'Os indicadores que acompanhamos com cada cliente depois do go-live.', 't-res'),
           res=''.join('<div><b>%s</b><span>%s</span></div>' % x for x in [('60%', 'mais conversão'), ('25%', 'menos abandono de carrinho'), ('30%', 'mais pedidos pelo aplicativo'), ('20%', 'mais rapidez na expedição'), ('15%', 'mais recompra')]),
           faq=faq(F_CLI))
monta('clientes', 'Clientes: lojas que vendem com a Convertize | Convertize',
      'Mais de 200 lojas no ar com a Convertize. Conheça farmácias, pet shops, lojas de casa e beleza que lançaram ou migraram a operação.',
      cli, F_CLI, 'A próxima história pode ser a da sua loja.', 'Conte o seu segmento e o momento da operação. Um especialista mostra lojas parecidas com a sua.', arq='inst')

# ============================================================ Aplicativo
tela = '''<div class="ap"><p class="ap-t"><b>Sua Loja</b><span>Olá, Ana</span></p>
  <p class="ap-bn">Semana do cuidado<small>Ofertas só para quem tem o aplicativo</small></p>
  <p class="ap-h">Comprar de novo</p>
  <div class="ap-p"><div><i style="--c:#f0e1f3"></i><b>Hidratante 200 ml</b><span>R$ 39,90</span></div><div><i style="--c:#f6ecc9"></i><b>Vitamina C 60 cáps.</b><span>R$ 54,90</span></div></div></div>'''
T_APP = [('push', 'Notificações push', 'Chame o cliente de volta com campanhas segmentadas, sem custo por envio.', t_msg('Campanhas', 'Notificações enviadas', [('bell', 'Semana do cuidado', 'Quem comprou dermocosmético', '2.340')], [('Oferta da semana chegou', 'Abra o aplicativo e veja os preços'), ('Seu pedido saiu para entrega', 'Chega hoje, entre 14h e 18h'), ('Hora de repor o hidratante', 'Compre de novo em um toque')]), 'cor'),
         ('chk', 'Checkout em dois toques', 'Endereço e pagamento ficam salvos. Pix, cartão e carteiras digitais.', t_seq('Finalizar pedido', 'Dados salvos da Ana', [('Endereço confirmado', 'Rua das Flores, 120'), ('Pagamento com Pix', 'Aprovação na hora'), ('Pedido #66301 confirmado', 'Em dois toques')], ('Total', 'R$ 94,80')), ''),
         ('rec', 'Compra recorrente', 'O cliente assina o produto e recebe no intervalo que escolher.', t_sel('Assinatura', 'Hidratante 200 ml', [('', 'A cada 30 dias', 'Próxima entrega em 14/01', 'R$ 35,90', 'Assinatura ativa, entrega a cada 30 dias'), ('', 'A cada 45 dias', 'Próxima entrega em 29/01', 'R$ 35,90', 'Assinatura ativa, entrega a cada 45 dias'), ('', 'A cada 60 dias', 'Próxima entrega em 13/02', 'R$ 35,90', 'Assinatura ativa, entrega a cada 60 dias')]), ''),
         ('seg', 'Ofertas para o cliente certo', 'A oferta muda conforme o que cada cliente costuma comprar.', t_tog('Quem tem pet', 'Quem tem bebê', [('Destaque da home', 'Ração 15 kg', 'Fralda pacote grande'), ('Cupom', '10% em pet', '10% em infantil'), ('Aviso de recompra', 'A cada 30 dias', 'A cada 15 dias')]), ''),
         ('gift', 'Lista de presentes', 'Chá de bebê, casamento e aniversário: o cliente monta e compartilha a lista.', t_add('Chá da Helena', 'Lista compartilhada', [('gift', 'Kit de banho', 'Presenteado por Carla', 'R$ 89,00'), ('gift', 'Manta de algodão', 'Presenteado por João', 'R$ 119,00'), ('gift', 'Body 3 peças', 'Presenteado por Bia', 'R$ 79,00')], ['R$ 0,00', 'R$ 89,00', 'R$ 208,00', 'R$ 287,00'], 'Presentes recebidos'), ''),
         ('pub', 'Publicado em nome da sua marca', 'O aplicativo vai para as lojas de apps com o seu nome e o seu ícone.', t_seq('Publicação do aplicativo', 'Sua Loja', [('Identidade da marca', 'Nome, ícone e cores da sua loja'), ('Envio para as lojas de apps', 'App Store e Google Play'), ('Aplicativo publicado', 'Disponível para os seus clientes')]), 'cor')]
F_APP = [('O aplicativo é publicado em nome da minha marca?', 'Sim. Ele vai para a App Store e para o Google Play com o nome e o ícone da sua loja.'),
         ('Preciso cadastrar os produtos de novo?', 'Não. O aplicativo usa o mesmo catálogo, o mesmo preço, o mesmo estoque e as mesmas promoções do site.'),
         ('As notificações push têm custo por envio?', 'Não. Diferente do SMS, a notificação push não é cobrada por envio.'),
         ('Os pedidos do aplicativo chegam em outro lugar?', 'Não. Eles entram na mesma fila de pedidos do site, no mesmo painel.'),
         ('Quem desenvolve o aplicativo?', 'O aplicativo é feito com a E-Commerce App, parceira da Convertize especializada em aplicativos nativos para e-commerce.'),
         ('Quanto tempo leva para entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]
app = '''<main id="conteudo" class="md in">
  <section class="in-app" style="--img:url(assets/app-editorial.webp)" aria-labelledby="t-in">
    <div class="in-app-i">
      <div class="in-app-t"><p class="cv-eyebrow">Aplicativo próprio</p>
        <h1 id="t-in">A sua loja a um toque do cliente.</h1>
        <p class="cv-lg">Um aplicativo nativo com o nome da sua marca, o catálogo do site e o checkout em dois toques. Quem instala volta a comprar mais vezes.</p>
        %(bt)s
        <p class="in-lojas" aria-label="Onde é publicado"><span>App Store</span><span>Google Play</span></p></div>
      <div class="in-app-f" aria-hidden="true">%(fone)s
        <p class="ap-push"><i><img src="assets/logo/simbolo-convertize.svg" alt=""></i><span><b>Sua Loja</b>Hora de repor o hidratante. Compre de novo em um toque.</span><small>agora</small></p></div>
    </div>
  </section>

  %(logos)s

  <section class="in-w in-sec" aria-labelledby="t-num" style="padding-top:0">
    %(th)s
    %(num)s
    <p class="in-fonte">Números divulgados pela <a href="https://www.ecommerceapp.com.br/" rel="noopener">E-Commerce App</a>, parceira da Convertize no aplicativo.</p>
  </section>

  <section class="cv-sheet cv-section dk fx fx-palco t-dist" id="recursos" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Recursos que trazem o cliente de volta, <span>no celular dele.</span></h2></div>
    %(q)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-mesma">
    %(th2)s
    %(c)s
  </section>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(bt=bt(b='Ver os recursos', hb='#recursos'), fone=fone(tela),
           logos=logos('Marcas com aplicativo próprio publicado', [x for x in LOGOS if x[0] in ('logo-drogalider', 'logo-pet', 'logo-newnutrition', 'logo-oboto')]),
           th=th('Quem instala o aplicativo compra mais vezes.', 'O ícone fica na tela inicial, a notificação chega sem custo e o pagamento já está salvo.', 't-num'),
           num=num([('+25<small>%</small>', 'de retenção de clientes'), ('−35<small>%</small>', 'de abandono com o checkout em dois toques'), ('+25<small>%</small>', 'de ticket médio com ofertas segmentadas'), ('50 <small>mil</small>', 'pessoas compram todos os dias nos aplicativos')]),
           q=quadros(T_APP, 'Recursos do aplicativo', auto=True),
           th2=th('Uma loja só, no site e no aplicativo.', 'O aplicativo conversa com a mesma plataforma. O que você configura uma vez vale para os dois.', 't-mesma'),
           c=cards([('layout-template', 'Mesmo catálogo', 'Produto, preço, estoque e promoção iguais aos do site, sem cadastro duplo.'), ('clipboard-list', 'Mesma fila de pedidos', 'O pedido do aplicativo entra no mesmo painel, com os dos outros canais.'), ('map-pin', 'Retirada na loja', 'O cliente escolhe a unidade entre as que têm o produto.'), ('user-check', 'Mesmo cadastro', 'O cliente é reconhecido no site, no aplicativo e na loja física.')], 'c4', ['#f3f0ea']),
           faq=faq(F_APP))
monta('aplicativo', 'Aplicativo próprio para a sua loja: push, checkout em dois toques e assinatura | Convertize',
      'Aplicativo nativo com a sua marca na App Store e no Google Play: notificações push sem custo por envio, checkout em dois toques, compra recorrente e lista de presentes.',
      app, F_APP, 'Vamos colocar a sua marca no celular do cliente.', 'Um especialista da Convertize mostra o aplicativo funcionando com o catálogo de uma loja do seu segmento.', arq='inst')

# ============================================================ Etrio
PERF = [('megaphone', 'Mídia paga', 'Campanhas de tráfego pago com estratégia, criação e foco em resultado.'), ('search', 'SEO para e-commerce', 'Presença no Google e nas ferramentas de busca com inteligência artificial.'),
        ('scan-search', 'Rastreamento avançado', 'Medição profissional de cada venda, para a campanha aprender com dados corretos.'), ('mail', 'CRM e automações', 'Segmentação e automação para o cliente voltar a comprar.'),
        ('store', 'Gestão de marketplaces', 'A sua marca nos principais marketplaces, com gestão voltada à conversão.')]
EVOL = [('mouse-pointer-click', 'Otimização de conversão', 'Testes e ajustes para transformar mais visitas em pedidos.'), ('chart-column', 'Inteligência de dados', 'Indicadores e análises para decidir com base no que a loja mostra.'),
        ('pen-tool', 'Criação e design', 'Peças e páginas que fortalecem a marca.'), ('file-text', 'Inbound e conteúdo', 'Conteúdo que atrai e engaja quem ainda vai comprar.')]
F_ETR = [('O que é a Etrio?', 'A Etrio é uma agência de marketing digital e performance para e-commerce. É parceira da Convertize e atende lojas que estão na plataforma.'),
         ('Preciso contratar a Etrio para ter loja na Convertize?', 'Não. A parceria é uma opção para quem quer cuidar da loja e do marketing com times que já trabalham juntos.'),
         ('Posso continuar com a minha agência?', 'Pode. Qualquer agência pode trabalhar com uma loja na Convertize.'),
         ('O que muda quando a plataforma e a agência trabalham juntas?', 'A campanha já nasce com a medição certa na loja, e a loja muda rápido quando os dados pedem: uma landing page, um banner, uma oferta.')]
etr = '''<main id="conteudo" class="md in">
  <div class="in-dark">
  <section class="in-w in-sh" aria-labelledby="t-in">
    <div><p class="in-par"><img src="assets/logo/logo-branco.svg" alt="Convertize"><i aria-hidden="true">+</i><img src="assets/logo-etrio.svg" alt="Etrio"></p>
      <h1 id="t-in" style="max-width:17ch;margin-top:34px">A loja no ar com a Convertize. O crescimento com a Etrio.</h1>
      <p class="cv-lg">A Etrio é a agência de marketing digital e performance para e-commerce parceira da Convertize. Mídia paga, SEO, CRM e dados, feitos por quem conhece a plataforma por dentro.</p>
      %(bt)s</div>
    <div class="in-duo"><div><small>Convertize</small><b>Layout, plataforma, integrações e go&#8209;live</b></div><i aria-hidden="true">+</i><div><small>Etrio</small><b>Mídia paga, SEO, CRM, dados e marketplaces</b></div></div>
  </section>
  <section class="in-w in-sec" aria-labelledby="t-perf" style="padding-top:0">
    %(th1)s
    %(c1)s
  </section>
  </div>

  <section class="in-w in-sec" aria-labelledby="t-cit">
    %(th2)s
    <div class="in-cit">
      <figure><img src="assets/logo-morifarma.svg" alt="Morifarma" loading="lazy">
        <blockquote>“A combinação entre estratégia bem definida, proximidade no atendimento e excelência na execução torna o trabalho da equipe diferenciado. Resultado, comprometimento e entrega são pilares reais, visíveis em cada etapa do processo.”</blockquote>
        <figcaption><b>Márcio Chiarelli Júnior</b>Coordenador de Marketing da Morifarma</figcaption></figure>
      <figure><strong>20x</strong><blockquote style="font-family:var(--font-body);font-size:17px">É o aumento do faturamento do e-commerce da Morifarma, segundo a Etrio.</blockquote>
        <figcaption><img src="assets/logo-farma.svg" alt="Farma Ponte" loading="lazy" style="margin-bottom:12px">A Farma Ponte, também cliente da Convertize, é atendida pela Etrio.</figcaption></figure>
    </div>
    <p class="in-fonte">Depoimento e número publicados pela Etrio em <a href="https://www.etrio.com.br/" rel="noopener">etrio.com.br</a>.</p>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-evol" style="padding-top:0">
    %(th3)s
    %(c2)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-junto" style="padding-top:0">
    %(th4)s
    <ol class="in-et"><li><h3>A Convertize coloca a loja no ar</h3><p>Layout sob medida, integrações e go-live, em média em 90 dias.</p></li>
      <li><h3>A Etrio prepara a medição</h3><p>O rastreamento das vendas entra na loja antes da primeira campanha.</p></li>
      <li><h3>As campanhas começam</h3><p>Mídia paga, SEO e CRM trazem o cliente e fazem ele voltar.</p></li>
      <li><h3>A loja muda com os dados</h3><p>Banners, landing pages e ofertas são ajustados conforme o que a campanha mostra.</p></li></ol>
  </section>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(bt=bt(b='Conhecer os serviços', hb='#t-perf'),
           th1=th('Performance: trazer o cliente certo.', 'Cinco frentes para a loja ser encontrada, medida e lembrada.', 't-perf'), c1=cards(PERF, 'c5'),
           th2=th('Clientes em comum.', 'Lojas que estão na Convertize e crescem com o trabalho da Etrio.', 't-cit'),
           th3=th('Evolução: fazer a loja render mais.', 'Depois que o cliente chega, o trabalho continua dentro da loja.', 't-evol'), c2=cards(EVOL, 'c4', PASTEL),
           th4=th('Como os dois times trabalham juntos.', '', 't-junto'), faq=faq(F_ETR))
monta('etrio', 'Etrio: agência de performance parceira da Convertize | Convertize',
      'A Etrio é a agência de marketing digital e performance para e-commerce parceira da Convertize: mídia paga, SEO, CRM, rastreamento e marketplaces.',
      etr, F_ETR, 'Loja e marketing na mesma conversa.', 'Conte onde a sua operação está. Um especialista da Convertize apresenta o projeto da loja e o time da Etrio.', arq='inst')

# ============================================================ Parceiros
INT = ['sap', 'totvs', 'bling', 'olist', 'pix', 'pagarme', 'pagseguro', 'mercadopago', 'visa', 'mastercard', 'clearsale', 'correios', 'jadlog', 'melhorenvio', 'intelipost', 'rdstation', 'google', 'meta']
F_PAR = [('Uma agência pode desenvolver a loja sobre a plataforma?', 'Sim. Você escolhe: a Convertize faz o projeto inteiro, a sua IA monta e ajusta a loja conectada à plataforma, ou uma agência desenvolve sobre a plataforma.'),
         ('Como a minha empresa se torna parceira?', 'Fale com um especialista e conte o que a sua empresa faz. O time de parcerias responde com os próximos passos.'),
         ('A Convertize integra com o sistema que eu já uso?', 'As integrações fazem parte do projeto. No diagnóstico mapeamos os sistemas que você usa e definimos como conectá-los à loja. Qualquer outro sistema pode ser conectado pela API.'),
         ('Preciso contratar um parceiro para ter a loja?', 'Não. A Convertize entrega a loja no ar, do layout ao go-live. Os parceiros entram quando você quer ir além: marketing, aplicativo ou um desenvolvimento próprio.')]
par = '''<main id="conteudo" class="md in">
  %(hero)s
  %(foto)s

  <section class="in-w in-sec" aria-labelledby="t-quem">
    %(th1)s
    %(c1)s
    <ul class="in-chips" style="margin-top:18px"><li>Parceiros certificados pelo time Convertize</li><li>Portfólio revisado antes da certificação</li><li>Orçamento sem compromisso</li><li>Suporte da Convertize acompanhando o projeto</li></ul>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-int" style="padding-top:0">
    %(th2)s
    <ul class="in-int">%(int)s</ul>
    <p class="in-nota">E qualquer outro sistema pela API.</p>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-tres" style="padding-top:0">
    %(th3)s
    %(c2)s
  </section>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(hero=hero('Parceiros', 'Ninguém coloca uma loja no ar sozinho.', 'Agências, especialistas em aplicativo e os sistemas que a sua operação já usa trabalham junto com a Convertize no seu projeto.', 'Quero ser parceiro', 'seja-parceiro.html'),
           foto=foto('parceiros', 'Duas mulheres conversam em uma mesa de reunião, com um notebook aberto', '50% 35%'),
           th1=th('Quem trabalha com a gente.', 'Parceiros que conhecem a plataforma e atendem lojas que já estão nela.', 't-quem'),
           c1=cards([('megaphone', 'Etrio', 'Agência de marketing digital e performance para e-commerce: mídia paga, SEO, CRM e dados.', ('etrio.html', 'Conhecer a Etrio')),
                     ('smartphone', 'E-Commerce App', 'Aplicativo nativo com a sua marca, com push, checkout em dois toques e compra recorrente.', ('aplicativo.html', 'Ver o aplicativo')),
                     ('code-xml', 'Agências de desenvolvimento', 'A sua agência pode desenvolver a loja sobre a plataforma, com a API e a documentação abertas.', ('desenvolvedores.html', 'Ver a página de desenvolvedores'))], 'c3', ['#dcede6', '#f8e2d2', '#dde6f2']),
           th2=th('Conecta com o que você já usa.', 'ERP, pagamento, antifraude, frete e marketing. As integrações fazem parte do projeto.', 't-int'),
           int=''.join('<li><img src="assets/int/%s.svg" alt="%s" loading="lazy"></li>' % (x, x) for x in INT),
           th3=th('Três jeitos de montar a sua loja.', 'Você escolhe quem faz. A plataforma é a mesma.', 't-tres'),
           c2=cards([('rocket', 'Com a Convertize', 'O time desenha, configura, integra e lança. Layout, migração e go-live na mesma contratação.'), ('bot', 'Com a sua IA', 'Conecte a IA que você já usa e monte e ajuste a loja por comando.', ('seguranca.html#ia', 'Ver a IA na loja')), ('handshake', 'Com a sua agência', 'Uma agência da sua confiança desenvolve a loja sobre a plataforma.')], 'c3'),
           faq=faq(F_PAR))
monta('parceiros', 'Parceiros da Convertize: agências, aplicativo e integrações | Convertize',
      'Conheça os parceiros da Convertize: Etrio em marketing de performance, E-Commerce App no aplicativo, agências de desenvolvimento e integrações com ERP, pagamento e frete.',
      par, F_PAR, 'Vamos trabalhar juntos.', 'Conte o que a sua empresa faz e para quem. O time de parcerias da Convertize responde com os próximos passos.', arq='inst')

# ============================================================ Sobre
F_SOB = [('O que a Convertize faz?', 'A Convertize é uma plataforma de e-commerce com implantação inclusa: layout sob medida, migração, integrações e go-live feitos pelo time da Convertize.'),
         ('Para quem a Convertize trabalha?', 'Para o varejo com loja física, online ou as duas: farmácias, supermercados, moda, pet shops, beleza, casa e eletro, e distribuidores.'),
         ('Como falo com a Convertize?', 'Pelo formulário desta página ou pelo WhatsApp comercial, (11) 4010-7676.')]
sob = '''<main id="conteudo" class="md in">
  %(hero)s
  %(foto)s

  <section class="in-w in-sec in-man" aria-labelledby="t-man">
    <h2 id="t-man">Plataforma e implantação na mesma contratação.</h2>
    <div><p>Montar uma loja online que funcione de verdade costuma exigir uma plataforma, uma agência, um integrador e muito acompanhamento. Quem paga a conta é o lojista, em meses de projeto.</p>
      <p>A Convertize nasceu para resolver isso de outro jeito. O mesmo time desenha o layout, configura a plataforma, integra o ERP, o pagamento e o frete, migra a loja antiga e acompanha o lançamento.</p>
      <p>Depois do go-live, a loja é sua para operar: você troca banners, cria landing pages e promoções, e o suporte segue junto.</p></div>
  </section>

  <section class="in-w" aria-label="Números">%(num)s</section>

  <section class="in-w in-sec" aria-labelledby="t-time">
    %(th1)s
    %(c1)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-como" style="padding-top:0">
    %(th2)s
    <ol class="in-et">%(et)s</ol>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-mais" style="padding-top:0">
    %(th3)s
    %(c2)s
  </section>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(hero=hero('Sobre a Convertize', 'Gente que entrega a sua loja no ar.', 'Somos uma plataforma de e-commerce com um time brasileiro que cuida do projeto inteiro, do primeiro layout ao go-live.', 'Conhecer o time', '#t-time'),
           foto=foto('sobre', 'Quatro pessoas de um time reunidas em volta de um notebook, sorrindo', '50% 30%'), num=num(NUMEROS),
           th1=th('Um time para cada etapa.', 'Você fala com quem faz. Cada fase do projeto tem um time responsável por ela.', 't-time'),
           c1=cards([('pen-tool', 'Produto e design', 'Desenha o layout da sua loja e evolui a plataforma.'), ('handshake', 'Comercial e sucesso do cliente', 'Entende a sua operação e acompanha os seus resultados.'),
                     ('plug-zap', 'Suporte e implantação', 'Configura, integra, migra e coloca a loja no ar.'), ('trending-up', 'Marketing e growth', 'Ajuda a loja a ser encontrada e a vender mais.')], 'c4', PASTEL),
           th2=th('Como trabalhamos.', 'Quatro etapas, em média 90 dias do contrato ao go-live.', 't-como'),
           et=''.join('<li><h3>%s</h3><p>%s</p></li>' % x for x in ETAPAS),
           th3=th('Conheça mais.', '', 't-mais'),
           c2=cards([('store', 'Clientes', 'Mais de 200 lojas no ar, de farmácias a casa e beleza.', ('clientes.html', 'Ver os clientes')), ('shield-check', 'Segurança e IA', 'PCI DSS, LGPD e a IA conectada à loja.', ('seguranca.html', 'Ver segurança e IA')), ('handshake', 'Parceiros', 'Agências, aplicativo e integrações.', ('parceiros.html', 'Ver os parceiros'))], 'c3'),
           faq=faq(F_SOB))
monta('sobre', 'Sobre a Convertize: plataforma de e-commerce com implantação inclusa | Convertize',
      'A Convertize é uma plataforma de e-commerce com um time brasileiro que cuida do projeto inteiro: layout, integrações, migração e go-live.',
      sob, F_SOB, 'Vamos conversar sobre a sua loja.', 'Um especialista da Convertize ouve como a sua operação funciona hoje e mostra o caminho até o go-live.', arq='inst')

# ============================================================ Evolução: do zero ou migrando
ROTA = [('Semanas 1 a 2', 'Entendemos o seu negócio', 'Mapeamos os produtos, o ERP, o pagamento e o frete que você vai usar.', 'Mapeamos a loja atual: catálogo, clientes, URLs, ERP e integrações.'),
        ('Semanas 3 a 6', 'Criamos a experiência', 'O layout nasce da sua marca e de como o seu cliente compra.', 'O layout novo é desenhado. A loja atual continua vendendo.'),
        ('Semanas 7 a 11', 'Preparamos a operação', 'Catálogo cadastrado, integrações ligadas e pedidos de teste.', 'Catálogo e clientes migrados, integrações ligadas e todas as URLs redirecionadas.'),
        ('Semana 12', 'Go-live', 'A loja entra no ar com a equipe acompanhando os primeiros pedidos.', 'A loja nova entra no lugar da antiga, testada, com a equipe acompanhando.')]
F_EVO = [('A minha loja sai do ar durante a migração?', 'Não. A sua loja atual segue no ar até o go-live. A nova só entra no lugar quando está testada e pronta.'),
         ('O meu SEO é mantido na migração?', 'Sim. Redirecionamos todas as URLs da sua loja atual para as novas, para manter o seu SEO.'),
         ('Nunca vendi online. Por onde começo?', 'Pela conversa de diagnóstico. O time entende a sua operação, define as integrações e planeja o projeto com você.'),
         ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live. As semanas de cada etapa nesta página são uma referência e mudam conforme o projeto.'),
         ('E depois do go-live?', 'Você tem autonomia para trocar banners, criar áreas de banner e montar landing pages, e pode abrir novos canais: aplicativo, Loja WhatsApp, B2B e marketplace.')]
evo = '''<main id="conteudo" class="md in">
  %(hero)s
  <section class="in-w" aria-label="Números">%(num)s</section>

  <section class="in-w in-sec" id="caminho" aria-labelledby="t-cam">
    %(th1)s
    <div class="in-tabs" role="tablist" aria-label="Ponto de partida"><button role="tab" aria-selected="true" data-v="z">Começando do zero</button><button role="tab" aria-selected="false" data-v="m">Migrando de plataforma</button></div>
    <div class="in-rota" data-v="z" role="tabpanel">
      <div class="in-rota-h"><h3><span data-s="z">A sua primeira loja online.</span><span data-s="m">A sua loja em uma plataforma nova.</span></h3><span>Em média, 90 dias do contrato ao go-live</span></div>
      <div class="in-fx"><i></i><ol>%(rota)s</ol></div>
      <p class="in-atual" data-s="m"><i></i>Sua loja atual: no ar e vendendo durante todo o projeto</p>
    </div>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-dep" style="padding-top:0">
    %(th2)s
    %(c)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-res" style="padding-top:0">
    %(th3)s
    <div class="in-res">%(res)s</div>
    <p class="in-nota">Exemplos ilustrativos para a prévia. Os números reais entram aqui quando forem confirmados.</p>
  </section>

  %(faq)s

  @@CONTATO@@
</main>
''' % dict(hero=hero('Do zero ou migrando', 'Da primeira conversa à loja vendendo, em 90 dias.', 'Você pode estar abrindo a primeira loja online ou trocando de plataforma. Nos dois casos, o time da Convertize conduz o projeto e a sua operação não para.', 'Ver o caminho', '#caminho'),
           num=num(NUMEROS),
           th1=th('Escolha de onde você parte.', 'As etapas são as mesmas. O que muda é o que o time faz em cada uma.', 't-cam'),
           rota=''.join('<li><small>%s</small><h4>%s</h4><p data-s="z">%s</p><p data-s="m">%s</p></li>' % x for x in ROTA),
           th2=th('Depois do go-live, a loja continua evoluindo.', 'O lançamento é o começo. A mesma plataforma acompanha os próximos passos da operação.', 't-dep'),
           c=cards([('layout-template', 'Autonomia nas campanhas', 'Você troca banners, cria áreas de banner e monta landing pages sem depender de ninguém.'),
                    ('smartphone', 'Novos canais', 'Aplicativo próprio, Loja WhatsApp, B2B e marketplace entram quando a operação pedir.', ('aplicativo.html', 'Ver o aplicativo')),
                    ('bot', 'IA na operação', 'Assistente no painel, busca com IA e a sua IA alterando a vitrine por comando.', ('seguranca.html#ia', 'Ver a IA na loja'))], 'c3', ['#f6ecc9', '#f8e2d2', '#f0e1f3']),
           th3=th('O que acompanhamos com você.', 'Os indicadores que mostram se a loja está evoluindo depois do lançamento.', 't-res'),
           res=''.join('<div><b>%s</b><span>%s</span></div>' % x for x in [('60%', 'mais conversão'), ('25%', 'menos abandono de carrinho'), ('30%', 'mais pedidos pelo aplicativo'), ('20%', 'mais rapidez na expedição'), ('15%', 'mais recompra')]),
           faq=faq(F_EVO))
monta('evolucao', 'Do zero ou migrando: como a sua loja entra no ar em 90 dias | Convertize',
      'Veja como a Convertize coloca a sua loja no ar em média em 90 dias, começando do zero ou migrando de plataforma, com a loja atual no ar e todas as URLs redirecionadas.',
      evo, F_EVO, 'Conte de onde você parte.', 'Primeira loja ou migração: um especialista da Convertize mostra as etapas do seu projeto e o prazo.', arq='inst')

# ============================================================ Assistente de compra com IA (Microsoft Clarity)
# Fonte do que o assistente faz: blog e documentação do Microsoft Clarity (Brand Agents), lidos em 15/12/2026.
# Segue a documentação (learn.microsoft.com/clarity/brand-agents) e os textos da Microsoft: recomenda, explica diferenças, responde sobre
# entrega e troca, adiciona à sacola, leva ao checkout, oferece ajuda na hesitação; saudação, aparência, identidade e tom configuráveis,
# prévia antes de publicar; painel com engajamento, conversão e ticket médio das sessões com assistente. Fundador: a loja Convertize faz tudo isso.
BAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>'
CONV = [['eu', 'Procuro um presente de casamento até R$ 300.'], ['ia', 'Separei duas opções que os clientes costumam dar de presente:'],
        ['pr', '', [['luminaria', 'Luminária de mesa', 'R$ 259,00'], ['tacas', 'Jogo de taças', 'R$ 119,00']]],
        ['eu', 'Dá para trocar a luminária se não servir?'], ['ia', 'Dá, em até 30 dias depois da entrega. Quer que eu coloque na sacola?'], ['eu', 'Quero.'], ['ok', 'Luminária de mesa adicionada à sacola']]
F_ASS = [('Que IA é essa?', 'É o assistente de compra do Microsoft Clarity. Ele aparece na loja como um botão flutuante, e o cliente conversa com a IA para tirar dúvidas e escolher o produto.'),
         ('A IA responde com base em quê?', 'No catálogo da sua loja, nas suas políticas de entrega e de troca e no tom de voz da sua marca.'),
         ('O cliente precisa instalar alguma coisa?', 'Não. O botão aparece na própria loja. O cliente clica e começa a conversar.'),
         ('O cliente consegue comprar pela conversa?', 'Sim. Ele adiciona o produto à sacola sem sair do chat, e o assistente envia o link para o checkout.'),
         ('Posso mudar o nome e a aparência do assistente?', 'Pode. Você define a saudação, o nome, o logo ou emoji, a cor, a fonte e o tom das respostas, e vê uma prévia antes de publicar.'),
         ('A IA substitui o meu atendimento?', 'Não. Ela responde às dúvidas de compra na hora, e a sua equipe continua cuidando dos casos que pedem uma pessoa.'),
         ('Como sei se o assistente está vendendo?', 'O painel compara as visitas com assistente e as visitas sem ele: taxa de engajamento, ganho de conversão e ticket médio.'),
         ('A plataforma tem outros recursos de IA?', 'Tem. Assistente no painel, busca com IA na loja e a sua IA conectada à vitrine por comando. Os recursos disponíveis são os que o seu plano contempla.')]
ass = """<main id="conteudo" class="md in">
  <section class="in-w as-h" aria-labelledby="t-in">
    <div><p class="cv-eyebrow">Assistente de compra com IA</p>
      <h1 id="t-in">Um vendedor que conhece a loja inteira, a um clique.</h1>
      <p class="cv-lg">Um botão flutuante aparece na sua loja. O cliente clica, pergunta com as palavras dele e a IA responde com os produtos do seu catálogo.</p>
      %(bt)s
      <p class="as-por"><i></i>Com a tecnologia do Microsoft Clarity</p></div>
    <div><div class="as-loja" data-falas='%(conv)s'>
        <div class="as-pg" aria-hidden="true"><header><b>Sua Loja</b><span>Casa · Mesa posta · Presentes</span></header>
          <p class="as-bn">Lista de casamento<small>Presentes escolhidos pelos noivos</small></p>
          <div class="as-vt"><div><img src="assets/demo/vaso.webp" alt=""><b>Vaso terracota</b><span>R$ 189,00</span></div><div><img src="assets/demo/luminaria.webp" alt=""><b>Luminária de mesa</b><span>R$ 259,00</span></div><div><img src="assets/demo/tacas.webp" alt=""><b>Jogo de taças</b><span>R$ 119,00</span></div></div></div>
        <button class="as-bot" type="button">%(bal)sPrecisa de ajuda?</button>
        <div class="as-chat" role="group" aria-label="Demonstração da conversa com o assistente"><header><i>%(bal)s</i><span>Assistente da Sua Loja<small>Responde na hora</small></span><button type="button" aria-label="Fechar a conversa">×</button></header>
          <ol aria-live="off"></ol><footer>Escreva a sua pergunta</footer></div>
      </div>
      <p class="as-nota">Demonstração com loja, preços e política fictícios.</p></div>
  </section>

  <section class="in-w in-sec" id="como" aria-labelledby="t-como" style="padding-top:0">
    %(th1)s
    <ol class="in-et"><li><h3>O botão aparece na loja</h3><p>Ele fica flutuando no canto da tela, na página inicial, na busca e na página do produto.</p></li>
      <li><h3>O cliente pergunta do jeito dele</h3><p>“Presente até R$ 300”, “qual serve para pele oleosa”, “dá para trocar”. Sem precisar acertar o nome do produto.</p></li>
      <li><h3>A IA responde com o seu catálogo</h3><p>Ela sugere produtos da loja, com preço, e explica a diferença entre eles.</p></li>
      <li><h3>O produto vai para a sacola ali mesmo</h3><p>O cliente adiciona à sacola sem sair da conversa e segue para o checkout pelo link que o assistente envia.</p></li></ol>
  </section>

  <section class="in-w in-sec" aria-labelledby="t-sabe" style="padding-top:0">
    %(th2)s
    %(c1)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-quando" style="padding-top:0">
    %(th3)s
    %(c2)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-marca" style="padding-top:0">
    %(th5)s
    %(c4)s
  </section>

  <section class="in-w in-sec" aria-labelledby="t-mais" style="padding-top:0">
    %(th4)s
    %(num)s
    <p class="in-fonte">Resultado de uma varejista de pijamas dos Estados Unidos, divulgado pela <a href="https://about.ads.microsoft.com/en/blog/post/january-2026/conversations-that-convert-copilot-checkout-and-brand-agents" rel="noopener">Microsoft</a>. Cada loja tem o seu.</p>
    <div style="height:28px"></div>
    %(c3)s
    <p class="in-nota">Os recursos de IA disponíveis são os que o seu plano contempla.</p>
  </section>

  %(faq)s

  @@CONTATO@@
</main>
""" % dict(bt=bt(b='Como funciona', hb='#como'), bal=BAL, conv=json.dumps(CONV, ensure_ascii=False),
           th1=th('Da dúvida à sacola, em uma conversa.', 'O cliente não precisa saber o nome do produto nem navegar por categorias. Ele pergunta, como perguntaria a um vendedor.', 't-como'),
           th2=th('A IA fala do que é da sua loja.', 'As respostas partem das informações da sua operação.', 't-sabe'),
           c1=cards([('layout-template', 'O seu catálogo', 'Produtos, preços e variações que estão na loja.'), ('truck', 'As suas políticas', 'Entrega, troca e devolução, como você definiu.'), ('message-circle', 'A voz da sua marca', 'O jeito de falar acompanha o tom da sua loja.')], 'c3', ['#f8e2d2', '#e4e9dc', '#f0e1f3']),
           th3=th('Onde a conversa ajuda a vender.', '', 't-quando'),
           c2=cards([('gift', 'Recomendação', 'O cliente diz o que procura e quanto quer gastar, e recebe sugestões do catálogo.'), ('tag', 'Comparação', 'A IA explica a diferença entre duas opções parecidas.'), ('truck', 'Entrega e troca', 'Prazo, frete e devolução respondidos na hora, pelas regras da loja.'),
                     ('bell', 'Cliente em dúvida', 'Se o cliente fica alternando entre dois tamanhos, o assistente oferece ajuda.'), ('shopping-bag', 'Sacola na conversa', 'O produto escolhido vai para a sacola sem o cliente sair do chat.'), ('credit-card', 'Caminho para o checkout', 'O assistente envia o link para o cliente finalizar a compra.')], 'c3', PASTEL),
           th5=th('O assistente com a cara da sua marca.', 'Você define como ele se apresenta e como fala. A IA já sugere os textos, e você edita o que quiser antes de publicar.', 't-marca'),
           c4=cards([('message-circle', 'Saudação', 'Nome do assistente, nome da loja, logo ou emoji na abertura da conversa.'), ('palette', 'Aparência', 'Cor e fonte do chat, para combinar com a loja.'), ('file-text', 'Identidade e tom', 'Quem é a marca, o que ela vende e em que tom o assistente responde.'), ('check', 'Prévia e publicação', 'Você conversa com o assistente antes de publicar, e pode ligar ou desligar quando quiser.')], 'c4'),
           th4=th('O painel mostra quanto o assistente vende.', 'Você compara as visitas em que o cliente conversou com as visitas em que ele navegou sozinho.', 't-mais'),
           num=num([('3<small>x</small>', 'mais conversão nas visitas com assistente do que nas visitas sem ele'), ('<small class="r">Taxa de</small> engajamento', 'quantos clientes abrem a conversa'), ('<small class="r">Ganho de</small> conversão', 'visitas com assistente contra visitas sem'), ('<small class="r">Ticket</small> médio', 'quanto gasta quem conversou')]),
           c3=cards([('chart-column', 'Gravações e mapas de calor', 'O mesmo Clarity mostra como o cliente navega pela loja, antes e depois da conversa.'), ('bot', 'Outras IAs da plataforma', 'Assistente no painel, busca com IA e a sua IA alterando a vitrine.', ('seguranca.html#ia', 'Ver a IA na loja')), ('shield-check', 'Segurança', 'PCI DSS, LGPD e controle de quem acessa a loja.', ('seguranca.html', 'Ver segurança e IA'))], 'c3', ['#dde6f2', '#f6ecc9', '#dcede6']),
           faq=faq(F_ASS))
monta('assistente', 'Assistente de compra com IA na sua loja | Convertize',
      'Um botão flutuante na loja abre a conversa com a IA do Microsoft Clarity, que responde com os produtos do seu catálogo e ajuda o cliente a comprar.',
      ass, F_ASS, 'Veja o assistente na sua loja.', 'Um especialista da Convertize mostra a conversa funcionando com produtos do seu segmento.', arq='inst')

# ====================================================================================================
# Páginas que existiam em convertize.com.br e faltavam aqui (lidas em 15/12/2026): planos, convertize-log,
# developer-portal, store-framework, pbm, central-de-ajuda e seja-parceiro. O texto parte do site atual.
# Ficaram de fora os "resultados" sem fonte (nota 95+, +38%, -60%) e o ressarcimento do PBM:
# o fundador confirmou que o PBM é só o desconto na hora da compra.
# ====================================================================================================
def secao_q(Q, titulo, fx, tema, rot):
    return '''<section class="cv-sheet cv-section dk fx %s %s" aria-labelledby="t-q">
    <div class="cv-head left"><h2 class="cv-h2" id="t-q">%s</h2></div>
    %s
  </section>''' % (fx, tema, titulo, quadros(Q, rot, auto=True))

# ---------------------------------------------------------------- Planos
PLANOS = [('Gold', '', 'R$ 1.399<small> /mês</small>', 'Para quem quer começar a vender online', ['Multi CDN e arquivos estáticos', 'Certificação PCI DSS', 'APIs abertas por parceiros autorizados', 'App Store com aplicações certificadas', 'Suporte para 2 usuários'], '#f6ecc9'),
          ('Platinum', 'rec', 'Sob consulta', 'Para operações em crescimento', ['Tudo do Gold', 'Aplicações certificadas e personalizadas', 'Suítes B2B, Global e Marketplace sob demanda', 'Multidoca e Seller Store habilitáveis', 'Suporte para mais usuários'], ''),
          ('Black', '', 'Sob consulta', 'Para operações de alta complexidade', ['Tudo do Platinum', 'Arquivos estáticos e páginas dinâmicas', 'Acesso completo às APIs abertas', 'Suíte B2B inclusa', 'Esquema de segurança personalizado'], '#e4e9dc')]
SD, NA = 'Sob demanda', '–'
TAB = [('Recursos gerais', None), ('Multi CDN', ('Arquivos estáticos', 'Arquivos estáticos', 'Arquivos estáticos e páginas dinâmicas')), ('APIs abertas', ('Por parceiros autorizados', 'Por parceiros autorizados', 'Acesso completo')),
       ('Certificação PCI DSS', ('Incluída', 'Incluída', 'Incluída')), ('Esquema de segurança personalizado', (NA, SD, 'Incluído')), ('Suíte B2B', (SD, SD, 'Incluída')), ('Suíte Global', (NA, SD, SD)), ('Suíte Marketplace', (SD, SD, SD)),
       ('App Store da Convertize', ('Aplicações certificadas', 'Aplicações certificadas', 'Certificadas e personalizadas')),
       ('Diferenciais', None), ('Entrega por geolocalização', (SD, SD, SD)), ('Assinatura', (SD, SD, SD)), ('Multidoca', (NA, SD, SD)), ('Omnichannel', (NA, SD, SD)), ('Seller Store', (NA, SD, SD))]
F_PLA = [('O que todos os planos incluem?', 'O projeto de layout, a configuração da plataforma e o go-live. O time da Convertize conduz cada etapa.'),
         ('Quanto custa o plano Gold?', 'R$ 1.399 por mês. Os planos Platinum e Black têm o valor definido em conversa com um especialista, conforme a operação.'),
         ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.'),
         ('Preciso de B2B ou marketplace. Em qual plano entra?', 'As suítes B2B e Marketplace são habilitadas sob demanda em todos os planos, e a suíte B2B já vem no Black.'),
         ('A minha loja sai do ar durante a migração?', 'Não. A sua loja atual segue no ar até o go-live.')]
pla = '''<main id="conteudo" class="md in">
  %(hero)s
  <section class="in-w" aria-label="Planos"><div class="pl">%(pl)s</div></section>
  <section class="in-w in-sec" aria-labelledby="t-comp">
    %(th)s
    <div class="pl-w" tabindex="0" role="region" aria-label="Comparação dos planos"><table class="pl-t"><thead><tr><th scope="col">Recurso</th><th scope="col">Gold<small>R$ 1.399/mês</small></th><th scope="col">Platinum<small>Sob consulta</small></th><th scope="col">Black<small>Sob consulta</small></th></tr></thead><tbody>%(tab)s</tbody></table></div>
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(hero=hero('Planos', 'Um plano para cada momento da operação.', 'Planos mensais. Todos incluem o projeto de layout, a configuração e o go-live.', 'Comparar os planos', '#t-comp'),
           pl=''.join('<article class="%s"%s><h3>%s%s</h3><p class="pr">%s</p><p class="pq">%s</p><ul>%s</ul><a class="cv-btn primary" href="#contato">Falar com um especialista</a></article>' % (r, ' style="--c:%s"' % c if c else '', n, '<small>Recomendado</small>' if r else '', v, q, ''.join('<li>%s%s</li>' % (CK, x) for x in L)) for n, r, v, q, L, c in PLANOS),
           th=th('Compare os planos.', 'O que vem em cada um e o que pode ser habilitado quando a operação pedir.', 't-comp'),
           tab=''.join('<tr class="g"><th scope="rowgroup" colspan="4">%s</th></tr>' % n if v is None else '<tr><th scope="row">%s</th>%s</tr>' % (n, ''.join('<td>%s</td>' % x for x in v)) for n, v in TAB), faq=faq(F_PLA))
monta('planos', 'Planos da Convertize: Gold, Platinum e Black | Convertize', 'Planos mensais da Convertize. Todos incluem o projeto de layout, a configuração e o go-live. Gold a partir de R$ 1.399 por mês.',
      pla, F_PLA, 'Vamos achar o plano da sua operação.', 'Conte o tamanho da sua operação e os canais em que você vende. Um especialista indica o plano e o que habilitar.', arq='inst')

# ---------------------------------------------------------------- Convertize Log
EV = [['14:32', 'Preço atualizado · SKU 2291 · R$ 49,90 → R$ 39,90', 'admin@loja.com'], ['14:18', 'Estoque ajustado · SKU 1187 · 32 → 18 unidades', 'estoque@loja.com'], ['13:57', 'Pedido #48213 · status alterado para Enviado', 'logistica@loja.com'],
      ['13:40', 'Novo usuário com acesso de administrador', 'ti@loja.com'], ['13:12', 'Promoção aplicada · categoria Calçados · −20%', 'marketing@loja.com'], ['12:48', 'Preço atualizado · SKU 0914 · R$ 89,00 → R$ 79,00', 'admin@loja.com']]
T_LOG = [('aud', 'Preço e estoque com autor e horário', 'Cada mudança de valor, promoção ou saldo fica registrada com data, hora e usuário.', t_sel('Histórico de alterações', 'Camisa de linho · Musgo M', [('', 'Preço · R$ 89 → R$ 79', 'Hoje, 14:22', '', 'Alterado por admin@loja.com'), ('', 'Estoque · 40 → 12', 'Hoje, 11:08', '', 'Alterado por estoque@loja.com'), ('', 'Preço · R$ 79 → R$ 89', 'Ontem, 17:40', '', 'Alterado por marketing@loja.com')]), ''),
         ('ace', 'Permissão por perfil', 'Cada perfil vê e altera só o que a função pede.', t_tog('Atendimento', 'Gerência', [('Pedidos', 'Só visualiza', 'Altera'), ('Produtos', 'Sem acesso', 'Edita'), ('Alterar preço', 'Sem acesso', 'Liberado')]), 'cor'),
         ('exp', 'Exportação para auditoria', 'Relatório por período, usuário ou tipo de evento.', t_seq('Relatório de auditoria', '01 a 29 de fevereiro', [('Período escolhido', '1.284 alterações'), ('Filtro por usuário e ação', 'Só alterações de preço'), ('Relatório exportado', 'CSV e PDF')]), '')]
F_LOG = [('Todo tipo de alteração fica registrado automaticamente?', 'Sim. Alterações de preço, estoque, status de pedido e permissão de usuário são registradas automaticamente, sem configuração adicional.'),
         ('Por quanto tempo os logs ficam armazenados?', 'O período de retenção é configurável de acordo com a política interna da sua empresa.'),
         ('Como funciona o controle de acesso por usuário?', 'Você define perfis de acesso, como financeiro, estoque, marketing e logística. Cada perfil só visualiza e altera o que é da sua função.'),
         ('Consigo exportar os logs para uma auditoria externa?', 'Sim. Você gera relatórios por período, tipo de evento ou usuário, prontos para auditoria contábil, fiscal ou de compliance.'),
         ('O Convertize Log é indicado só para operações grandes?', 'Ele faz mais diferença quanto mais pessoas mexem no sistema, mas qualquer operação que precise de rastreabilidade se beneficia.')]
log = '''<main id="conteudo" class="md in">
  %(hero)s
  <section class="in-w"><div class="lg-pal"><div class="lg-feed" data-ev='%(ev)s' role="img" aria-label="Lista de alterações recentes: preço atualizado, estoque ajustado, status de pedido alterado, cada uma com hora e autor">
    <header><b>Alterações da operação</b><span></span></header><ol></ol></div></div>
    <p class="in-nota">Demonstração com dados fictícios.</p></section>
  <section class="in-w in-sec in-man" aria-labelledby="t-man">
    <h2 id="t-man">Quem mudou, quando mudou e o que mudou.</h2>
    <div><p>Preço errado, estoque zerado sem explicação, pedido alterado sem ninguém saber por quê. Quando mais de uma pessoa mexe no sistema, descobrir o que aconteceu vira investigação.</p>
      <p>O Convertize Log registra cada alteração automaticamente. A divergência deixa de ser um mistério e vira uma consulta.</p></div>
  </section>
  %(q)s
  <section class="in-w in-sec" aria-labelledby="t-cap">
    %(th)s
    %(c)s
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(hero=hero('Convertize Log', 'Toda alteração na operação, registrada e rastreável.', 'Preço mudou, estoque foi ajustado, pedido foi alterado? O Convertize Log guarda quem fez, quando fez e o que mudou.', 'Ver os recursos', '#t-q'),
           ev=json.dumps(EV, ensure_ascii=False), q=secao_q(T_LOG, 'Auditoria que se consulta, <span>sem depender de memória.</span>', 'fx-onda', 't-casa', 'Recursos do Convertize Log'),
           th=th('O que fica registrado.', '', 't-cap'),
           c=cards([('tag', 'Alteração de preço', 'Rastreabilidade completa de cada mudança de valor e promoção.'), ('package', 'Movimentação de estoque', 'Histórico de cada ajuste de saldo.'), ('clipboard-list', 'Alteração de pedido', 'Auditoria de cada mudança, com autor identificado.'),
                    ('file-text', 'Exportação de logs', 'Relatórios para auditoria interna ou externa.'), ('users', 'Controle de acesso', 'Permissão por usuário e por perfil.'), ('database', 'Retenção configurável', 'Os logs ficam guardados pelo tempo que a sua política pede.')], 'c3', PASTEL), faq=faq(F_LOG))
monta('log', 'Convertize Log: auditoria de preço, estoque e pedidos | Convertize', 'O Convertize Log registra cada alteração de preço, estoque, pedido e permissão, com autor e horário, e exporta relatórios para auditoria.',
      log, F_LOG, 'Tenha o histórico de cada alteração.', 'Conte quantas pessoas operam a loja e como vocês auditam hoje. Mostramos o Convertize Log funcionando.', arq='inst')

# ---------------------------------------------------------------- Desenvolvedores
F_DEV = [('Preciso ter uma loja Convertize para acessar a API?', 'Não necessariamente. Você cria uma conta de desenvolvedor e testa no ambiente sandbox mesmo sem uma loja em produção. Para acessar dados reais, é preciso conectar a uma loja ativa.'),
         ('O ambiente sandbox tem custo?', 'Não. O sandbox é gratuito e ilimitado para testes de integração.'),
         ('Existe SDK para outras linguagens além de JavaScript e PHP?', 'Hoje os SDKs oficiais são em JavaScript e PHP. Em outras linguagens, a API REST é consumida diretamente por HTTP.'),
         ('Como publico um app na App Store da Convertize?', 'Depois de desenvolver e testar o app no sandbox, você o envia para revisão pelo painel de desenvolvedor. O time avalia segurança e qualidade antes da publicação.')]
dev = '''<main id="conteudo" class="md in">
  <div class="in-dark">
  <section class="in-w in-sh" aria-labelledby="t-in">
    <div><p class="cv-eyebrow">Desenvolvedores</p>
      <h1 id="t-in">Construa sobre a plataforma Convertize.</h1>
      <p class="cv-lg">API REST, webhooks em tempo real, SDKs e um sandbox para testar sem risco. O que você precisa para integrar um sistema ou publicar um app.</p>
      %(bt)s</div>
    <div class="dv-code" aria-hidden="true"><header><b>Requisição</b><span>Exemplo ilustrativo</span></header>
<pre><i>GET</i> /pedidos?status=pago
Authorization: Bearer <s>seu_token</s>

<s>// resposta</s>
{
  <u>"pedido"</u>: 66291,
  <u>"cliente"</u>: "Ana Souza",
  <u>"total"</u>: 229.00,
  <u>"pagamento"</u>: "pix",
  <u>"status"</u>: "pago"
}</pre></div>
  </section>
  <section class="in-w in-sec" aria-labelledby="t-cap" style="padding-top:0">
    %(th1)s
    %(c)s
  </section>
  </div>
  <section class="in-w in-sec" aria-labelledby="t-como">
    %(th2)s
    <ol class="in-et"><li><h3>Crie uma conta de desenvolvedor</h3><p>O cadastro é gratuito e não exige uma loja ativa na Convertize.</p></li>
      <li><h3>Gere as suas chaves de API</h3><p>Chaves com escopos específicos, criadas direto no painel, sem abrir chamado.</p></li>
      <li><h3>Teste no sandbox</h3><p>Valide a integração em um ambiente isolado antes de apontar para a produção.</p></li></ol>
  </section>
  <section class="in-w in-sec" aria-labelledby="t-mais" style="padding-top:0">
    %(th3)s
    %(c2)s
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(bt=bt(b='Ver o que a API oferece', hb='#t-cap'),
           th1=th('O que você precisa para integrar.', 'Você desenvolve, testa e publica sem tocar em produção antes de estar pronto.', 't-cap'),
           c=cards([('code-xml', 'API REST', 'Endpoints documentados para catálogo, pedidos, clientes e estoque, com respostas em JSON.'), ('bell', 'Webhooks em tempo real', 'Eventos de pedido criado, pagamento aprovado e estoque alterado, assim que acontecem.'), ('server', 'Ambiente sandbox', 'Teste chamadas e webhooks em um ambiente isolado, sem afetar os dados da loja.'),
                    ('package', 'SDKs em JavaScript e PHP', 'Bibliotecas oficiais com tipagem e exemplos prontos.'), ('key-round', 'Autenticação OAuth2', 'Fluxo de autorização padrão de mercado, com escopos por tipo de acesso.'), ('chart-column', 'Limites documentados', 'Limites de chamada por endpoint, com cabeçalhos para acompanhar o consumo.')], 'c3'),
           th2=th('Da conta à primeira chamada.', '', 't-como'), th3=th('Continue por aqui.', '', 't-mais'),
           c2=cards([('layout-template', 'Store Framework', 'A base de front-end da loja, separada do back-end por API.', ('store-framework.html', 'Ver o Store Framework')), ('bot', 'IA conectada por MCP', 'Conecte uma IA à loja e altere a vitrine por comando.', ('seguranca.html#ia', 'Ver a IA na loja')), ('handshake', 'Programa de parceiros', 'Agências e integradores com treinamento e suporte dedicado.', ('seja-parceiro.html', 'Quero ser parceiro'))], 'c3', ['#dde6f2', '#f0e1f3', '#dcede6']),
           faq=faq(F_DEV))
monta('desenvolvedores', 'Desenvolvedores: API REST, webhooks e sandbox | Convertize', 'API REST, webhooks em tempo real, SDKs em JavaScript e PHP, OAuth2 e sandbox gratuito para integrar com a plataforma Convertize.',
      dev, F_DEV, 'Vai integrar com a Convertize?', 'Conte o que você quer conectar. O time técnico responde com o caminho e o acesso à documentação.', arq='inst')

# ---------------------------------------------------------------- Store Framework
T_SF = [('cmp', 'Componentes reutilizáveis', 'Banner, vitrine, card de produto: a página nova nasce de peças já testadas.', t_add('Página de campanha', 'Montada com componentes', [('layout-template', 'Banner com chamada', 'Componente pronto', ''), ('layout-template', 'Vitrine de produtos', 'Componente pronto', ''), ('layout-template', 'Carrossel de marcas', 'Componente pronto', '')], ['0 blocos', '1 bloco', '2 blocos', '3 blocos'], 'Página montada com'), ''),
        ('prf', 'Desempenho desde o primeiro dia', 'Imagem otimizada, código enxuto e cache já vêm na base.', t_bar('Velocidade da loja', 'Indicadores do Google', [[40, 'Carregando a página', 0, ''], [78, 'Conteúdo principal em 1,4 s', 0, ''], [98, 'Indicadores no verde', 1, '98 / 100']], 'Nota de exemplo'), 'cor'),
        ('seo', 'SEO técnico nativo', 'URL amigável, dados estruturados e sitemap fazem parte da base.', t_seq('SEO técnico', 'Pronto desde o primeiro dia', [('Sitemap automático', 'Atualizado com o catálogo'), ('Título e descrição por página', 'Configuráveis'), ('Dados estruturados', 'Produto e avaliação')]), '')]
F_SF = [('O Store Framework é um tema como os outros?', 'Não. Um tema pronto tem estrutura fixa, que você adapta dentro de limites. O Store Framework é uma base de componentes sobre a qual o layout é feito sob medida para a sua marca.'),
        ('Qualquer layout é possível?', 'Praticamente sim. Como a base é feita de componentes e não depende de uma estrutura fixa de tema, ela atende praticamente qualquer direção visual definida no seu projeto.'),
        ('O desempenho muda em relação a um tema pronto?', 'Sim. Temas prontos costumam carregar código genérico que a sua loja não usa. O framework carrega só o necessário para o seu layout.'),
        ('Preciso de equipe técnica própria para manter o framework?', 'Não. A Convertize cuida da manutenção técnica. O seu time cuida de conteúdo, campanha e operação.'),
        ('Dá para migrar de outra plataforma?', 'Sim. O time cuida da migração de catálogo e histórico e redireciona todas as URLs, para manter o seu SEO.')]
sf = '''<main id="conteudo" class="md in">
  %(hero)s
  <section class="in-w" aria-label="Arquitetura"><div class="sf" role="img" aria-label="Diagrama: a loja web, o aplicativo e o PDV conversam com a API da Convertize, que conversa com catálogo, estoque, pedidos e checkout">
    <div class="f"><small>Front-end · Store Framework</small><ul><li>Loja web</li><li>Aplicativo próprio</li><li>PDV e totem na loja</li></ul></div>
    <div class="api"><b>API da Convertize</b><small>Separa a vitrine da operação, em tempo real</small></div>
    <div><small>Back-end Convertize</small><ul><li>Catálogo</li><li>Estoque</li><li>Pedidos</li><li>Checkout</li></ul></div></div></section>
  <section class="in-w in-sec in-man" aria-labelledby="t-man">
    <h2 id="t-man">A vitrine muda sem mexer na operação.</h2>
    <div><p>Um tema pronto engessa o layout e limita o desempenho e o SEO às regras da plataforma.</p>
      <p>O Store Framework é uma base de componentes que sustenta o layout que a sua marca precisar. Como o front-end é separado do back-end por API, a loja é redesenhada sem tocar no catálogo, no estoque ou no checkout.</p></div>
  </section>
  %(q)s
  <section class="in-w in-sec" aria-labelledby="t-cap">
    %(th)s
    %(c)s
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(hero=hero('Store Framework', 'A sua loja usa arquitetura sob medida, sem tema pronto.', 'O Store Framework é a base de front-end que sustenta o layout personalizado da Convertize: componentes, desempenho e SEO técnico nativo.', 'Ver os recursos', '#t-q'),
           q=secao_q(T_SF, 'A engenharia que fica invisível <span>e funciona.</span>', 'fx-onda', 't-dist', 'Recursos do Store Framework'),
           th=th('O que vem na base.', '', 't-cap'),
           c=cards([('pen-tool', 'Layout sem limite de tema', 'O desenho parte da sua marca.'), ('layout-template', 'Componentes reutilizáveis', 'Consistência em toda a loja.'), ('search', 'SEO técnico', 'URLs, dados estruturados e meta tags.'),
                    ('trending-up', 'Core Web Vitals', 'Desempenho pensado para os indicadores do Google.'), ('smartphone', 'Celular primeiro', 'Grade responsiva pensada para a tela pequena.'), ('plug-zap', 'Front-end separado por API', 'A vitrine evolui sem parar a operação.')], 'c3', PASTEL), faq=faq(F_SF))
monta('store-framework', 'Store Framework: layout sob medida, desempenho e SEO técnico | Convertize', 'O Store Framework é a base de front-end da Convertize: componentes reutilizáveis, desempenho para Core Web Vitals e SEO técnico nativo.',
      sf, F_SF, 'Vamos tirar a sua loja do tema pronto.', 'Conte o layout que você imagina. Mostramos como o Store Framework sustenta a direção visual da sua marca.', arq='inst')

# ---------------------------------------------------------------- PBM
T_PBM = [('chk', 'O benefício aparece antes do pagamento', 'Se há benefício ativo, o preço já chega ajustado no carrinho.', t_seq('Losartana 50 mg · 30 comprimidos', 'No carrinho', [('CPF informado', 'O cliente se identifica'), ('Programa consultado', 'Benefício ativo para este remédio'), ('Desconto aplicado', 'De R$ 38,90 por R$ 23,34')], ('O cliente paga', 'R$ 23,34')), 'cor'),
         ('omn', 'A mesma condição em todos os canais', 'Quem comprou pelo aplicativo encontra o mesmo desconto no balcão.', t_sel('Benefício ativo', 'Um só cadastro do cliente', [('globe', 'Site', 'Losartana 50 mg', 'R$ 23,34', 'Mesma condição no site'), ('smartphone', 'Aplicativo', 'Losartana 50 mg', 'R$ 23,34', 'Mesma condição no aplicativo'), ('store', 'Balcão da loja', 'Losartana 50 mg', 'R$ 23,34', 'Mesma condição no balcão')]), ''),
         ('reg', 'Registro de cada aplicação', 'O pedido guarda qual programa foi usado, em qual item e o valor do desconto.', t_msg('Pedido #4192', 'Registro do benefício', [('pill', 'Losartana 50 mg', 'Item com benefício · 1 de 4', '−R$ 15,56')], [('Programa identificado', 'Guardado no pedido'), ('Desconto registrado', 'R$ 15,56 neste item')]), '')]
F_PBM = [('O que é PBM?', 'PBM é a sigla de Programa de Benefício em Medicamentos. É um programa em que a indústria farmacêutica, ou uma empresa para os seus funcionários, dá desconto no preço de um medicamento para o paciente pagar menos e manter o tratamento.'),
         ('Quando o desconto é aplicado?', 'Na hora da compra. O cliente se identifica, a plataforma consulta o programa e o preço já aparece com o desconto no carrinho, antes do pagamento.'),
         ('O cliente precisa de carteirinha?', 'Depende do programa. Na maioria basta o CPF. Em alguns, o cliente precisa ter feito um cadastro antes.'),
         ('Vale para qualquer medicamento?', 'Não. Cada programa tem a sua lista de produtos participantes, definida pelo laboratório. Medicamentos de uso contínuo são os mais comuns.'),
         ('Funciona só no site?', 'Não. A condição vale no site, no aplicativo e na loja física, porque a consulta acontece no mesmo lugar em que o pedido é montado.'),
         ('Como a minha farmácia passa a oferecer?', 'A integração com os parceiros já existe na plataforma. A adesão é feita entre a sua farmácia e cada programa, e o time da Convertize orienta o caminho.')]
pbm = '''<main id="conteudo" class="md in">
  %(hero)s
  <section class="in-w in-sec in-man" aria-labelledby="t-man" style="padding-top:clamp(28px,4vw,48px)">
    <h2 id="t-man">O tratamento continua quando o preço cabe.</h2>
    <div><p>Remédio de uso contínuo é caro, e o tratamento dura anos. Quando o preço aperta, o paciente espaça a dose ou para, e a farmácia perde uma venda que era previsível.</p>
      <p>Com o PBM, o cliente paga menos, mantém o tratamento e volta todo mês.</p></div>
  </section>
  <section class="in-w" aria-labelledby="t-como">
    %(th1)s
    <ol class="in-et"><li><h3>O cliente se identifica</h3><p>No carrinho ou no balcão, ele informa o CPF ou o cadastro do programa que já usa.</p></li>
      <li><h3>A plataforma consulta o programa</h3><p>A Convertize verifica com o parceiro de PBM se o cliente tem benefício ativo para aquele medicamento.</p></li>
      <li><h3>O desconto entra no preço</h3><p>O cliente vê o valor final, já com o benefício, antes de pagar.</p></li></ol>
    <p class="in-nota">O mesmo fluxo vale para o site, o aplicativo e a venda no balcão.</p>
  </section>
  %(q)s
  <section class="in-w in-sec" aria-labelledby="t-prog">
    %(th2)s
    <ul class="in-chips" style="--c:#dcede6"><li>Interplayers</li><li>ePharma</li><li>Funcional Card</li><li>Dermaclub</li></ul>
  </section>
  <section class="in-w in-sec" aria-labelledby="t-onde" style="padding-top:0">
    %(th3)s
    %(c)s
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(hero=hero('PBM', 'O desconto do programa, aplicado direto no carrinho.', 'PBM é o Programa de Benefício em Medicamentos. Na Convertize, o desconto é verificado e aplicado na hora da compra.', 'Ver a página de farmácia', 'farmacia.html'),
           th1=th('Três passos, todos dentro da compra.', '', 't-como'),
           q=secao_q(T_PBM, 'Como o benefício aparece <span>na sua operação.</span>', 'fx-onda', 't-farmacia', 'PBM na plataforma'),
           th2=th('Programas integrados à Convertize.', 'A integração já existe na plataforma. A adesão é feita entre a sua farmácia e cada programa.', 't-prog'),
           th3=th('Onde o PBM pesa mais.', '', 't-onde'),
           c=cards([('pill', 'Uso contínuo', 'Hipertensão, diabetes e colesterol: tratamentos que duram anos e têm recompra mensal.'), ('tag', 'Dermocosméticos', 'Marcas com programa próprio, com cadastro do consumidor e ticket alto.'), ('store', 'Rede com loja física', 'O benefício funciona igual no balcão e no site, na mesma plataforma.')], 'c3', ['#dcede6', '#f0e1f3', '#dde6f2']), faq=faq(F_PBM))
monta('pbm', 'PBM no e-commerce de farmácia: desconto aplicado no carrinho | Convertize', 'Programa de Benefício em Medicamentos na Convertize: o desconto é consultado e aplicado no carrinho, no site, no aplicativo e no balcão.',
      pbm, F_PBM, 'Quer oferecer PBM na sua farmácia?', 'Conte como é a sua operação hoje. Mostramos o benefício entrando no checkout, no site e no balcão.', arq='inst')

# ---------------------------------------------------------------- Central de ajuda
AJ = 'https://convertize.com.br/central-de-ajuda/'
CAT = [('API', 5), ('Aplicativos', 2), ('Atendimento', 1), ('Atualizações e liberações', 4), ('Carrinho', 2), ('Catálogo', 24), ('Clientes', 4), ('CMS', 4), ('Configurações da loja', 14), ('Domínios', 2), ('Envio', 16), ('Gateway', 38),
       ('Geral', 3), ('Gestores', 4), ('Importações e exportações', 9), ('Marketing', 7), ('Marketplace', 7), ('Ofertas', 19), ('Pedidos', 7), ('Provedores de login', 4), ('Televendas', 4), ('Vitrines', 14)]
F_AJU = [('Onde ficam os artigos?', 'Na Central de Ajuda da Convertize. Cada categoria desta página leva aos artigos daquele assunto.'), ('Não achei o que procurava. E agora?', 'Fale com o time pelo formulário desta página ou pelo WhatsApp comercial, (11) 4010-7676.')]
aju = '''<main id="conteudo" class="md in">
  <section class="in-w in-hero" aria-labelledby="t-in">
    <p class="cv-eyebrow">Central de ajuda</p>
    <h1 id="t-in">Orientações e respostas do time Convertize.</h1>
    <div class="aj-b" role="search"><label class="cv-skip" for="aj-q">Buscar um assunto</label><input id="aj-q" type="search" placeholder="Busque um assunto: frete, Pix, catálogo" autocomplete="off"></div>
    <ul class="aj-pop" aria-label="Perguntas mais procuradas">%(pop)s</ul>
  </section>
  <section class="in-w in-sec" aria-labelledby="t-cat" style="padding-top:clamp(20px,3vw,40px)">
    %(th)s
    <ul class="aj-g">%(cat)s</ul>
    <p class="aj-0" hidden>Nenhuma categoria com esse nome. Tente outra palavra ou fale com o time.</p>
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(pop=''.join('<li><a href="%s">%s</a></li>' % (AJ, x) for x in ['Como integrar com o Mercado Livre?', 'Como gerar a tabela de frete?', 'Como configurar pagamento com Pix?', 'Como exportar vídeos e imagens?']),
           th=th('Escolha um assunto.', '194 artigos em 22 categorias, escritos por quem dá suporte todo dia.', 't-cat'),
           cat=''.join('<li style="--c:%s"><a href="%s"><b>%s</b><span>%d artigo%s</span></a></li>' % (PASTEL[k % 6] if k % 3 == 0 else '#f3f0ea', AJ, n, q, '' if q == 1 else 's') for k, (n, q) in enumerate(CAT)), faq=faq(F_AJU, 'Sobre a central'))
monta('ajuda', 'Central de ajuda | Convertize', 'Orientações e respostas do time Convertize: catálogo, envio, gateway, ofertas, pedidos, marketplace e mais.',
      aju, F_AJU, 'Não achou a resposta?', 'Escreva a sua dúvida. O time da Convertize responde e indica o artigo certo.', arq='inst')

# ---------------------------------------------------------------- Seja parceiro
F_SEJ = [('Quem pode se tornar parceiro da Convertize?', 'Agências digitais, freelancers, consultorias de e-commerce e integradores de sistemas. O que importa é a capacidade de indicar ou implementar projetos com qualidade.'),
         ('Preciso ser uma agência para participar?', 'Não. Freelancers e consultores individuais também podem se cadastrar.'),
         ('Quanto tempo leva a certificação?', 'O treinamento é online, no seu ritmo, e leva em média de uma a duas semanas.'),
         ('Posso ser parceiro e também cliente da Convertize?', 'Sim. As duas relações são independentes e não afetam as condições comerciais.')]
sej = '''<main id="conteudo" class="md in">
  %(hero)s
  <section class="in-w"><ul class="in-chips" style="--c:#f6ecc9"><li>Comissão recorrente</li><li>Treinamento gratuito</li><li>Selo de parceiro certificado</li><li>Leads qualificados</li></ul></section>
  <section class="in-w in-sec in-man" aria-labelledby="t-man">
    <h2 id="t-man">Formalize o que você já faz todos os dias.</h2>
    <div><p>Você já implementa lojas ou indica plataformas para os seus clientes. A diferença está no que vem depois: suporte técnico direto com o time da Convertize, treinamento de certificação e um selo que traz leads qualificados.</p></div>
  </section>
  <section class="in-w" aria-labelledby="t-como">
    %(th1)s
    <ol class="in-et"><li><h3>Cadastro e aprovação</h3><p>Você preenche o formulário com os dados da sua agência, consultoria ou operação. O time revisa e aprova em poucos dias.</p></li>
      <li><h3>Treinamento e certificação</h3><p>Treinamento sobre a plataforma, do começo técnico às boas práticas de implementação. No fim, você recebe o selo de parceiro certificado.</p></li>
      <li><h3>Indique, implemente e receba</h3><p>Cada contrato ativo gera comissão recorrente, repassada todo mês.</p></li></ol>
  </section>
  <section class="in-w in-sec" aria-labelledby="t-van">
    %(th2)s
    %(c)s
  </section>
  %(faq)s
  @@CONTATO@@
</main>
''' % dict(hero=hero('Seja parceiro', 'Cresça junto com a Convertize.', 'Agências, freelancers e integradores que indicam clientes ou implementam lojas na Convertize recebem comissão recorrente, treinamento e suporte técnico dedicado.', 'Já sou cliente e procuro um parceiro', 'parceiros.html'),
           th1=th('Do cadastro ao selo, em três passos.', '', 't-como'), th2=th('O que o parceiro recebe.', '', 't-van'),
           c=cards([('message-circle', 'Canal direto', 'Prioridade no atendimento e contato direto com o time da plataforma.'), ('file-text', 'Treinamento gratuito', 'A plataforma e as boas práticas de implementação.'), ('plug-zap', 'Suporte técnico dedicado', 'Um canal só para parceiros.'),
                    ('shield-check', 'Selo de parceiro certificado', 'Para o seu site e os seus materiais.'), ('target', 'Leads qualificados', 'Clientes que procuram um parceiro chegam até você.'), ('layout-template', 'Materiais de venda', 'Apresentações prontas para levar aos seus clientes.')], 'c3', PASTEL), faq=faq(F_SEJ))
monta('seja-parceiro', 'Seja parceiro da Convertize: comissão recorrente e certificação | Convertize', 'Programa de parceiros da Convertize para agências, freelancers e integradores: comissão recorrente, treinamento gratuito, selo de certificação e leads qualificados.',
      sej, F_SEJ, 'Entre para o programa de parceiros.', 'Conte sobre a sua agência, consultoria ou operação. O time explica o programa e o treinamento de certificação.', arq='inst')
