# Direção visual extraída de telli.com

Documento de referência. **Nada do site foi alterado por causa dele.** Medições feitas em 8/dez/2026, com a janela em 1440×900, direto do CSS renderizado das páginas: home, soluções (varejo), preços, case (Sky), plataforma e o menu de produto. Os mapeamentos de fonte seguem a regra combinada: Tiempos (serifada) vira **Tenor Sans** e Diatype (grotesca) vira **Inter**.

## 1. A ideia em uma frase

Editorial, calmo e quente: papel off-white, grafite quase preto, **uma única cor de destaque** para a ação principal, linhas finas em vez de caixas pesadas, uma coluna central emoldurada por duas linhas verticais, botões em pílula e imagens de gradiente atmosférico com grão. Quase nada compete com o texto.

## 2. Cores

| Papel | Telli | Observação |
|---|---|---|
| Fundo da página | `#FCFAF5` | branco quente, levemente amarelado |
| Superfície (cards, painéis) | `#FFFFFF` | contra o fundo quente |
| Superfície 2 (chips, áreas mudas) | `#F1EFE9` | |
| Texto principal | `#252525` | nunca preto puro |
| Texto secundário | `#252525` a 70% (≈ `#666`) | parágrafos de apoio |
| Texto discreto | `#858585` | eyebrow, legendas, "Industry", itens inativos |
| Linha / divisória | `#E9E4DD`, 1px | todas as divisórias e a moldura da coluna |
| Destaque (ação) | `#004FE1` | só botão principal e links |
| Painel escuro | `#252525`, texto `#FFF` / 80% / 70% | rodapé de confiança, cards sobre foto |

Regra de uso: o azul aparece em pouquíssimos pontos (botão "Book a demo", links). O resto é neutro quente. As cores vivas ficam **dentro de imagens** (gradientes azul, laranja, roxo, verde), nunca em fundos de seção.

## 3. Tipografia

Escala medida (tamanho / altura de linha, espaçamento entre letras, peso):

| Uso | Tamanho / linha | Espaço entre letras | Peso | Fonte |
|---|---|---|---|---|
| H1 de capa (home, soluções) | 48 / 50,4 | −1,44px (−3%) | 400 | serifada |
| H1 de página interna (case) | 40 / 44 | −0,8px (−2%) | 400 | serifada |
| H2 de seção | 36 / 39,6 | −1,08px (−3%) | 400 | **sans** |
| H2 de bloco | 32 / 35,2 | −0,64px a −0,96px | 400 | sans |
| H2 de CTA final / faixa escura | 32–40 | −2% | 400 | serifada |
| H3 de card | 20 / 25 | −0,4px (−2%) | 500 | sans |
| H3 destaque | 26 / 31,2 | −0,52px | 500 | sans |
| H4 / título de item | 18 / 21,6 | normal | 500 | sans |
| Texto de apoio da capa | 18 / 25,2 (home) · 20 / 28 (soluções) | normal | 400 | sans |
| Corpo | 16 / 22,4 (1,4) · 16 / 24 em leitura | normal | 400 | sans |
| Citação | 24 / 33,6 · 20 / 30 | −1% | 400 | serifada |
| Botão grande | 16 / 16 | +0,16px (+1%) | 500 | sans |
| Botão do menu | 14 / 14 | +0,14px | 500 | sans |
| Item de menu, rodapé | 14 / 20 | normal | 400 | sans |
| **Eyebrow** | 12 / 16,8 | **+1,2px (+10%), maiúsculas** | 500 | sans, `#858585` |

Pontos que definem o "jeito Telli":
- **Só 400 nos títulos grandes.** Negrito aparece apenas em H3 pequeno (500). Nunca 600 ou 700.
- **Espaçamento negativo proporcional ao tamanho** (−3% nos títulos grandes, −2% nos médios).
- **Serifada só em momentos de voz**: H1, citações, CTA final. Os títulos de seção são sans.
- Ritmo vertical do bloco de título: eyebrow → H2 **14px**; H2 → parágrafo **20–24px**.
- Parágrafos de apoio em 70% de opacidade, nunca em cinza opaco diferente.

## 4. Layout e espaçamento

