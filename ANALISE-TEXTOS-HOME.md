# Análise dos textos da home e proposta de melhoria

Data: 08/12/2026. Base: `dist/index.html`, convertize.com.br (home, planos, empresa), retailon.com.br e vtex.com/br-pt/. O contexto de produto está em `.agents/product-marketing.md`. Tudo marcado **[confirmar]** depende de dado seu.

## Status em 08/12/2026 (depois das suas respostas)

**Aplicado na home** (só com fatos confirmados):
- Topo: "Seu e-commerce no ar, do layout ao go-live." com "E-commerce para farmácias e varejo" e a linha "+ de 200 lojas já vendem com a Convertize." Título e descrição da página também.
- Problema e linhas de recurso reescritos; "Um estoque. Todos os canais."; "Campanhas em poucos passos."
- Tom de autoatendimento removido: "Crie", "Edite o front da loja", "Personalize", "Comece a construir sua loja", "Comece agora".
- IA e MCP em linguagem de futuro, com a marca "Nova versão", porque ainda não existem. "MCP" saiu dos textos corridos.
- Segmentos com os textos específicos do site atual (farmácia: princípio ativo, receita digital, retirada em loja).
- "Como funciona": "Você não monta nada. Nós colocamos sua loja no ar." e, no go-live, a autonomia: trocar banners e criar landing pages.
- Integrações, depoimentos, infraestrutura (Multi CDN e PCI DSS, que vêm da página de planos), chamada final e rodapé.

**Aplicado depois das últimas respostas:**
- A versão nova entra junto com o site: os textos de IA passaram para o presente, com o selo "Novo".
- "Como funciona" agora traz "Em média, 90 dias do contrato ao go-live" e "Sua loja atual segue no ar até o go-live", a resposta direta ao medo de ficar fora do ar.
- Seção nova "Quer montar a loja de outro jeito? Também dá.": Com a Convertize, Com a sua IA (MCP) e Com uma agência (leva à página "Encontre um parceiro" do site atual).

**Vitrine de recursos (refeita):** o carrossel de 12 cards virou uma faixa "Novidades da nova versão" com 4 células iguais, sem rolagem, no estilo da página de segurança da Telli (moldura tracejada e ícones meio sólidos, meio hachurados): IA no painel, IA na loja, Sua IA conectada e Módulo de ofertas. A linha "Sua próxima ação começa numa conversa", que repetia a seção de IA, saiu. O CSS e o script do carrossel foram removidos.

**Cabeçalho do "Como funciona" (refeito):** o parágrafo encurtou para duas linhas e os três fatos viraram uma faixa em destaque: "90 dias", "Loja no ar" e "SEO mantido", cada um com uma linha de explicação.

**Perguntas frequentes (aplicado):** seis perguntas, só com respostas confirmadas: loja fora do ar na migração, prazo de 90 dias, o que está incluso, ERP e pagamentos, quem cuida de banners depois do go-live, e montar com a sua IA ou uma agência. A seção, que agora tem sete perguntas (inclui "O meu SEO é mantido na migração?"), está antes da chamada final, tem link no rodapé e dados estruturados (FAQPage) para o Google. Se mudar um texto da seção, mude o mesmo texto no bloco `application/ld+json`.

