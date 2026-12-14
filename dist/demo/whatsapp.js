/* Loja WhatsApp: conversa à esquerda, o que o cliente vê no celular à direita.
   A compra acontece no catálogo aberto pelo link, nunca dentro do chat. */
(() => {
  const C = window.ConsoleDemo;
  const { D } = C;
  const av = (n) => `<span class="cd-av" aria-hidden="true">${n.split(' ').map((p) => p[0]).slice(0, 2).join('')}</span>`;
  const pessoa = (id) => D.conversas.find((c) => c.id === id);
  const atual = () => C.S.conversas[C.S.conversa];

  const msg = (m, c) => {
    if (m.sis) return `<li class="sis"><span>${m.txt}</span>${m.num ? `<button type="button" data-a="pedido" data-v="${m.num}" data-f="sis-${m.num}">Ver em Pedidos</button>` : ''}</li>`;
    return `<li class="${m.quem === 'l' ? 'loja' : 'cli'}"><span class="cd-sr">${m.quem === 'l' ? 'Loja' : c.nome}:</span><p>${m.txt}</p>${m.link ? `<button type="button" class="cd-lk" data-a="catalogo" data-f="abrir-cat"><img src="${D.produtos[0].img}" alt="" width="46" height="46"><span><b>Catálogo da Sua Loja</b><small>loja.suamarca.com</small></span><em>Abrir</em></button>` : ''}<time>${m.hora}</time></li>`;
  };

  const mais = (p, q) => `<div class="cd-passo"><button type="button" data-a="tirar" data-v="${p.id}" data-f="menos-${p.id}" aria-label="Diminuir ${p.nome}">${C.ic('menos')}</button><span aria-label="${q} na sacola">${q}</span><button type="button" data-a="somar" data-v="${p.id}" data-f="mais-${p.id}" aria-label="Aumentar ${p.nome}">${C.ic('mais')}</button></div>`;

  const telefone = (cv, c) => {
    const barra = (t, v) => `<div class="cd-cel-barra">${v ? `<button type="button" data-a="${v}" data-f="volta-cel" aria-label="Voltar">${C.ic('seta')}</button>` : C.ic('cadeado')}<span><b>${t}</b><small>loja.suamarca.com</small></span></div>`;
    const q = C.qtd(cv.itens);
    if (cv.vista === 'pronto') {
      return `${barra('Sua Loja')}<div class="cd-cel-fim"><span class="cd-okk">${C.ic('ok')}</span><h4 tabindex="-1" data-f="fim-t">Pedido #${cv.pedido} criado</h4><p>${C.rs2(cv.valor)}, só nesta demonstração.</p><button type="button" class="cd-bt" data-a="pedido" data-v="${cv.pedido}" data-f="ver-ped">Ver em Pedidos</button><button type="button" class="cd-bt sec" data-a="catalogo" data-f="nova">Comprar de novo</button></div>`;
    }
    if (cv.vista === 'sacola') {
      return `${barra('Sacola', 'catalogo')}<div class="cd-cel-rola" data-rola="sacola">${q ? `<ul class="cd-sac">${C.linhas(cv.itens).map((l) => `<li><img src="${l.img}" alt="" width="48" height="48"><span><b>${l.nome}</b><small>${C.rs2(l.sub)}</small></span>${mais(l, l.q)}<button type="button" class="cd-rem" data-a="remover" data-v="${l.id}" data-f="rem-${l.id}" aria-label="Remover ${l.nome}">${C.ic('x')}</button></li>`).join('')}</ul><dl class="cd-d-val"><div><dt>Produtos</dt><dd>${C.rs2(C.subtotal(cv.itens))}</dd></div><div><dt>Entrega</dt><dd>${C.rs2(D.FRETE)}</dd></div><div class="t"><dt>Total</dt><dd>${C.rs2(C.total(cv.itens))}</dd></div></dl>` : '<p class="cd-vazio">A sacola está vazia.</p>'}</div><div class="cd-cel-pe">${q ? '<button type="button" class="cd-bt" data-a="simular" data-f="simular">Simular pedido</button>' : '<button type="button" class="cd-bt sec" data-a="catalogo" data-f="voltar-cat">Voltar ao catálogo</button>'}</div>`;
    }
    if (cv.vista === 'catalogo') {
      return `${barra('Sua Loja')}<div class="cd-cel-rola" data-rola="cat"><ul class="cd-cat">${D.produtos.map((p) => `<li><img src="${p.img}" alt="${p.nome}" width="150" height="150"><b>${p.nome}</b><span>${C.rs(p.preco)}</span>${cv.itens[p.id] ? mais(p, cv.itens[p.id]) : `<button type="button" class="cd-add" data-a="somar" data-v="${p.id}" data-f="mais-${p.id}" aria-label="Adicionar ${p.nome}">Adicionar</button>`}</li>`).join('')}</ul></div><div class="cd-cel-pe"><button type="button" class="cd-bt" data-a="sacola" data-f="sacola"${q ? '' : ' disabled'}>${q ? `Ver sacola (${q}) <span>${C.rs(C.subtotal(cv.itens))}</span>` : 'Adicione um produto'}</button></div>`;
    }
    const temLink = cv.msgs.some((m) => m.link);
    return `<div class="cd-cel-esp">${C.ic('link')}<h4>O que o cliente vê</h4><p>${temLink ? `${c.nome.split(' ')[0]} recebeu o link do catálogo.` : 'Envie o catálogo para o cliente receber o link.'}</p>${temLink ? '<button type="button" class="cd-bt" data-a="catalogo" data-f="abrir-cel">Abrir o catálogo</button>' : '<button type="button" class="cd-bt" data-a="resposta" data-v="catalogo" data-f="enviar-cel">Enviar catálogo</button>'}</div>`;
  };

  const rola = () => { const l = document.querySelector('.cd .cd-msgs'); if (l) l.scrollTop = l.scrollHeight; };
  const mudaQtd = (id, d) => {
    const i = atual().itens;
    i[id] = Math.max(0, Math.min(9, (i[id] || 0) + d));
    if (!i[id]) delete i[id];
    C.repinta();
    const n = C.qtd(i);
    C.anuncia(n ? `${n} ${n === 1 ? 'item' : 'itens'} na sacola, ${C.rs(C.subtotal(i))}.` : 'Sacola vazia.');
  };
  // o controle focado pode ter sumido: leva o foco a um vizinho que exista
  const foca = (...fs) => { for (const f of fs) { const e = document.querySelector(`.cd [data-f="${f}"]`); if (e && !e.disabled) { e.focus({ preventScroll: true }); return; } } };

  C.telas.whatsapp = {
    titulo: 'Loja WhatsApp',
    pinta(el) {
      const id = C.S.conversa;
      const c = pessoa(id);
      const cv = atual();
      cv.novo = false;
      const passo = cv.vista === 'pronto' ? 3 : C.qtd(cv.itens) ? 2 : cv.vista === 'fechado' ? 0 : 1;
      C.pinta(el, `
        <ol class="cd-guia" aria-label="Como funciona">${['Abra o catálogo', 'Adicione produtos', 'Simule o pedido'].map((t, i) => `<li class="${passo > i ? 'ok' : passo === i ? 'on' : ''}"><i>${passo > i ? C.ic('ok') : i + 1}</i>${t}</li>`).join('')}</ol>
        <div class="cd-zap">
          <div class="cd-convs" role="group" aria-label="Conversas">${D.conversas.map((x) => { const e = C.S.conversas[x.id]; const u = e.msgs[e.msgs.length - 1]; return `<button type="button" data-a="conversa" data-v="${x.id}" data-f="conv-${x.id}" aria-pressed="${x.id === id}">${av(x.nome)}<span><b>${x.nome}</b><small>${u.txt}</small></span>${e.novo ? '<i class="cd-n"><span class="cd-sr">Nova mensagem</span></i>' : ''}</button>`; }).join('')}</div>
          <section class="cd-chat" aria-label="Conversa com ${c.nome}">
            <header>${av(c.nome)}<span><b>${c.nome}</b><small>${c.cidade}</small></span></header>
            <ul class="cd-msgs" data-rola="m-${id}" tabindex="0" aria-label="Mensagens">${cv.msgs.map((m) => msg(m, c)).join('')}</ul>
            <div class="cd-resp"><span id="cd-resp-t">Respostas rápidas</span><div role="group" aria-labelledby="cd-resp-t">${D.respostas.map((r) => `<button type="button" data-a="resposta" data-v="${r.id}" data-f="resp-${r.id}">${r.rotulo}</button>`).join('')}</div></div>
          </section>
          <section class="cd-fone" aria-label="Celular do cliente"><div class="cd-cel"><div class="cd-cel-tela">${telefone(cv, c)}</div></div></section>
        </div>`);
      if (C.ultimaConversa !== id) { C.ultimaConversa = id; rola(); }
    },
    acao: {
      conversa(v) { C.S.conversa = v; C.ultimaConversa = null; C.repinta(); },
      catalogo() { const cv = atual(); cv.vista = 'catalogo'; C.repinta(); foca('mais-vaso'); C.mostra(document.querySelector('.cd .cd-fone')); },
      sacola() { atual().vista = 'sacola'; C.repinta(); foca('simular'); },
      somar(v) { mudaQtd(v, 1); },
      tirar(v) { mudaQtd(v, -1); foca('menos-' + v, 'mais-' + v, 'simular', 'voltar-cat'); },
      remover(v) { mudaQtd(v, -9); foca('simular', 'voltar-cat'); },
      resposta(v) {
        const r = D.respostas.find((x) => x.id === v);
        const cv = atual();
        cv.msgs = cv.msgs.concat({ quem: 'l', hora: 'agora', txt: r.txt, link: r.link });
        C.repinta();
        rola();
        C.anuncia('Mensagem enviada na demonstração.');
      },
      simular() {
        const cv = atual();
        const c = pessoa(C.S.conversa);
        const num = Math.max(...C.S.pedidos.map((p) => p.num)) + 1;
        C.S.pedidos = [{ num, cliente: c.nome, origem: 'whatsapp', status: 'aguardando', hora: 'agora', itens: { ...cv.itens }, pagamento: 'Pix (exemplo)', cidade: c.cidade, conversa: c.id, simulado: true }, ...C.S.pedidos];
        Object.assign(cv, { valor: C.total(cv.itens), pedido: num, itens: {}, vista: 'pronto' });
        cv.msgs = cv.msgs.concat({ sis: true, num, txt: `Pedido #${num} criado pelo catálogo` });
        C.repinta();
        rola();
        foca('ver-ped');
        C.anuncia(`Pedido ${num} criado. Ele já aparece na área de Pedidos.`);
      },
    },
  };
})();