- **Contêiner:** caixa de **1256px** com 28px de respiro lateral. O que se vê é uma **moldura de 1200px** (de 120 a 1320 em 1440) com **linha vertical de 1px** nos dois lados (`border-x`).
- Dentro da moldura, os textos têm recuo extra (~37px): o título começa em 157, não em 120.
- Capa de largura total, depois tudo dentro da moldura.
- Seções separadas por linhas horizontais finas, sem faixas de cor chapadas.
- Cabeçalho fixo de 64px, transparente, sem borda.
- Capa da home: 104px em cima, 64px embaixo (630px de altura). Capas internas ocupam a tela (900px) com imagem ou gradiente.
- Blocos de seção entre ~650 e ~1050px; FAQ com 96px de respiro vertical.
- **Cantos:** cards e molduras são **retos (0)**. Só são arredondados: pílulas (9999), alguns painéis de 16–20px e o menu suspenso. Sombra quase inexistente (anel 1px a 6%).

## 5. Componentes

- **Botão principal:** pílula, fundo `#004FE1`, texto branco, 500. 36px de altura no menu (14px), 44px nas páginas (16px).
- **Botão secundário:** pílula branca, texto `#252525`, sem borda.
- **Botão sobre foto:** pílula transparente, borda 1px branca a 50%, texto branco (ex.: "Watch video").
- **Abas:** pílulas de 40px; a ativa tem contorno fino e texto escuro, as inativas ficam em `#858585`.
- **Chip:** 28px de altura, fundo `#F1EFE9`, pílula, 14px/500 (ex.: "Context Engine").
- **Grade de logos:** 6 colunas de 200×92 dentro da moldura, divididas por linhas de 1px; logos em tons de cinza.
- **Card de case:** foto cheia com degradê escuro embaixo, título branco 20/25 no canto inferior esquerdo, pílula "Watch video". Cantos retos.
- **Blocos de recurso em cor:** 4 colunas coladas, cada uma um gradiente granulado (azul, laranja, roxo, verde) com um ícone-marca e o rótulo branco no centro.
- **Proposta de valor em 3 colunas:** separadas por linhas verticais, título 20/25 e parágrafo 16, bastante ar embaixo.
- **FAQ:** duas colunas; à esquerda eyebrow + título, à direita linhas com a pergunta e um "+", separadas por linhas finas.
- **CTA final:** bloco largo com degradê horizontal (cinza escuro → creme), título branco em serifada, parágrafo a 70% e pílula branca.
- **Menu suspenso:** cartão creme de cantos médios com ícones coloridos quadrados, nome + uma linha de descrição, e um painel de prévia à direita.
- **Preços:** cartão branco em duas colunas sobre capa de gradiente azul desfocado; abaixo, tabela de recursos com linhas finas.
- **Rodapé:** 14/20, nomes em `#252525` e cabeçalhos em `#858585`.

## 6. Imagem e clima

Fotografia ou gradiente **atmosférico**: paisagens ao entardecer, vitrines com luz quente, campos de cor desfocados com grão. Cada capa tem uma cor própria (azul na home, roxo em Plataforma, azul profundo em Preços). Texto branco sobre a imagem, sempre com degradê de contraste.

## 7. Mapa do site (para referência de arquitetura)

Menu: **Product** (Overview, AI Agents, Charlie, Platform, Infrastructure) · **Solutions** (14 setores: varejo, energia, seguros, saúde, logística, telecom, automotivo, setor público, serviços financeiros, imobiliário, contratação, serviços, tecnologia, viagens) · **Customers** (e um case por cliente) · **Resources** · **Company** · e outras páginas soltas (carreiras, segurança, privacidade, integrações, preços, agendar demo), que não conferi uma a uma. Casos de uso: atendimento, qualificação de leads, reativação, venda adicional, engajamento. Páginas de solução repetem a mesma estrutura: capa com foto → "Make every step easier" (4 blocos coloridos) → prova (logos + case) → "Why teams choose" (3 colunas) → FAQ → CTA final.

## 8. Comparação com a home da Convertize hoje