**Ordem e enxugamento da home (aplicado em 08/12):** o caminho de venda passou para antes das vitrines de recurso. Ordem atual: topo, painel, Como funciona, depoimento, segmentos, Tudo para operar sua loja (abas), Recursos que trabalham juntos, Novidades e IA, Quer montar de outro jeito, Conectada/rápida/segura, perguntas e chamada final.
- Saíram "Cada canal novo costuma virar outro sistema..." e as duas linhas de recurso com os planetas. A ideia de um só estoque para todos os canais foi para o texto de abertura de "Tudo para operar sua loja".
- Integrações e infraestrutura viraram uma seção só ("Conectada, rápida e segura"): os quatro grupos de integração e uma faixa com Multi CDN, PCI DSS e App-Store.
- Depoimentos: só o da Amaara aparece; os quatro de exemplo estão guardados no `<template id="tc-spare">` do `index.html`, para voltar ao carrossel quando houver conteúdo real (o carrossel só funciona com 1 ou 5 ou mais).
- Botões com rótulo que não batia com o destino: "Ver a lojinha" e "Ver as filiais" agora são "Pedir demonstração"; "Ver a busca" virou "Ver a IA na loja" e "Saiba mais" virou "Conhecer a conexão com IA", ambos levando à seção de IA.
- "MCP" ficou só dentro da aba de IA (agora "Com a sua IA"); saiu do cartão "Com a sua IA" e da resposta de perguntas frequentes.
- No celular entrou um botão fixo "Falar com um especialista" que aparece depois do topo e some no contato e no rodapé.

**Não aplicado, de propósito:**
- **Preço na home e resumo de planos.** O R$ 1.399/mês sem explicar a porcentagem por pedido pioraria a objeção mais citada. Ver seção 7.
- **Perguntas sobre preço e SEO:** o preço fica para a venda (decisão de 08/12) e o SEO da migração foi respondido (redirecionamento de todas as URLs).
- **Lista de integrações, depoimentos e fotos:** você disse que coloca depois.

## 1. Diagnóstico em dez pontos

1. **A home não diz o que a Convertize é nem para quem.** "Sua operação inteira. Num sistema só." serviria para qualquer ERP ou plataforma. Quem lê não descobre que é e-commerce com implantação.
2. **O maior diferencial está escondido.** "Plataforma e implantação na mesma contratação" aparece numa linha da abertura animada e na seção "Criar ou migrar". Deveria ser a promessa do topo.
3. **Quase não há prova.** Nenhum número, um depoimento real e quatro placeholders. RetailOn e VTEX abrem com números e logos. O seu site atual já diz "+ de 200 lojas no ar".
4. **A IA ocupa metade da página antes de o básico ser explicado.** Para um dono de farmácia, IA é bônus. O básico (loja no ar, preço, prazo) vem depois.
5. **Jargão sem tradução:** MCP, front da loja, go-live, omnichannel, "ecossistema". O comprador de varejo não fala assim.
6. **Tom de autoatendimento (estilo Wix)** em vários textos (lista na seção 2). Contradiz o modelo real: a Convertize monta a loja.
7. **Texto genérico.** "Mais simples de operar", "mais facilidade", "conectado". Nenhuma frase tem fato verificável. Os textos de segmento do site atual são mais específicos que os da home nova.
8. **Ritmo repetitivo.** Cerca de 20 títulos no formato "Frase curta. Frase curta." Quando tudo é slogan, nada se destaca.
9. **O preço está invisível.** Gold a R$ 1.399/mês com implantação inclusa é um dado raro no segmento e não aparece na home.
10. **Faltam respostas às dúvidas de quem compra:** prazo, migração sem perder SEO, o que está incluso, quem edita o quê depois do go-live.

## 2. Textos com tom de "crie a loja sozinho" (Wix)

| Onde | Texto hoje | Problema | Sugestão |
|---|---|---|---|
| Rodapé | "Comece a construir sua loja hoje." | Quem constrói é a Convertize | "Deixe a loja com a gente. Você cuida de vender." |
| Rodapé, Suporte | "Comece agora" | Sugere cadastro self-service | "Falar com um especialista" |
| Abertura animada | "Converse. Crie. Execute." | "Crie" lê como criar a loja | "Peça pelo chat. A IA executa." **[confirmar]** |
| Seção "Criar ou migrar" | "Criar ou migrar seu e-commerce parece complicado? Descomplicamos!" | "Criar" ambíguo, pergunta defensiva | "Você não monta nada. Nós colocamos sua loja no ar." |
| Capacidades | "Personalize a navegação e a compra." | Parece que o lojista personaliza | "Layout sob medida, desenhado pelo nosso time." |
| Carrossel | "Crie e organize suas ações de venda." | Aceitável para a operação, mas solto | "Monte ofertas e campanhas em poucos passos." (depois do go-live) |
| MCP | "Edite o front da loja. Crie gráficos. Crie ofertas." | Lojista programando a loja | "Peça à sua IA ajustes na loja e relatórios." **[confirmar o que existe hoje]** |
| Carrossel | "Publique na loja, nos marketplaces e no app." | Ok se for operação | Manter e deixar claro que é pós-implantação |
| Opções de segmento | "Do primeiro e-commerce à operação com várias lojas." | Ok | Manter |

