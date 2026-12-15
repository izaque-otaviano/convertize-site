#!/usr/bin/env python3
"""Monta dist/pet.html. Uso: python3 docs/pet.py
(estilos em dist/segmento.css e pet.css; movimento em dist/segmento.js e pet.js)"""
import json
from casca import *

# ---------- abertura: um pet por vez e a vitrine filtrada para ele ----------
PETS = [('dog', [], 'Cachorro', ['Cachorro', 'Porte médio', 'Adulto'], [('Ração adulto raças médias 15 kg', 'R$ 219,90'), ('Antipulgas 10 a 25 kg', 'R$ 89,90'), ('Petisco dental · 7 unidades', 'R$ 24,90')]),
        ('cat', [0], 'Gato', ['Gato', 'Castrado', 'Adulto'], [('Ração gatos castrados 10 kg', 'R$ 189,90'), ('Areia higiênica 4 kg', 'R$ 29,90'), ('Sachê sabor frango 85 g', 'R$ 3,49')]),
        ('bird', [], 'Pássaro', ['Pássaro', 'Calopsita'], [('Mistura de sementes 500 g', 'R$ 19,90'), ('Bebedouro 150 ml', 'R$ 12,90'), ('Poleiro natural', 'R$ 15,90')]),
        ('fish', [0], 'Peixe', ['Peixe', 'Água doce'], [('Ração em flocos 50 g', 'R$ 14,90'), ('Condicionador de água 100 ml', 'R$ 18,90'), ('Filtro interno 300 L/h', 'R$ 64,90')]),
        ('rabbit', [], 'Coelho', ['Coelho', 'Adulto'], [('Feno 500 g', 'R$ 16,90'), ('Ração para coelhos 1,5 kg', 'R$ 39,90'), ('Bebedouro 500 ml', 'R$ 22,90')])]
pets = ''.join('<li data-k="%d">%s<span>%s</span></li>' % (k, ic(i, cls='lu'), n) for k, (i, f, n, _, _) in enumerate(PETS))
dados = json.dumps([[c, p] for _, _, _, c, p in PETS], ensure_ascii=False).replace('"', '&quot;')
vitrine = '<div class="pe-vt" data-d="%s"><p class="pe-ch"></p><ul>%s</ul><p class="pe-ct"></p></div>' % (dados, ('<li><i>%s</i><span></span><b></b></li>' % ic('package')) * 3)

# ---------- recursos ----------
SACO = '''<svg class="rp pe-saco" viewBox="0 0 140 180" aria-hidden="true"><defs><clipPath id="pe-dentro"><path d="M30 40h80l8 128a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6Z"/></clipPath></defs>
<path class="t" d="M30 40h80l8 128a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6Z"/><g clip-path="url(#pe-dentro)"><rect class="nv" x="16" y="58" width="110" height="130"/></g>
<path class="l" d="M30 40h80l8 128a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6Z"/><path class="t" d="M30 40l4-18h72l4 18Z"/><path class="l" d="M38 22v18M46 22v18M54 22v18M62 22v18M70 22v18M78 22v18M86 22v18M94 22v18M102 22v18"/>
<path class="t o" d="M44 70h52v40H44Z"/><path class="l o" d="M52 82h36M52 92h24"/><path class="l" d="M44 126h52M44 136h40"/></svg>'''
ass = '''<div class="pe-fr">%s</div><div class="pe-as"><b>Ração adulto 15 kg</b><small>Assinatura ativa · 10%% de desconto</small>
  <div class="pe-fq"><span>15 dias</span><span class="on">30 dias</span><span>45 dias</span></div>
  <ol>%s</ol><p></p></div>''' % (SACO, '<li></li>' * 30)
FILT = [('Espécie', ['Cachorro', 'Gato']), ('Porte', ['Pequeno', 'Médio', 'Grande']), ('Idade', ['Filhote', 'Adulto', 'Sênior'])]
busca = '''<div class="pe-bx"><div class="pe-q">%s<span>ração</span></div>
  <div class="pe-fl">%s</div>
  <p class="pe-n"><b></b> produtos</p>
  <ul><li><i>%s</i><span><b>Ração adulto raças médias 15 kg</b><small>Cachorro · médio · adulto</small></span></li><li><i>%s</i><span><b>Ração light raças médias 10,1 kg</b><small>Cachorro · médio · adulto</small></span></li></ul></div>''' % (
    ic('search'), ''.join('<div><small>%s</small>%s</div>' % (t, ''.join('<span>%s</span>' % o for o in op)) for t, op in FILT), ic('package'), ic('package'))
