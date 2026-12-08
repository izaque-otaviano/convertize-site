# Campos de imagem Convertize

Camada reutilizável para o site e futuras aplicações no produto. A interface do produto não foi alterada neste projeto.

## Arquivos

- `dist/planetary-fields.css`: campos, recortes, área calma, grão e profundidade.
- `dist/assets/planetary/`: fotografias oficiais originais e proveniência em `sources.json`.
- `dist/planet-system.html`: apresentação das cinco composições.

## Uso

Inclua a folha de estilos após o design system. Aplique `planet-field` ao quadro e uma variante `planet-field--mars`, `--jupiter`, `--neptune`, `--saturn` ou `--venus`. O componente de UI recebe `planet-object`; o segundo fragmento recebe `planet-fragment`. Inclua `planet-calm` e a linha `planet-credit` conforme os exemplos da página de composições. Não renomeie os módulos com os nomes dos planetas.

As cores de apoio não são tokens de ação ou de estado. Os recortes ampliados são feitos por CSS e permanecem editáveis. Os originais foram preservados. Grão procedural estático a 4% acima da foto e da interface. Sem geração por IA nestas imagens.

## Créditos e modificações

Use os créditos completos de `sources.json` junto à composição e preserve o endereço da fonte. As fotografias recebem recorte e tratamento cromático em CSS. A imagem de Júpiter tem processamento de Gary Eason, CC BY, além dos créditos dos dados NASA/JPL-Caltech/SwRI/MSSS. As fontes não declaram endosso da Convertize.

## Validação

Home e página de composições verificadas em desktop e em quadro de 390 px, sem rolagem horizontal da página. Vitrines e painéis anteriores preservados.