Regra de ouro: **antes do go-live, a Convertize faz; depois, o lojista opera.** Cada frase deve deixar claro em qual momento está.

## 3. O que os concorrentes fazem

| | Convertize (home nova) | RetailOn | VTEX |
|---|---|---|---|
| Para quem fala | Ninguém em especial | Farmácia, petshop, supermercado, multilojas | CIOs e CEOs de empresas globais |
| Promessa do topo | "Sua operação inteira. Num sistema só." | "Plataforma mais completa para sua Farmácia" (carrossel por segmento) | "A suíte de comércio AI-Native para CIOs e CEOs" |
| Prova perto do topo | Nenhuma | +2000 lojas, 45 projetos, 200 M de GMV, 140 K pedidos; Nissei, Permanente, Diariamente, Hiperzoo | Logos (Electrolux, Nestlé, Carrefour, Coca-Cola, Samsung); 3.500+ clientes, 43 países, $15B+ de GMV |
| Especificidade | Baixa | Alta: PBMs, controlados, agendamento de vacinas, compra por peso, app de separação, compra por assinatura | Média: nomes de produto e muito jargão |
| Implantação | Meio da página | "Cuidamos de todo o projeto" (também no meio) | Não é o foco |
| Preço | Oculto | Há link "Pricing" (não abri) | Oculto, "Comece agora" ou demo |
| Casos com resultado | Nenhum | Lista de casos, poucos números na home | Sim: Mondelēz, Santo Antônio (+21% de pedidos no 1º mês), Chedraui |
| IA | Muito presente | Não aparece | Núcleo da promessa |

**O que aprender**
- **Da VTEX:** nomear o comprador no título, mostrar logos e números logo abaixo, e contar casos com resultado numérico.
- **Da RetailOn:** falar o idioma do segmento com recursos concretos.
- **Brecha:** nenhum dos dois combina os três fatores: implantação inclusa, preço de entrada público e linguagem do varejo. É o espaço da Convertize.
- **Cuidado com comparações públicas.** A frase "a VTEX exige time técnico ou agência" é hipótese (o case de Santo Antônio migrou com 3 desenvolvedores). Valide com as suas vendas antes de usar.

## 4. Proposta de ordem da home

1. **Topo:** o que é, para quem, como é diferente e o botão de ação.
2. **Prova:** logos, "+ de 200 lojas no ar" e um número de resultado **[confirmar]**.
3. **Como funciona:** "Nós colocamos sua loja no ar", em quatro etapas com prazo. Hoje esta seção está no meio e é o centro da diferença.
4. **Segmentos:** com recursos específicos de cada um.
5. **Plataforma:** catálogo e estoque, pedidos, B2B, marketplace, app, ofertas.
6. **IA:** como diferencial, em linguagem de resultado, só o que já está no ar.
7. **Integrações e segurança:** ERPs que vocês integram, PCI DSS, Multi CDN.
8. **Casos:** depoimentos com número.
9. **Planos:** Gold R$ 1.399/mês com implantação inclusa, Platinum e Black sob consulta **[confirmar]**.
10. **Perguntas frequentes** e chamada final.

## 5. Texto por texto

Convenção: **Hoje** → **Proposta**. Onde há colchetes, o dado vem de você.