LOJAS = [('Loja Jardim', '1,8 km', 'Em estoque'), ('Loja Centro', '4,2 km', 'Em estoque'), ('Loja Norte', '9,6 km', 'Últimas unidades')]
entrega = '''<div class="pe-en"><div class="pe-cep">%s<span>CEP</span><b></b><u></u></div>
  <ul>%s</ul>
  <div class="pe-op"><p><b>Entrega hoje</b><small>até 19h, saindo da Loja Jardim</small></p><p><b>Ou retire na loja</b><small>pronto em 2h, sem frete</small></p></div></div>''' % (
    ic('map-pin') if os.path.exists(os.path.join(AQUI, 'lucide', 'map-pin.svg')) else ic('store'), ''.join('<li><i>%s</i><span><b>%s</b><small>%s</small></span><em>%s</em></li>' % (ic('store'), n, d, e) for n, d, e in LOJAS))

FASES = [('Fundação', 'A loja no ar com o pé direito', 'Varejo e atacado na mesma plataforma, catálogo organizado por espécie, porte e idade, promoções e gestão de pedidos.', 'etapa-2-criar'),
         ('Expansão', 'Lojas e online como um só', 'Entrega pela loja mais perto, retirada no balcão, venda assistida e as assinaturas rodando no automático.', 'omni'),
         ('Inteligência', 'Dados para vender mais', 'Recomendação pelo histórico do pet, campanhas na sua própria mídia e lembretes na hora da recompra.', 'b2c')]
# ---------- quadros do dia a dia (padrão telas-demo: seis cartões iguais, tela no palco) ----------
I_CX, I_CK = ic('package'), ic('check')
_ps = [('3 kg', '64,90', '21,63', 18), ('10,1 kg', '169,90', '16,82', 7), ('15 kg', '219,90', '14,66', 12)]
q_var = """<div class="pq-fone"><div class="bt-ui pq-pdp"><p class="pq-sb"><b>9:41</b><i></i><span></span></p><div class="pq-ph">%s</div>
 <small>Ração adulto raças médias</small><b class="pq-pr">R$ <u>219,90</u></b><small class="pq-kg">R$ <u>14,66</u> por kg</small>
 <p class="pq-lb">Sabor</p><ul class="pq-ch"><li class="on">Frango</li><li>Carne</li><li>Cordeiro</li></ul>
 <p class="pq-lb">Peso</p><ul class="pq-ch pq-ps">%s</ul><p class="pq-es"><i></i><span></span></p></div></div>""" % (
    SACO.replace('pe-dentro', 'pe-dentro2'), ''.join('<li data-p="%s" data-k="%s" data-q="%d">%s</li>' % (p, k, q, n) for n, p, k, q in _ps))
q_avi = """<div class="bt-ui pq pq-avi"><p class="pq-it"><i>%s</i><span><b>Areia higiênica 4 kg</b><small>Sem perfume</small></span><em>Esgotado</em></p>
 <p class="pq-cam">Seu e-mail</p><em class="pq-bt">Avise-me quando voltar</em>
 <p class="pq-av"><i></i><span><b>A areia higiênica voltou</b><small>Aviso enviado para ana@email.com</small></span></p></div>""" % I_CX
_kt = [('Ração 15 kg', '219,90'), ('Antipulgas', '89,90'), ('Petisco dental', '24,90')]
q_kit = """<div class="bt-ui pq pq-kit"><p class="pq-h"><b>Compre junto</b><small>Quem leva a ração também leva</small></p><ul>%s</ul>
 <p class="pq-tt"><span>Levando os 3</span><s>R$ 334,70</s><b>R$ 309,90</b></p><p class="pq-ec"><i>%s</i>Economia de R$ 24,80 no kit</p></div>""" % (
    ''.join('<li><u>%s</u><i>%s</i><span><b>%s</b></span><strong>R$ %s</strong></li>' % (I_CK, I_CX, n, v) for n, v in _kt), ic('tag'))