| Item | Telli | Convertize hoje |
|---|---|---|
| Fundo | `#FCFAF5` | `#FCFBF9` (praticamente igual) |
| Texto principal | `#252525` | `oklch(.264 0 0)` em parte, `#1C1917` em outras |
| Tipografia dos títulos | 400, −2 a −3% | 400 nos principais, 600 em cards pequenos |
| Eyebrow | 12px maiúsculas +10% | quase não usamos |
| Moldura | coluna de 1200 com linhas verticais | conteúdo de 1256 sem linhas laterais |
| Cards | retos, separados por linhas | arredondados com sombra |
| Botão principal | pílula na cor de destaque | pílula escura (`#1C1917`) |
| Imagens | gradiente atmosférico com grão | fotos e mockups sem campo de cor |

## 9. Decisões tomadas e o que foi aplicado

1. **Largura:** mantida em 1256px de conteúdo.
2. **Títulos:** H1, H2 de seção e CTA final em Tenor Sans (400, 36/39,6 nos H2); H3 de card em Inter 500. Ajustado em 08/12: o usuário preferiu Tenor Sans também nos H2, em vez de Inter como na Telli.
3. **Botão principal:** continua escuro (`#252525`). O laranja fica só para detalhes.
4. **Escopo:** apenas tipografia e cores. Moldura, cantos e imagens não mudaram.
5. **Campos de gradiente com grão:** aprovado para todas as áreas de imagem (`dist/gradient-fields.css`). As fotos dos planetas e seus créditos saíram. Para trocar uma área por foto, remova a classe `planet-field` (ou o campo) e use `background-image`.

6. **Botões (decisão de 08/12/2026): padrão do WePresent, não da Telli.** Pílula de 44px (36px na versão pequena `.button--sm`), padding de 28px, texto Inter 12/15,6 em peso 400, espaço de 12px entre texto e ícone. Cheio: fundo `#212324`, texto branco, sem mudança no hover. Contorno (`.button--line`): borda de 1px na cor do texto, que esmaece para 20% no hover em 0,3s. Sem círculo de seta. Um só componente em `dist/buttons.css`; todos os botões de ação do site usam `.button`. O usuário achava os botões grandes demais (56px, 16px, peso 500). As abas de recursos (`.resource-tabs` e `.ai-tabs`) usam o mesmo botão: a aba ativa é o botão cheio e as demais são botões de contorno. As abas e os botões dentro dos mockups (console, "Revisar oferta") não fazem parte desse padrão.

7. **Seção "Novidades da nova versão" segue a página de segurança da Telli (08/12/2026).** Moldura de linhas tracejadas de 1px, células quadradas sem sombra, ícones de 48px em cinza, metade sólidos e metade hachurados, título de célula 20/25 em peso 500, texto 16/22,4 e link sublinhado discreto. É uma exceção local: o resto do site continua com cantos arredondados e sem moldura tracejada. Código em `dist/home-copy.css` (`.whatsnew`).

Aplicado em `dist/telli-direction.css` (último CSS carregado, fácil de desligar): paleta (`#FCFAF5`, `#F1EFE9`, `#E9E4DD`, `#252525`), H1 48/50,4 em Tenor Sans, H2 36/39,6 em Inter 400, H3 de destaque 26/31,2 e de card 20/25 em Inter 500, CTA final 40/44 em Tenor Sans, eyebrow, botões em 500 e texto de apoio a 70%.
Segunda passada (mesmo arquivo): `--muted` passou a `#656565` (apoio a 70%), citação em Tenor Sans 24/33,6, itens de 18px em 500, abas em 14/500, legendas e numeração em 14/20 `#767676`, corpo em 16/22,4 e pesos 600/700 trocados por 500.
Observação: o eyebrow usa `#767676` e não `#858585`, para manter contraste legível em 12px.

## 10. Tokens propostos (não aplicados)

```css
:root{
  --paper:#FCFAF5; --surface:#FFFFFF; --surface-2:#F1EFE9;
  --ink:#252525; --ink-70:rgb(37 37 37 / .7); --muted:#858585;
  --line:#E9E4DD;
  --frame:1200px; --container:1256px; --gutter:28px;
  --h1:48px/50.4px; --h1-ls:-.03em;
  --h2:36px/39.6px; --h2-ls:-.03em;
  --h3:20px/25px;   --h3-ls:-.02em;
  --body:16px/22.4px;
  --eyebrow:12px/16.8px; --eyebrow-ls:.1em;
}
```