### Topo
- **H1 hoje:** "Sua operação inteira. Num sistema só."
- **Proposta A (recomendada):** "Seu e-commerce no ar, montado pela Convertize."
- **Apoio:** "Plataforma, layout sob medida, migração e integrações em uma única contratação. Planos a partir de R$ 1.399/mês." **[confirmar preço]**
- **Linha de prova:** "+ de 200 lojas no ar · [X] dias do contrato ao go-live" **[confirmar]**
- **Botões:** "Falar com um especialista" e "Ver planos".
- **Proposta B (por segmento):** "E-commerce para farmácias, pets e varejo, pronto para vender em [X] dias."
- **Por quê:** diz o que é, para quem, o que está incluso e quanto custa. O "montado pela Convertize" já corrige a leitura de autoatendimento.

### Abertura animada (três frases)
- **Hoje:** "Uma nova forma de operar. Converse. Crie. Execute. Conheça a IA da Convertize." e "Da implantação ao dia a dia. Plataforma e implantação na mesma contratação. Sua loja entregue no ar, pronta para vender."
- **Proposta:** a segunda é a melhor do site, então ela vira a primeira. A IA passa para segunda: "Depois do go-live, peça ao painel: a IA responde e executa." **[confirmar]**

### Vitrines e console de exemplo
Textos ilustrativos (Casa Affonso, Amaara, Farmaponte...). Manter, com a nota "Composição ilustrativa". Não são promessas.

### Seção "Vender em vários canais..."
- **Hoje:** "Vender em vários canais não precisa multiplicar o trabalho. Conecte a operação e volte a cuidar do que faz sua loja crescer."
- **Proposta:** "Cada canal novo costuma virar outro sistema, outra planilha e outro estoque para conferir. Na Convertize, site, app, WhatsApp e lojas físicas usam o mesmo catálogo e o mesmo estoque."
- **Por quê:** troca "conecte a operação" por o que acontece de fato.

### Blocos de recurso (linhas alternadas)
| Hoje | Proposta |
|---|---|
| "Uma operação. Todos os canais." / "Site, aplicativo, lojas físicas e WhatsApp conectados. Pedidos e estoque no mesmo lugar." | "Um estoque para todos os canais." / "Site, app, lojas físicas e WhatsApp vendem do mesmo estoque. Pedido novo, saldo atualizado." |
| "Menos etapas. Mais ofertas no ar." / "Defina produtos, regras e vigência em um fluxo claro. Organize campanhas sem complicar a rotina." | "Campanhas em poucos passos." / "Escolha os produtos, defina regras e período e publique. Desconto por quantidade, por cliente ou por campanha." |
| "Sua próxima ação começa numa conversa." / "Peça à IA para executar tarefas, analisar a operação ou explicar um recurso. Conecte sua própria IA via MCP." | "Pergunte ao painel. A IA responde e executa." / "Peça relatórios, ofertas e ajustes por conversa. Também funciona com a IA que você já usa." **[confirmar]** |

### Carrossel "Mais simples de operar. Mais formas de vender."
- **Título hoje → proposta:** "Tudo o que você usa para vender, no mesmo painel."
- **Cards:** trocar slogans por o que a pessoa faz. Exemplos:
  - "Lojinha no WhatsApp: Compartilhe. Facilite a compra." → "Mande um link com os produtos e o cliente compra sem sair da conversa."
  - "Catálogo conectado: Um cadastro. Vários canais." → "Cadastre uma vez. Site, app e marketplaces recebem."
  - "Aplicativo próprio: Sua marca. No celular." → "Seu app nas lojas Android e iOS, com a sua marca."
  - "Conexão MCP: Sua IA conectada à operação." → "Use a sua IA para pedir relatórios e ajustes." **[confirmar]**

### "IA para gerir. IA para vender."
- **Proposta de título:** "IA que trabalha na sua loja."
- **Apoio:** "Para você: pergunte pelo painel e receba números e ações. Para o seu cliente: busca por conversa e ajuda para fechar o pedido." **[confirmar o que está no ar]**
- **Listas:** manter frases de ação, tirar "Tire dúvidas sobre os recursos" (fraca).