_jn = [('Hoje', '14h–18h', 'R$ 9,90', 3), ('Hoje', '18h–21h', 'R$ 12,90', 5), ('Amanhã', '8h–12h', 'R$ 7,90', 8)]
q_ent = """<div class="bt-ui pq pq-ent"><p class="pq-h"><b>Entrega agendada</b><small>Sai da Loja Jardim · 1,8 km</small></p><ul>%s</ul>
 <p class="pq-ok"><i>%s</i><span></span></p></div>""" % (''.join('<li data-t="%s, entre %s"><span><b>%s</b><small>%s</small></span><strong>%s</strong><em data-v="%d">%d vagas</em></li>' % (d.lower(), h.replace('–', ' e '), d, h, v, n, n) for d, h, v, n in _jn), I_CK)
q_ata = """<div class="bt-ui pq pq-ata"><p class="pq-sg"><span class="on">Tutor</span><span>Revendedor</span></p>
 <p class="pq-it"><i>%s</i><span><b>Ração adulto 15 kg</b><small class="pq-un">1 unidade</small></span></p>
 <p class="pq-tt"><span class="pq-tb">Preço de varejo</span><b>R$ 219,90</b></p>
 <ul class="pq-rg"><li><span>Pedido mínimo</span><b>R$ 800,00</b></li><li><span>Vendido em múltiplos de</span><b>4 sacos</b></li></ul></div>""" % I_CX
q_rx = """<div class="bt-ui pq pq-rx"><p class="pq-it"><i>%s</i><span><b>Anti-inflamatório veterinário</b><small>10 comprimidos</small></span><em>Exige receita</em></p>
 <div class="pq-up"><i>%s</i><p class="a"><b>Anexar receita veterinária</b><small>Foto ou PDF, até 4 MB</small></p><p class="b"><b>receita_thor.pdf</b><u><u></u></u></p><em>%s</em></div>
 <p class="pq-pd"><small>Painel · Pedido #66240</small><b>Receita anexada ao pedido</b><span>A equipe confere antes de separar</span></p></div>""" % (ic('pill'), ic('upload', padrao=False), I_CK)
QUADROS = [('var', 'Peso e sabor na mesma ficha', 'Cada variação tem o seu preço e o seu estoque.', q_var, ''),
           ('kit', 'Compre junto', 'A ração puxa o antipulgas e o petisco, com preço de kit.', q_kit, 'cor'),
           ('ent', 'Entrega agendada', 'O tutor escolhe a janela, e cada janela tem limite de pedidos.', q_ent, ''),
           ('avi', 'Avise-me', 'O tutor deixa o contato e é avisado quando o produto volta.', q_avi, ''),
           ('ata', 'Varejo e atacado', 'Tutor e revendedor na mesma loja, cada um com o seu preço.', q_ata, ''),
           ('rx', 'Remédio com receita', 'A receita veterinária chega anexada ao pedido.', q_rx, '')]
FAQ = [('Como funciona a assinatura de ração?', 'O tutor escolhe o produto e a frequência, ganha o desconto de assinante e recebe a reposição no automático, com cobrança recorrente. Ele pode mudar a frequência ou pausar quando quiser.'),
       ('O pedido sai da loja mais perto do cliente?', 'Sim. A plataforma identifica o endereço e direciona o pedido para a unidade ou o centro de distribuição mais próximo, o que permite entrega no mesmo dia.'),
       ('O cliente pode comprar online e retirar na loja?', 'Pode. O estoque das lojas e do site fica sincronizado, e o cliente busca no balcão quando o pedido estiver separado.'),
       ('Dá para vender remédio que exige receita?', 'Sim. O cliente envia a receita veterinária no pedido e a sua equipe valida antes de liberar o envio.'),
       ('Atendo varejo e atacado na mesma loja?', 'Sim. O tutor e o revendedor compram na mesma plataforma, cada um com o seu catálogo, preço e condição.'),
       ('Quanto tempo leva para a loja entrar no ar?', 'Em média, 90 dias do contrato ao go-live, passando por diagnóstico, personalização, implantação e lançamento.')]

