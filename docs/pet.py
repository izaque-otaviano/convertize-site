#!/usr/bin/env python3
"""Monta dist/pet.html. Uso: python3 docs/pet.py
(estilos em dist/segmento.css e pet.css; movimento em dist/segmento.js e pet.js)"""
import json
from casca import *

# ---------- abertura: um pet por vez e a vitrine filtrada para ele ----------
# Faces desenhadas à parte (sem traço, por baixo do ícone): corpo branco e um detalhe em laranja claro em cada bicho.
fo = lambda d, cor='': '<path class="f fo%s" d="%s"/>' % (' d' if cor else '', d)
FACE = {
 'dog': fo('M4.4 11.2C4 12.3 4 13.4 4 14.6 4 18.7 7.6 21 12 21s8-2.3 8-6.4c0-1.2-.2-2.3-.5-3.3C18.6 7.6 15.6 5.3 12 5.3S5.4 7.8 4.4 11.2Z')
        + fo('M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235Z', 1)
        + fo('M15.761 8.5c.384 1.05.978 2.028 2.239 2.5 1.931.722 3.576-.297 3.656-1 .113-.994-1.177-6.53-4-7C15.844 2.679 14 3.887 14 5.277Z', 1),
 'cat': fo('M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5Z')
        + fo('M4.6 4.4c1.2-.2 3 .5 4.3 1.6L5.7 8.4Z', 1) + fo('M19.4 4.4c-1.2-.2-3 .5-4.3 1.6l3.2 2.4Z', 1),
 'bird': fo('M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3Z') + fo('M7 18a6 6 0 0 0 3.84-10.61L3.4 18Z', 1),
 'fish': fo('M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4Z') + fo('M16.01 17.93l-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98Z')
        + fo('M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33Z', 1) + fo('M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z'),
 'rabbit': fo('M20 8.54V4a2 2 0 1 0-4 0v3Z', 1) + fo('M7.612 12.524a3 3 0 1 0-1.6 4.3Z')
        + fo('M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3Z'),
}
PETS = [('dog', [], 'Cachorro', ['Cachorro', 'Porte médio', 'Adulto'], [('Ração adulto raças médias 15 kg', 'R$ 219,90'), ('Antipulgas 10 a 25 kg', 'R$ 89,90'), ('Petisco dental · 7 unidades', 'R$ 24,90')]),
        ('cat', [0], 'Gato', ['Gato', 'Castrado', 'Adulto'], [('Ração gatos castrados 10 kg', 'R$ 189,90'), ('Areia higiênica 4 kg', 'R$ 29,90'), ('Sachê sabor frango 85 g', 'R$ 3,49')]),
        ('bird', [], 'Pássaro', ['Pássaro', 'Calopsita'], [('Mistura de sementes 500 g', 'R$ 19,90'), ('Bebedouro 150 ml', 'R$ 12,90'), ('Poleiro natural', 'R$ 15,90')]),
        ('fish', [0], 'Peixe', ['Peixe', 'Água doce'], [('Ração em flocos 50 g', 'R$ 14,90'), ('Condicionador de água 100 ml', 'R$ 18,90'), ('Filtro interno 300 L/h', 'R$ 64,90')]),
        ('rabbit', [], 'Coelho', ['Coelho', 'Adulto'], [('Feno 500 g', 'R$ 16,90'), ('Ração para coelhos 1,5 kg', 'R$ 39,90'), ('Bebedouro 500 ml', 'R$ 22,90')])]
pets = ''.join('<li data-k="%d">%s<span>%s</span></li>' % (k, ic(i, [], FACE[i], 'lu'), n) for k, (i, f, n, _, _) in enumerate(PETS))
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
CAP = [('renew', 'Recompra em dois cliques', 'Quem já comprou repete o pedido na hora, sem procurar de novo no catálogo.'),
       ('document', 'Remédio com receita', 'Envio e validação da receita veterinária para os produtos que exigem prescrição.'),
       ('table', 'Peso, sabor e tamanho', 'Ração em vários pesos e sabores como variações do mesmo produto, com preço e estoque de cada uma.'),
       ('enterprise', 'Varejo e atacado', 'Loja para o tutor e para o revendedor, com tabela de preço e pedido mínimo do atacado.'),
       ('mobile', 'Aplicativo próprio', 'Mesmo catálogo e checkout do site, com aviso na hora de repor a ração.'),
       ('chat', 'Loja WhatsApp', 'O tutor compra pela conversa e acompanha a entrega por lá.')]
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

  <section class="cv-sheet cv-section" aria-labelledby="t-cap">
    <div class="cv-head left"><h2 class="cv-h2" id="t-cap">Feita para o dia a dia de um petshop</h2></div>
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
    fases=fases(FASES), cap=capacidades(CAP), faq=perguntas(FAQ))

monta('pet', 'E-commerce para petshop: assinatura, entrega pela loja e retirada | Convertize',
      'Plataforma de e-commerce para petshops e agropets: assinatura de ração e remédio, vitrine por espécie e porte, entrega pela loja mais perto, retirada no balcão e varejo com atacado.',
      corpo, FAQ, 'Vamos fazer o tutor voltar todo mês.', 'Um especialista da Convertize conversa com você sobre assinatura, entrega e lojas.')