### "Tudo para operar sua loja."
- **Proposta:** "O que a plataforma entrega depois do go-live." Manter as quatro abas (Organizar, Vender, Analisar, Conectar).
- **Itens:** "Alta performance: Carregamento rápido para facilitar a compra." → trocar por dado: "Carrega rápido mesmo no pico, com Multi CDN." (fonte: planos)

### "Recursos que trabalham juntos."
- **Hoje:** "Da primeira busca ao próximo pedido."
- **Proposta:** "Do primeiro clique ao pedido entregue."
- **Botões "Saiba mais" (×4):** vagos. Usar a ação real: "Ver a lojinha", "Ver a busca", "Ver filiais", "Ver a IA".

### Segmentos
- **Título hoje → proposta:** "A rotina do seu segmento. Em uma plataforma." → "Feita para o varejo que você opera."
- **Cards:** usar o que já é específico no seu site atual.
  - Farmácia: "Busca por princípio ativo, receita digital e retirada em loja."
  - Moda e vestuário: "Grade de tamanho, cor e coleção sem complicação."
  - Petshop: "Recompra facilitada e recomendação por porte e espécie."
  - Cosméticos e beleza: "Vitrine visual e conteúdo que vende tanto quanto o produto."
  - Supermercados: hoje genérico ("Muitos itens, giro rápido"). **[confirmar]** os recursos reais (compra por peso? separação por app?). A RetailOn já usa "Compra por peso, App de Separação, Multi-Pedidos".

### Como funciona (implantação)
- **Título hoje:** "Criar ou migrar seu e-commerce parece complicado? Descomplicamos!"
- **Proposta:** "Você não monta nada. Nós colocamos sua loja no ar."
- **Apoio:** "Layout sob medida, migração, integrações e go-live conduzidos pelo nosso time, em uma única contratação."
- **Pontos hoje ("Plataforma e implantação na mesma contratação", "Um time para conduzir cada etapa")** → "Layout sob medida" e "Prazo e preço claros desde a primeira conversa" (esta frase já está nos valores do site atual).
- **Etapas:** acrescentar prazo e o que precisamos do cliente.
  1. Diagnóstico ([X] dias): "Conversamos sobre sua operação, seu catálogo e suas metas. Você nos dá acesso ao ERP e à loja atual."
  2. Design: "Desenhamos o layout antes de construir. Você aprova."
  3. Implantação: "Configuramos, migramos o catálogo e integramos ERP, pagamento e frete."
  4. Go-live: "Testamos, publicamos e acompanhamos as primeiras vendas."
  O site atual tem "Diagnóstico, Design, Configuração, Go-live": use a mesma sequência.
- **Botões:** "Falar com um especialista" e "Ver planos". Ok.

### Integrações
- **Título hoje:** "Conectada ao seu dia a dia."
- **Apoio hoje:** "Pagamentos, gestão e entrega integrados à operação. Consulte as conexões disponíveis para o seu projeto." ("Consulte" soa inseguro.)
- **Proposta:** "Conecta com o que você já usa." / "ERP, meios de pagamento, transportadoras e marketplaces. Se você usa outro sistema, integramos via API como parte do projeto." **[confirmar]**
- A lista mostra só Bling e Tiny na gestão. Para farmácia e supermercado, quais ERPs vocês integram? **[confirmar]**

### Depoimentos
- **Título hoje → proposta:** "Quem opera com a Convertize." → "Lojistas que já vendem com a Convertize."
- **Slide da Amaara:** manter a fala. Pedir ao Felipe um resultado ("vendemos X% mais...") para virar o título do cartão. O título atual ("Parceira estratégica na construção do site") é do depoimento, mas "construção do site" reforça a ideia de que o cliente constrói.
- **Slides vazios:** só publicar com depoimento real e, de preferência, com número.

### Infraestrutura
- **Título hoje:** "Uma base para continuar crescendo." / "Centralize a operação e conecte os sistemas que acompanham o seu negócio."
- **Proposta:** "Loja rápida e segura, mesmo no pico." / "Infraestrutura em nuvem com Multi CDN, certificação PCI DSS e API aberta para o seu ERP."
- **Itens:** trocar "Conexão com IA via MCP" por "IA conectada à sua operação" ou tirar (jargão). Os fatos de Multi CDN e PCI DSS vêm da página de planos.