corpo = '''<main id="conteudo" class="md">
  <section class="cv-sheet md-h" aria-labelledby="t-pet">
    <p class="cv-eyebrow">Petshop e agropet</p>
    <h1 class="cv-h1" id="t-pet">O e-commerce que faz o tutor voltar todo mês.</h1>
    <p class="cv-lg cv-muted">Assinatura de ração e remédio, vitrine filtrada por espécie e porte, entrega pela loja mais perto e retirada no balcão. A Convertize cuida do layout, da plataforma e da implantação.</p>
    <div class="md-bt"><a class="cv-btn primary" href="#contato">Falar com um especialista</a><a class="cv-btn secondary" href="#recursos">Ver os recursos</a></div>
    <div class="pe-palco" aria-hidden="true"><ol>%(pets)s</ol>%(vitrine)s</div>
  </section>

  <figure class="cv-sheet md-gente"><img src="assets/pet-editorial.webp" srcset="assets/pet-editorial-m.webp 1100w, assets/pet-editorial.webp 2400w" sizes="(min-width:1240px) 1200px, 100vw" alt="Mulher segurando um cachorro branco no colo, ao pôr do sol" width="2400" height="1600" loading="lazy"></figure>

  <section class="cv-sheet md-diz">
    <h2 class="cv-h2">Ração acaba, remédio tem hora.</h2>
    <div><p>O tutor compra quase sempre a mesma coisa, para o mesmo pet, todo mês. Quando a ração acaba antes da hora, ele compra onde estiver mais perto.</p><p>Com assinatura, entrega rápida e a loja física vendendo junto, a recompra fica com você.</p></div>
  </section>

  <section class="cv-sheet cv-section" id="recursos" aria-labelledby="t-recursos">
    <div class="cv-head left"><h2 class="cv-h2" id="t-recursos">O que faz um petshop online vender todo mês</h2><p class="cv-lg cv-muted">Recompra no automático, a vitrine certa para cada pet e entrega sem espera.</p></div>
    %(l1)s
    %(l2)s
    %(l3)s
  </section>

  <section class="cv-sheet cv-section" id="fases" aria-labelledby="t-fases">
    <div class="cv-head"><h2 class="cv-h2" id="t-fases">Um caminho em três fases</h2><p class="cv-lg cv-muted">Comece com a base e una as lojas ao online no ritmo da sua rede.</p></div>
    %(fases)s
  </section>

  <section class="cv-sheet cv-section dk fx fx-onda t-pet" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia <span>de um petshop.</span></h2></div>
    %(cap)s
  </section>

  <section class="cv-sheet cv-section" id="perguntas" aria-labelledby="t-perguntas">
    <div class="cv-head"><h2 class="cv-h2" id="t-perguntas">Perguntas frequentes</h2></div>
    %(faq)s
  </section>

  @@CONTATO@@
</main>
''' % dict(pets=pets, vitrine=vitrine,
    l1=linha('ass', 'A ração chega antes de acabar', 'O tutor escolhe a frequência uma vez e ganha o desconto de assinante. A reposição sai sozinha, com cobrança automática, e a sua receita fica previsível.', ['Ração, remédio e petisco por assinatura', 'Desconto fixo para assinantes'], ass),
    l2=linha('filtro', 'A vitrine certa para cada pet', 'Espécie, porte, idade e necessidade viram filtros simples. Do filhote ao sênior, do castrado ao alérgico, o tutor chega ao produto certo em poucos toques.', ['Filtros por espécie, porte e idade', 'Busca por marca e necessidade'], busca, 'inv'),
    l3=linha('entrega', 'Da loja mais perto, no mesmo dia', 'A plataforma identifica o endereço do tutor e manda o pedido para a unidade mais próxima com estoque. Ele recebe no mesmo dia ou passa para buscar.', ['Entrega pela loja mais próxima', 'Retirada na loja com estoque sincronizado'], entrega),
    fases=fases(FASES), cap=quadros(QUADROS, 'Recursos para petshop'), faq=perguntas(FAQ))

monta('pet', 'E-commerce para petshop: assinatura, entrega pela loja e retirada | Convertize',
      'Plataforma de e-commerce para petshops e agropets: assinatura de ração e remédio, vitrine por espécie e porte, entrega pela loja mais perto, retirada no balcão e varejo com atacado.',
      corpo, FAQ, 'Vamos fazer o tutor voltar todo mês.', 'Um especialista da Convertize conversa com você sobre assinatura, entrega e lojas.')
