/* Pedidos: tabela, filtro por status e painel com o detalhe. */
(() => {
  const C = window.ConsoleDemo;
  const { D } = C;
  const origem = (o) => (o === 'whatsapp' ? `<span class="cd-org wp">${C.ic('zap')}WhatsApp</span>` : `<span class="cd-org">${C.ic('globo')}Loja online</span>`);
  const status = (s) => `<span class="cd-st ${D.status[s].tom}"><i></i>${D.status[s].nome}</span>`;
  const quando = (p) => (p.simulado ? 'agora' : 'hoje, ' + p.hora);
  const ORDEM = ['aguardando', 'enviar', 'enviado', 'entregue'];
  const PASSOS = ['Pedido recebido', 'Pagamento confirmado', 'Enviado', 'Entregue'];

  C.telas.pedidos = {
    titulo: 'Pedidos',
    pinta(el) {
      const { pedidos, filtro } = C.S;
      const ver = pedidos.filter((p) => filtro === 'todos' || p.status === filtro);
      const op = [['todos', 'Todos', pedidos.length], ...ORDEM.map((s) => [s, D.status[s].filtro, pedidos.filter((p) => p.status === s).length])];
      C.pinta(el, `
        <div class="cd-linha-topo"><p class="cd-sub">Pedidos da loja online e do WhatsApp na mesma lista.</p></div>
        <div class="cd-filtros" role="group" aria-label="Filtrar por status">${op.map(([id, n, q]) => `<button type="button" data-a="filtrar" data-v="${id}" data-f="fil-${id}" aria-pressed="${id === filtro}">${n} <span>${q}</span></button>`).join('')}</div>
        <div class="cd-cartao cd-tab-w"><table class="cd-tab">
          <thead><tr><th scope="col">Pedido</th><th scope="col">Cliente</th><th scope="col">Origem</th><th scope="col">Status</th><th scope="col" class="d">Valor</th></tr></thead>
          <tbody>${ver.map((p) => `<tr${p.simulado ? ' class="novo"' : ''}><td><button type="button" data-a="abrir" data-v="${p.num}" data-f="ped-${p.num}" aria-label="Abrir pedido ${p.num}">#${p.num}</button>${p.simulado ? '<em>Seu pedido</em>' : ''}<small>${quando(p)}</small></td><td>${p.cliente}</td><td>${origem(p.origem)}</td><td>${status(p.status)}</td><td class="d">${C.rs2(C.total(p.itens))}</td></tr>`).join('')}</tbody>
        </table></div>
        <p class="cd-rod">${ver.length === 1 ? '1 pedido' : ver.length + ' pedidos'} nesta lista de exemplo. Toque em um pedido para ver os detalhes.</p>`);
    },
    acao: {
      filtrar(v) { C.S.filtro = v; C.repinta(); },
      abrir(v) {
        const p = C.S.pedidos.find((x) => x.num === +v);
        if (!p) return;
        const feito = ORDEM.indexOf(p.status);
        const hora = (i) => (i === 0 ? quando(p) : i <= feito ? 'concluído' : 'a seguir');
        C.abre('Pedido #' + p.num, `
          <div class="cd-d-topo">${status(p.status)}${origem(p.origem)}</div>
          <p class="cd-d-cli"><b>${p.cliente}</b><span>${p.cidade}</span></p>
          <ul class="cd-lista">${C.linhas(p.itens).map((l) => `<li><img src="${l.img}" alt="" width="44" height="44"><span><b>${l.nome}</b><small>${l.q} × ${C.rs2(l.preco)}</small></span><strong>${C.rs2(l.sub)}</strong></li>`).join('')}</ul>
          <dl class="cd-d-val"><div><dt>Produtos</dt><dd>${C.rs2(C.subtotal(p.itens))}</dd></div><div><dt>Entrega</dt><dd>${C.rs2(D.FRETE)}</dd></div><div class="t"><dt>Total</dt><dd>${C.rs2(C.total(p.itens))}</dd></div></dl>
          <dl class="cd-d-inf"><div><dt>Pagamento</dt><dd>${p.pagamento}</dd></div><div><dt>Entrega</dt><dd>Padrão, até 5 dias úteis</dd></div></dl>
          <h4>Linha do tempo</h4>
          <ol class="cd-tempo">${PASSOS.map((t, i) => `<li class="${i <= feito ? 'ok' : ''}"><b>${t}</b><small>${hora(i)}</small></li>`).join('')}</ol>
          ${p.conversa ? `<button type="button" class="cd-bt sec" data-a="conversa-do-pedido" data-v="${p.conversa}">Ver a conversa</button>` : ''}`);
      },
    },
  };
})();
