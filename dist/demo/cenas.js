/* Filme do console: as telas, desenhadas em um quadro de 1440 × 900.
   Estrutura, textos e cores seguem o console real; nomes, pedidos e valores são fictícios. */
(() => {
  const F = window.Filme;
  const ic = F.ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${F.I[n]}</svg>`;
  const zap = F.zap = (c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" fill="currentColor"><path d="${F.WA}"/></svg>`;
  const rs = F.rs = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- menu lateral ---------- */
  const MENU = [
    ['', [['inicio', 'house', 'Página inicial'], ['estat', 'chart-column', 'Estatísticas']]],
    ['Vendas', [
      ['pedidos', 'shopping-bag', 'Pedidos', ['Pedidos', 'Expedição', 'Etiquetas de pedido', 'Motivos de cancelamento', 'Assinaturas']],
      ['', 'shopping-cart', 'Carrinhos'], ['', 'user-round', 'Clientes'], ['', 'headphones', 'Televendas'],
      ['zap', 'message-circle', 'Loja WhatsApp', ['Atendimento', 'Lojas WhatsApp', 'Regras de substituição', 'Templates WhatsApp', 'Respostas rápidas']],
    ]],
    ['Catálogo e vitrine', [['', 'package', 'Catálogo'], ['', 'percent', 'Ofertas'], ['', 'layout-template', 'Vitrines'], ['', 'gift', 'Lista de presente'], ['', 'store', 'Marketplace']]],
    ['Operação', [['', 'credit-card', 'Gateway'], ['', 'truck', 'Logística'], ['', 'arrow-down-up', 'Importações/Exportações']]],
    ['Conteúdo e integrações', [['', 'file-text', 'CMS'], ['', 'blocks', 'Aplicativos'], ['', 'braces', 'API'], ['', 'database', 'Datastore']]],
    ['Administração', [['', 'users', 'Gestores'],
      ['config', 'settings', 'Configurações', ['Loja', 'Integrações', 'Notificações', 'E-mails da loja', 'Campos do checkout', 'Seções do tema', 'WhatsApp', 'Redirecionamentos', 'Sinônimos da busca']],
      ['', 'folder-git-2', 'Projetos']]],
  ];
  const menu = `<aside class="m">
    <div class="m-loja"><img src="assets/demo/simbolo.svg" alt=""><span><b>Sua Loja</b><small>sualoja.com.br</small></span></div>
    <div class="m-tema">${ic('git-branch')}<b>master</b><span>tema no ar</span>${ic('chevrons-up-down')}</div>
    <div class="m-busca">${ic('search')}Buscar<kbd>⌘K</kbd></div>
    <div class="m-ver">${ic('store')}Ver loja${ic('arrow-up-right')}</div>
    <div class="m-rola"><div class="m-lista">${MENU.map(([g, its]) => `${g ? `<p>${g}</p>` : ''}${its.map(([id, i, n, sub]) => `<div class="m-g"${id ? ` data-m="${id}"` : ''}><div class="m-i">${ic(i)}<span>${n}</span>${sub ? ic('chevron-down', 'sv') : ''}</div>${sub ? `<div class="m-sub"><div>${sub.map((s, k) => `<span data-s="${k}">${s}</span>`).join('')}</div></div>` : ''}</div>`).join('')}`).join('')}</div></div>
    <div class="m-sup">${ic('life-buoy')}Suporte</div>
    <div class="m-eu"><i>M</i><span><b>Maria Alves</b><small>maria@sualoja.com.br</small></span>${ic('chevrons-up-down')}<em>${ic('sun')}</em></div>
  </aside>`;

  const topo = (trilha, dir = '') => `<header class="t">${ic('panel-left')}<s></s>${trilha.map((x, i) => (i < trilha.length - 1 ? `<span>${x}</span>${ic('chevron-right')}` : `<b>${x}</b>`)).join('')}<div>${dir}</div></header>`;
  const ajuda = `<span class="bt">${ic('circle-question-mark')}Ajuda</span>`;

  /* ---------- página inicial ---------- */
  F.horas = { hoje: [1, 0, 0, 0, 0, 1, 2, 3, 5, 8, 11, 10, 9, 8, 6], ontem: [0, 1, 0, 0, 0, 1, 2, 3, 4, 7, 9, 10, 8, 7, 5] };
  F.fat = {
    hoje: [189, 0, 0, 0, 0, 207, 356, 561, 925, 1448, 1991, 1835, 1629, 1424, 1083],
    ontem: [0, 157, 0, 0, 0, 189, 338, 520, 716, 1246, 1611, 1769, 1432, 1239, 929],
  };
  const gw = 384, gh = 226, gl = 34, gb = 24;
  const gx = (i, n) => gl + (gw - gl) * (i + .5) / n;
  const gy = (v, m) => 8 + (gh - gb - 8) * (1 - v / m);
  const grade = (m, f) => [0, .5, 1].map((k) => `<line x1="${gl}" x2="${gw}" y1="${gy(m * k, m)}" y2="${gy(m * k, m)}" class="g"/><text x="${gl - 8}" y="${gy(m * k, m) + 4}" text-anchor="end">${f(m * k)}</text>`).join('') + Array.from({ length: 8 }, (_, i) => `<text x="${gx(i * 2, 15)}" y="${gh - 4}" text-anchor="middle">${i * 2}h</text>`).join('');
  const barras = `<svg width="${gw}" height="${gh}">${grade(12, (v) => v)}${F.horas.hoje.map((v, i) => `<rect class="o" x="${gx(i, 15) - 10}" width="20" y="${gy(F.horas.ontem[i], 12)}" height="${gh - gb - gy(F.horas.ontem[i], 12)}" rx="3"/><rect class="h" data-h="${i}" style="--i:${i}" x="${gx(i, 15) - 6}" width="12" y="${gy(v, 12)}" height="${gh - gb - gy(v, 12)}" rx="3"/>`).join('')}</svg>`;
  const ac = (l) => { let s = 0; return l.map((v) => (s += v)); };
  const linha = (l) => ac(l).map((v, i) => `${i ? 'L' : 'M'}${gx(i, 15).toFixed(1)} ${gy(v, 12000).toFixed(1)}`).join('');
  const curva = `<svg width="${gw}" height="${gh}">${grade(12000, (v) => (v ? v / 1000 + 'k' : 0))}<path class="ar" d="${linha(F.fat.hoje)}L${gx(14, 15)} ${gh - gb}L${gx(0, 15)} ${gh - gb}Z"/><path class="l2" d="${linha(F.fat.ontem)}"/><path class="l1" pathLength="1" d="${linha(F.fat.hoje)}"/></svg>`;
  const kpi = (n, v, p) => `<div><span>${n}</span><strong data-v="${v}">${v}</strong><small><em>${ic('arrow-up-right')}${p}</em> vs. ontem até 14:20</small></div>`;
  const inicio = `<section class="s s-inicio" data-tela="inicio">${topo(['Gestão da loja'])}
    <div class="c"><div class="h-cab"><div><small>Segunda-feira, 14 de dezembro</small><h1>Boa tarde, Maria</h1></div><span class="bt">${ic('activity')}Estatísticas</span><span class="bt">${ic('monitor-smartphone')}Sessões ativas</span></div>
    <div class="h-g"><div class="h-e">
      <div class="k h-kpi">${kpi('Pedidos hoje', '64', '12,3%')}${kpi('Faturamento hoje', 'R$ 11.648', '14,8%')}${kpi('Ticket médio', 'R$ 182,00', '2,2%')}${kpi('Clientes novos', '23', '15,0%')}</div>
      <div class="h-2"><div class="k h-hora"><h2>Pedidos por hora</h2>${barras}<div class="dica"><b></b><span></span><small></small></div></div><div class="k h-fat"><h2>Faturamento acumulado</h2>${curva}</div></div>
      <div class="k h-fun"><h2>Funil de vendas</h2><small>Quantos carrinhos de hoje chegaram a cada etapa da compra, comparado com ontem até a mesma hora.</small><ol>${[['Carrinhos', 212, 100, '7,1%'], ['Calcularam o frete', 128, 60.4, '9,4%'], ['Escolheram o pagamento', 86, 40.6, '10,3%'], ['Viraram pedido', 64, 30.2, '12,3%']].map(([n, v, p, d], i) => `<li><span>${n}</span><strong>${v}</strong><u><i style="--p:${p / 100}"></i></u><small>${String(p).replace('.', ',')}% dos carrinhos ${i === 1 ? '<em class="q">maior queda</em>' : `<em>${ic('arrow-up-right')}${d}</em>`}</small></li>`).join('')}</ol></div>
    </div><div class="h-d">
      <div class="k h-av"><h2>Avisos da Convertize</h2><div class="av"><small>Desde 03/12 <em>${ic('pin')}Importante</em></small><b>Recesso final de ano</b><span>Fique por dentro</span><u>Ver comunicado →</u></div><div class="ok">${ic('circle-check')}<span><b>Todos os sistemas operacionais</b><small>Atualizado hoje, 14:16</small></span></div></div>
      <div class="k h-at"><h2>Requer sua atenção <em>1</em></h2><div>${ic('image-off')}<span><b>4</b>produtos sem foto</span></div></div>
      <div class="k h-no"><h2>Notificações da loja</h2><p>${ic('package')}<span>Importação de 18 produtos concluída<small>Hoje, 09:45</small></span></p><p>${ic('truck')}<span>Etiquetas de envio prontas<small>Hoje, 08:30</small></span></p></div>
    </div></div></div></section>`;

  /* ---------- estatísticas ---------- */
  F.mes = { // em milhares de reais
    2026: [212, 205, 238, 251, 286, 262, 274, 291, 283, 305, 352, 168],
    2025: [168, 160, 182, 214, 238, 205, 216, 240, 229, 251, 318, 336],
    2024: [121, 118, 140, 152, 181, 158, 166, 187, 176, 198, 262, 281],
  };
  const MESES = F.MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const vw = 506, vh = 300, vl = 62, vb = 26;
  const vx = F.vx = (k) => vl + 4 + (vw - vl - 14) * k / 11;
  const vy = F.vy = (v) => 8 + (vh - vb - 8) * (1 - v / 400);
  F.onda = (l) => l.map((v, k) => { if (!k) return `M${vx(0).toFixed(1)} ${vy(v).toFixed(1)}`; const m = (vx(k - 1) + vx(k)) / 2; return `C${m.toFixed(1)} ${vy(l[k - 1]).toFixed(1)} ${m.toFixed(1)} ${vy(v).toFixed(1)} ${vx(k).toFixed(1)} ${vy(v).toFixed(1)}`; }).join('');
  F.fecha = `L${vx(11).toFixed(1)} ${vy(0)}L${vx(0)} ${vy(0)}Z`;
  const passoM = vx(1) - vx(0);
  const vmes = `<svg width="${vw}" height="${vh}"><defs><linearGradient id="vmg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#12875c" stop-opacity=".22"/><stop offset="1" stop-color="#12875c" stop-opacity="0"/></linearGradient></defs>${[0, 100, 200, 300, 400].map((v) => `<line x1="${vl}" x2="${vw}" y1="${vy(v)}" y2="${vy(v)}" class="g2"/><text x="${vl - 8}" y="${vy(v) + 4}" text-anchor="end">R$ ${v ? v + ' mil' : 0}</text>`).join('')}${MESES.map((n, k) => `<rect class="mz" data-mz="${k}" x="${vx(k) - passoM / 2}" width="${passoM}" y="${vy(400)}" height="${vy(0) - vy(400)}"/><text x="${vx(k)}" y="${vh - 4}" text-anchor="middle">${n}</text>`).join('')}<path class="vm-a" fill="url(#vmg)"/><path class="vm-2"/><path class="vm-1"/><circle class="vm-p2" r="4"/><circle class="vm-p1" r="4"/></svg>`;
  const num = (ic2, v, n) => `<div>${ic(ic2)}<span><b>${v}</b><small>${n}</small></span></div>`;
  const DIA = [38, 44, 41, 52, 61, 70, 58, 43, 49, 55, 57, 66, 74, 64];
  const vdia = `<svg width="${vw}" height="${vh}">${[0, 20, 40, 60, 80].map((v) => `<line x1="${vl}" x2="${vw}" y1="${vy(v * 5)}" y2="${vy(v * 5)}" class="g2"/><text x="${vl - 8}" y="${vy(v * 5) + 4}" text-anchor="end">${v}</text>`).join('')}${DIA.map((v, k) => { const x = vl + (vw - vl) * (k + .5) / 14, t = vy(v * 5), m = vy(0) - t; return `<rect x="${x - 8}" width="16" y="${t}" height="${m * .24}" fill="#5bb7dd"/><rect x="${x - 8}" width="16" y="${t + m * .24}" height="${m * .18}" fill="#8ccbb0"/><rect x="${x - 8}" width="16" y="${t + m * .42}" height="${m * .58}" fill="#4d8b31"/>${k % 2 ? '' : `<text x="${x}" y="${vh - 4}" text-anchor="middle">${k + 1}</text>`}`; }).join('')}</svg>`;
  const leg = (l) => `<div class="vl">${l.map(([cor, n, k = '']) => `<span${k ? ` class="${k}"` : ''}><i style="background:${cor}"></i><em>${n}</em></span>`).join('')}</div>`;
  const per = (v, cls = '', lista = '') => `<div class="vp">Período<span class="${cls}"><em>${v}</em>${ic('chevron-down')}${lista}</span></div>`;
  const vuf = `<svg width="${vw}" height="170">${[['SP', 31], ['MG', 22], ['RJ', 14], ['PR', 9], ['BA', 7]].map(([n, v], k) => `<text x="30" y="${k * 30 + 18}" text-anchor="end">${n}</text><rect x="${vl - 22}" y="${k * 30 + 6}" width="${v * 14}" height="16" rx="3" fill="#2f9466" opacity="${1 - k * .15}"/>`).join('')}</svg>`;
  const vtk = `<svg width="${vw}" height="${vh}">${[300, 400].map((v) => `<line x1="${vl}" x2="${vw}" y1="${vy(v)}" y2="${vy(v)}" class="g2"/><text x="${vl - 8}" y="${vy(v) + 4}" text-anchor="end">R$ ${v / 2}</text>`).join('')}<path class="vm-1" d="${F.onda([318, 322, 330, 326, 341, 338, 345, 352, 347, 356, 371, 364])}"/></svg>`;
  const estat = `<section class="s s-est" data-tela="estat">${topo(['Estatísticas'])}
    <div class="c"><div class="v-cab"><span>*Os dados podem ser mantidos em memória por até uma hora</span><span class="bt">${ic('sliders-horizontal')}Personalizar</span></div>
    <div class="k v-n"><h2>Estatísticas da Loja</h2><div>${num('shopping-cart', '64', 'Novos Pedidos')}${num('user-plus', '23', 'Novos Clientes')}${num('users', '8.412', 'Total Clientes')}${num('archive', '1.260', 'Total Produtos')}${num('banknote', 'R$ 11.648,00', 'Valor Total')}</div></div>
    <div class="v-2"><div class="k vd"><h2>Vendas por Dia</h2>${per('12/2026')}${vdia}${leg([['#5bb7dd', 'Pagamento Recebido'], ['#8ccbb0', 'Em Separação'], ['#4d8b31', 'Entregue a Transportadora']])}</div>
      <div class="k vm"><h2>Vendas por Mês</h2>${per('2026', 'vm-s', `<ul>${[2021, 2022, 2023, 2024, 2025, 2026].map((a) => `<li data-ano="${a}">${a}</li>`).join('')}</ul>`)}${vmes}${leg([['#2f9466', '2026', 'vm-l1'], ['#a3a3a6', '2025', 'vm-l2']])}<div class="vm-d"><b></b><p><i style="background:#2f9466"></i><em></em><strong></strong></p><p><i style="background:#a3a3a6"></i><em></em><strong></strong></p></div></div></div>
    <div class="v-2"><div class="k"><h2>Vendas por Estados</h2>${per('12/2026')}${vuf}</div><div class="k"><h2>Ticket médio / 12 meses</h2>${per('2026')}${vtk}</div></div></div></section>`;

  /* ---------- atendimento ---------- */
  const conv = (id, ini, nome, hora, txt, meta, n = '', cor = '') => `<div class="cv" data-c="${id}"><i style="background:${cor}">${ini}</i><div><b>${nome}</b><time>${hora}</time><p>${txt}</p>${n ? `<em>${n}</em>` : ''}<small>${meta}</small></div></div>`;
  const atend = `<section class="s s-zap" data-tela="zap">${topo(['Loja WhatsApp', 'Atendimento'], ajuda)}
    <div class="c"><div class="z-cab"><small>Loja</small><span class="sel">Sua Loja (catálogo WhatsApp)${ic('chevron-down')}</span><span class="seg"><b>Conversas</b><span>Painel</span></span><span class="bt">${ic('bell')}Ativar alertas</span>${ic('volume-2', 'vol')}</div>
    <div class="k z"><div class="z-l"><div class="z-b">${ic('search')}Buscar por nome ou telefone</div><div class="z-f"><span>Minhas <i>2</i></span><span>Sem responsável <i class="z-sr">0</i></span><span class="on">Todas <i class="z-td">2</i></span><span>Encerradas</span></div>
      <div class="z-cs"><div class="novo-w"><div>${conv('ana', 'AR', 'Ana Ribeiro', '14:21', 'Oi! Vi o vaso terracota de vocês. Ainda tem?', `${ic('user-plus')}Sem responsável`, 1, '#f15a24')}</div></div>${conv('joao', 'JT', 'João Teles', '13:52', 'Perfeito, obrigado!', `${ic('clock')}Respondida · Você`, '', '#6f8f6a')}${conv('sofia', 'SL', 'Sofia Lemos', '12:05', 'Vou escolher e já te falo.', `${ic('clock')}Respondida · Você`, '', '#7a9db0')}</div></div>
      <div class="z-c"><div class="z-vz"><i>${ic('message-circle')}</i><b>Escolha uma conversa.</b><span>As mensagens dos clientes aparecem aqui.</span></div>
        <div class="z-ab"><header><i>AR</i><span><b>Ana Ribeiro</b><small>+55 31 90000-1420 ${zap()}Janela aberta · fecha em 23 h 59 min</small></span><span class="bt">Você${ic('chevron-down')}</span><span class="bt">${ic('shopping-bag')}Pedidos</span><span class="bt">${ic('circle-check')}Encerrar conversa</span></header>
        <div class="z-m"><div class="z-mi"><time>Hoje</time><p class="in">Oi! Vi o vaso terracota de vocês. Ainda tem?<small>14:21</small></p><p class="in p2">Queria um, e talvez um presente também.<small>14:21</small></p><div class="out" data-o="1"><span>Oi, Ana! Temos sim. Escolha por aqui:</span><div class="lk"><img src="assets/demo/vaso.webp" alt=""><span><b>Catálogo da Sua Loja</b><small>loja.sualoja.com.br</small></span></div><small>14:22 ${ic('check-check')}</small></div><div class="evt" data-o="2">${ic('circle-check')}Pedido #66230 feito pelo catálogo · R$ 306,00</div><p class="in" data-o="3">Pronto, já fiz o pedido. Obrigada!<small>14:24</small></p></div></div>
        <div class="z-w"><div class="z-t"><span class="ph">Escreva uma mensagem</span><span class="tx"></span><u></u></div><div class="z-fe">${ic('paperclip')}${ic('zap')}<s></s><span class="bt">${ic('package')}Produtos</span><span class="bt">${ic('shopping-cart')}Carrinho</span><b class="env">${ic('send')}</b></div></div></div>
      </div></div></div></section>`;

  /* ---------- pedidos ---------- */
  const linhaP = (n, h, wp, c, v, d, pg, st, tom, x = '') => `<div class="tr${x}" data-p="${n}"><div class="tri"><i class="cx"></i><span><b>#${n}</b>${wp ? '<em>WP</em>' : ''}<small>${h}</small></span><b>${c}</b><span class="d"><b>${rs(v)}</b><small>${d}</small></span><span><u>${pg}</u></span><span class="st ${tom}"><i></i>${st}</span><span class="ac">${ic('printer')}${zap()}</span></div></div>`;
  const pedidos = `<section class="s s-ped" data-tela="pedidos">${topo(['Pedidos', 'Pedidos'], `<span class="bt">${ic('truck')}Expedição</span>${ajuda}`)}
    <div class="c"><h1>Pedidos</h1><p class="sub">Todos os pedidos da loja, do pagamento à entrega.</p>
    <div class="seg gr"><b>Todos <i class="p-td">1.284</i></b><span>Aguardando pagamento <i>38</i></span><span>A enviar <i class="p-en">96</i></span><span>Enviados <i>212</i></span><span>Entregues <i>938</i></span></div>
    <div class="p-k"><div class="k"><span>${ic('shopping-bag')}Vendas</span><strong class="p-v">1.284</strong></div><div class="k"><span>${ic('receipt')}Ticket médio</span><strong>R$ 182,14</strong></div><div class="k"><span>${ic('credit-card')}Receita</span><strong>R$ 233.867,76</strong></div></div>
    <div class="k p-t"><div class="p-b"><span>${ic('search')}Digite para buscar<kbd>/</kbd></span><small><b class="p-tt">1.284</b> pedidos</small><i>${ic('funnel')}</i><i>${ic('download')}</i></div>
      <div class="th"><i class="cx"></i><span>Pedido</span><span>Cliente</span><span class="d">Total</span><span>Pagamento</span><span>Status</span><span>Ação</span></div>
      ${linhaP(66230, '14/12 14:24', 1, 'Ana Ribeiro', 306, 'itens 288,00 · frete 18,00', 'pix', 'A enviar', 'az', ' novo')}${linhaP(66229, '14/12 14:12', 0, 'Beatriz Duarte', 306, 'itens 288,00 · frete 18,00', 'Visa', 'A enviar', 'az')}${linhaP(66228, '14/12 13:58', 1, 'Caio Brandão', 267, 'itens 249,00 · frete 18,00', 'pix', 'Aguardando pagamento', 'am')}${linhaP(66227, '14/12 13:31', 0, 'Lívia Sampaio', 278, 'itens 278,00 · frete grátis', 'Master', 'A enviar', 'az')}${linhaP(66226, '14/12 12:47', 1, 'Otávio Reis', 378, 'itens 378,00 · frete grátis', 'pix', 'Enviado', 've')}${linhaP(66225, '14/12 11:20', 0, 'Helena Prado', 406, 'itens 388,00 · frete 18,00', 'Visa', 'Enviado', 've')}${linhaP(66224, '14/12 10:55', 0, 'Renan Couto', 216, 'itens 198,00 · frete 18,00', 'pix', 'Entregue', 've')}
    </div></div></section>`;

  const passo = (n, h, i) => `<li data-e="${i}"><i>${ic('check')}</i><b>${n}</b><small>${h}</small></li>`;
  const item = (img, n, sku, v) => `<div class="d-i"><img src="assets/demo/${img}.webp" alt=""><span><b>${n}</b><small>SKU ${sku}</small></span><span>1 × ${rs(v)}</span><b>${rs(v)}</b></div>`;
  const detalhe = `<section class="s s-det" data-tela="detalhe">${topo(['Pedidos', 'Pedidos', '66230'], ajuda)}
    <div class="c"><div class="d-cab"><h1>Pedido 66230</h1><span class="st az"><i></i><span class="d-st">A enviar</span></span><span class="bt">${ic('printer')}Imprimir${ic('chevron-down')}</span></div>
    <p class="sub">14/12/2026 às 14:24 · <b>Ana Ribeiro</b> · WhatsApp · <b>${rs(306)}</b></p><span class="tag">${ic('tag')}Adicionar tag</span>
    <div class="k d-p"><ol>${passo('Realizado', '14/12 14:24', 0)}${passo('Pagamento', '14/12 14:24', 1)}${passo('Em separação', '14/12 14:31', 2)}${passo('Faturado', '14/12 14:38', 3)}${passo('Enviado', '14/12 15:02', 4)}</ol></div>
    <div class="d-g"><div class="k d-it"><h2>Itens <small>2</small></h2><div class="d-h"><span>Produto</span><span>Quantidade</span><span>Total</span></div>${item('vaso', 'Vaso terracota', 'VAS-081', 189)}${item('presente', 'Kit presente', 'KIT-012', 99)}<dl><div><dt>Subtotal</dt><dd>${rs(288)}</dd></div><div><dt>Frete</dt><dd>${rs(18)}</dd></div><div class="tt"><dt>Total</dt><dd>${rs(306)}</dd></div></dl></div>
      <div class="d-l"><div class="k"><h2>Cliente</h2><div class="d-c"><i>A</i><span><b>Ana Ribeiro</b><small>Cliente desde hoje</small></span></div><div class="d-n"><span><b>1</b>pedido</span><span><b>${rs(306)}</b>total gasto</span></div></div><div class="k"><h2>Entrega</h2><p><b>Ana Ribeiro</b><br>Rua das Acácias, 120<br>Savassi · Belo Horizonte/MG</p></div><div class="k"><h2>Detalhes</h2><p class="d-ca">Canal <em>WhatsApp</em></p></div></div></div></div></section>`;

  /* ---------- seções do tema ---------- */
  const PROD = [['vaso', 'Vaso terracota', 189], ['luminaria', 'Luminária de mesa', 249], ['tacas', 'Jogo de taças', 139], ['presente', 'Kit presente', 99]];
  const BL = {
    banner: `<div class="l-ban"><img src="assets/demo/banner.webp" alt=""><div><b>Coleção Terra</b><span>Peças feitas à mão para a sua casa.</span><em>Ver coleção</em></div></div>`,
    beneficios: `<div class="l-ben"><span>${ic('truck')}Entrega para todo o Brasil</span><span>${ic('arrow-down-up')}Troca em até 7 dias</span><span>${ic('lock')}Compra segura</span></div>`,
    categorias: `<div class="l-cat">${[['Vasos', 'vaso'], ['Iluminação', 'luminaria'], ['Mesa posta', 'tacas'], ['Presentes', 'presente']].map(([n, i]) => `<span><img src="assets/demo/${i}.webp" alt="">${n}</span>`).join('')}</div>`,
    prateleira: `<div class="l-pra"><b>Mais pedidos</b><div>${PROD.map(([i, n, v]) => `<span><img src="assets/demo/${i}.webp" alt="">${n}<b>${rs(v)}</b><em>Comprar</em></span>`).join('')}</div></div>`,
  };
  const SEC = [['banner', 'gallery-horizontal', 'Banner rotativo', '2 itens'], ['beneficios', 'badge-check', 'Benefícios', '3 itens'], ['categorias', 'shapes', 'Grade de categorias', 'Atalhos'], ['prateleira', 'layout-grid', 'Prateleira de produtos', 'Mais pedidos']];
  const FIXAS = [['square-play', 'Vitrine de vídeos', 'Veja em vídeo'], ['tag', 'Faixa de marcas e selos', 'Marcas'], ['smartphone', 'Baixe o app', 'Ofertas exclusivas']];
  const abaT = [['house', 'Página inicial'], ['shapes', 'Categoria e busca'], ['package', 'Produto'], ['file-text', 'Páginas de conteúdo'], ['layout-template', 'Cabeçalho e rodapé'], ['image', 'Aparência da loja']];
  const linhaS = (i, n, d, id = '') => `<div class="sc"${id ? ` data-sc="${id}"` : ''}><div>${ic('grip-vertical', 'gp')}<i>${ic(i)}</i><span><b>${n}</b><small>${d}</small></span>${ic('eye')}${ic('ellipsis-vertical')}</div></div>`;
  const tema = `<section class="s s-tema" data-tela="tema">${topo(['Seções do tema'])}
    <div class="c"><h1>Seções do tema</h1><p class="sub">Monte cada página da loja com seções prontas. O que você salva aparece na loja na hora.</p>
    <div class="seg gr">${abaT.map(([i, n], k) => `<${k ? 'span' : 'b'}>${ic(i)}${n}</${k ? 'span' : 'b'}>`).join('')}</div>
    <div class="e"><div class="k e-p"><div class="e-f"><span class="dv"><span class="on" data-d="pc">${ic('monitor')}Computador</span><span data-d="cel">${ic('smartphone')}Celular</span></span><span>${ic('external-link')}Abrir a loja</span></div><div class="e-m"><div class="l"><div class="l-t"><b>Sua Loja</b><span>${ic('search')}Faça uma busca aqui</span>${ic('user-round')}${ic('shopping-bag')}</div><div class="l-n"><span>Novidades</span><span>Casa</span><span>Iluminação</span><span>Presentes</span></div><div class="l-s">${SEC.map(([id]) => `<div data-b="${id}">${BL[id]}</div>`).join('')}</div></div></div></div>
      <div class="k e-l"><h2>Conteúdo da página inicial <em>7</em></h2><div class="e-s">${SEC.map(([id, i, n, d]) => linhaS(i, n, d, id)).join('')}${FIXAS.map((x) => linhaS(...x)).join('')}</div><div class="add">${ic('plus')}Adicionar seção</div></div></div></div></section>`;

  /* ---------- celular da cliente: a Loja WhatsApp ----------
     Estrutura, textos e cores da lojinha real (início, aviso, sacola, entrega, Pix, confirmação). */
  const CARTAO = { vaso: '3x</b> de <b>R$ 70,00', luminaria: '3x</b> de <b>R$ 92,00', tacas: '3x</b> de <b>R$ 51,33', presente: '2x</b> de <b>R$ 55,00' };
  const MARCA = { vaso: 'Ateliê Terra', luminaria: 'Casa Clara', tacas: 'Cristal', presente: 'Sua Loja' };
  const cardL = ([i, n, v]) => `<div class="lj-c" data-fp="${i}"><div><img src="assets/demo/${i}.webp" alt=""><em>${ic('plus')}</em></div><small>${MARCA[i]}</small><span>${n}</span><b>${rs(v)} <i>no PIX</i></b><p>ou <b>${CARTAO[i]}</b> no cartão</p></div>`;
  const itemL = (i, n, v) => `<div class="lj-i"><img src="assets/demo/${i}.webp" alt=""><span>${n}<small>${MARCA[i]}</small></span><div><u>1${ic('chevron-down')}</u><b>${rs(v)}</b><q>${ic('trash-2')}</q></div></div>`;
  const topoL = `<div class="lj-t"><b>Sua Loja</b>${ic('package')}<span>${ic('shopping-cart')}<i class="lj-n">0</i></span></div>`;
  const cab = (n) => `<div class="lj-h">${ic('arrow-left')}<b>${n}</b></div>`;
  const pe = (linhas, total, bt, id) => `<div class="lj-p">${linhas}<div><span><small>Total</small><b>${total}</b></span><em class="lj-b" data-b="${id}">${bt}</em></div></div>`;
  const lojaIni = `<div class="lj-home"><div class="lj-q">Buscar na Sua Loja${ic('search')}</div><div class="lj-f"><span><i>${ic('house')}</i>Casa</span><span><i>${ic('sun')}</i>Iluminação</span><span><i>${ic('gift')}</i>Presentes</span></div>
        <div class="lj-r"><div class="f-c"><div class="lj-ban"><img src="assets/demo/banner.webp" alt=""><div><b>Coleção Terra</b><em>Ver coleção</em></div></div><div class="lj-dots"><i></i><i></i></div><h3>Em oferta</h3><div class="lj-g">${PROD.map(cardL).join('')}</div></div></div>
        <div class="lj-sh"><div><u></u><h4>Você adicionou à sua sacola:${ic('x')}</h4><div class="lj-ad"><span><img src="assets/demo/vaso.webp" alt="" data-ad="vaso"><img src="assets/demo/presente.webp" alt="" data-ad="presente"><i>${ic('check')}</i></span><p><em></em><b></b></p></div><em class="lj-b" data-b="ir">Ir para sacola</em><em class="lj-b o" data-b="mais">Continuar comprando</em></div></div></div>`;
  // as mesmas telas servem a seção Loja WhatsApp (demo/zap.js)
  F.loja = { topo: topoL, inicio: lojaIni, sacola1: `<div class="lj-x">${cab('Sacola')}<div class="lj-fg">${ic('truck')}<p>Adicione <b>R$ 110,00</b> para <b>entrega grátis</b><u><i style="width:63%"></i></u></p></div>${itemL('vaso', 'Vaso terracota', 189)}${pe(`<p><span>Subtotal</span><span>${rs(189)}</span></p><p class="cp">${ic('tag')}Cupom</p>`, rs(189), 'Continuar', 'seguir')}</div>` };
  const fone = `<div class="fone"><div class="f-h"><span>Ana abre a loja<br>pelo link da conversa</span><span>Confere a sacola<br>e o total</span><span>Escolhe como<br>quer receber</span><span>Paga com Pix,<br>na própria loja</span><span>E o pedido cai<br>direto no console</span></div><div class="f-a"><div class="f-t"><div class="f-st"><b>14:22</b><u></u><span>${ic('activity')}</span></div><div class="f-b">${ic('x')}<span><b>Sua Loja</b><small>${ic('lock')}loja.sualoja.com.br</small></span>${ic('ellipsis-vertical')}</div>
    <div class="f-v">${topoL}<div class="f-tr">
      ${lojaIni}
      <div class="lj-x">${cab('Sacola')}<div class="lj-fg">${ic('truck')}<p>Adicione <b>R$ 11,00</b> para <b>entrega grátis</b><u><i></i></u></p></div>${itemL('vaso', 'Vaso terracota', 189)}${itemL('presente', 'Kit presente', 99)}${pe(`<p><span>Subtotal</span><span>${rs(288)}</span></p><p class="cp">${ic('tag')}Cupom</p>`, rs(288), 'Continuar', 'sacola')}</div>
      <div class="lj-x">${cab('Entrega')}<h3>Como deseja a entrega?</h3><div class="lj-d"><span data-b="receber">${ic('truck')}Receber<br>no endereço</span><span>${ic('store')}Retirar<br>na loja</span></div><div class="lj-e">${ic('map-pin')}<p><b>Rua das Acácias, 120</b>Savassi · Belo Horizonte/MG</p></div><div class="lj-e on"><i></i><p><b>Entrega padrão</b>Chega na quarta, 16/12</p><strong>${rs(18)}</strong></div>${pe(`<p><span>Entrega</span><span>${rs(18)}</span></p>`, rs(306), 'Continuar', 'entrega')}</div>
      <div class="lj-x">${cab('Pagamento')}<h3>Forma de pagamento</h3><div class="lj-e on"><i></i><q>${ic('zap')}</q><p><b>Pix</b>Aprovação na hora</p><em>Na hora</em></div><div class="lj-e"><i></i><q>${ic('credit-card')}</q><p><b>Cartão de crédito</b>Em até 3x sem juros</p></div>${pe(`<p><span>Produtos</span><span>${rs(288)}</span></p><p><span>Entrega</span><span>${rs(18)}</span></p>`, rs(306), 'Pagar com Pix', 'pagar')}</div>
      <div class="lj-ok"><i>${ic('check')}</i><h3>Pagamento confirmado!</h3><p>Enviamos os detalhes para o seu WhatsApp. Você acompanha a entrega por lá.</p><span>Pedido <b>#66230</b></span><dl><div>${ic('truck')}<p><small>Entrega</small>Rua das Acácias, 120<em>Chega na quarta, 16/12</em></p></div><div>${ic('zap')}<p><small>Pagamento</small>Pix<em>${rs(306)}</em></p></div></dl></div>
    </div></div></div></div></div>`;

  F.mundo = `<div class="con">${menu}<main>${inicio}${estat}${atend}${pedidos}${detalhe}${tema}</main></div>${fone}<div class="aviso">${zap()}<span><b>Novo pedido pelo WhatsApp</b><small>Ana Ribeiro · ${rs(306)}</small></span></div><div class="cur"><svg viewBox="0 0 24 24"><path d="M5 2.500v17l4.600-4.300 2.900 6.600 3-1.300-2.900-6.500h6.200z" fill="#1a1a1a" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg><i></i></div>`.replace(/(\.\d)00/g, '$1');
})();