### Chamada final e rodapé
- **Hoje:** "O próximo passo da sua loja começa aqui. Conte como você vende hoje. Vamos mostrar o que a Convertize pode simplificar."
- **Proposta:** "Conte como você vende hoje." / "Respondemos com um plano para colocar sua loja no ar, com prazo e preço."
- **Botões:** "Falar com um especialista" e "Ver planos". Nota: "Atendimento pelo WhatsApp" (ok).
- **Rodapé, frase da marca:** "E-commerce e OmniChannel para vender em todos os canais. Comece a construir sua loja hoje." → "Plataforma de e-commerce com implantação inclusa, para varejo físico e online. Deixe a loja com a gente."

### Seções novas sugeridas
- **Planos (resumo):** "Planos a partir de R$ 1.399/mês, com layout, configuração e go-live incluídos." Três cartões curtos. **[confirmar]**
- **Perguntas frequentes (5):** Quanto tempo leva? Preciso tirar minha loja do ar para migrar? Mantenho meu SEO? O que está incluso? Quem edita banners e ofertas depois? Respostas dependem de você.

## 6. Perguntas para fechar o texto
Veja a lista enviada junto desta análise; as respostas desbloqueiam os pontos marcados **[confirmar]**.

## 7. A porcentagem por pedido (objeção mais citada)

**Decisão de 08/12/2026: a porcentagem será tratada na venda, não no site.** Por isso a home não cita preço, taxa nem expressões como "preço transparente" ou "sem surpresa". Conferi o texto da home e não há nenhuma. As linhas de argumento abaixo servem de roteiro para o time comercial.

O que você contou: os clientes reclamam da porcentagem por pedido; ela é menor que a da VTEX; a RetailOn não cobra; e a Convertize não pode deixar de cobrar.

**Linhas de argumento para testar** (nenhuma está no site, todas dependem de você confirmar que são verdadeiras):
1. **Mostrar o custo total, não só a porcentagem.** Mensalidade com layout, configuração e go-live inclusos. Quem não cobra porcentagem costuma cobrar em outro lugar (implantação, mensalidade maior, agência). Só vale se você souber como a RetailOn se paga.
2. **Alinhamento de interesse.** "A Convertize só ganha mais quando sua loja vende mais." Funciona se a porcentagem de fato financia suporte e evolução contínuos.
3. **Dizer o que a porcentagem cobre.** Infraestrutura, Multi CDN, PCI DSS, evolução da plataforma, suporte. Uma lista curta do que o cliente recebe em troca.
4. **Comparar sem atacar.** "Menor que a das plataformas enterprise." Só com número ou evidência que você possa mostrar. Citar a VTEX pelo nome exige cuidado.
5. **Tratar na venda, não na home.** Uma página "Como funciona o preço" e um item de perguntas frequentes, com exemplo simples (pedido de R$ 100, quanto fica com a Convertize).

**Medo de ficar fora do ar:** responda com fato, não com adjetivo. Como a migração é feita (a loja atual segue no ar até o go-live?), infraestrutura em nuvem com Multi CDN, e, se existir, SLA ou disponibilidade medida.

## 8. Perguntas que restam
1. **Detalhe dos recursos por plano:** você vai enviar. Com ele, escrevo a tabela de planos e ajusto onde a home cita IA e MCP.
2. **Resultado em número:** você vai passar depois.
3. **Agências:** você respondeu "sim". Se houver restrição por plano (Gold: APIs via parceiros autorizados), me avise para ajustar a frase.

*Respondidas em 08/12/2026: SEO mantido (redirecionamento de todas as URLs); 90 dias de prazo médio; loja atual no ar até o go-live; versão nova junto com o site; ainda não há SLA, então a home não promete disponibilidade em número.*
