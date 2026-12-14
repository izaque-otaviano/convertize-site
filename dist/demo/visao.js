/* Visão geral: indicadores, gráficos por período e funil. */
(() => {
  const C = window.ConsoleDemo;
  if (!C) return;
  const { D } = C;

  // pedidos simulados no WhatsApp entram no último ponto do dia
  const leitura = (chave) => {
    const p = D.periodos[chave];
    const novos = C.S.pedidos.filter((x) => x.simulado);
    const extra = C.soma(novos.map((x) => C.total(x.itens)));
    const fim = (l, v) => l.map((n, i) => (i === l.length - 1 ? n + v : n));
    const acum = (l) => { let s = 0; return l.map((v) => (s += v)); };
    const r = { ...p, pedidos: fim(p.pedidos, novos.length), faturamento: fim(p.faturamento, extra), funil: p.funil.map((v) => v + novos.length) };
    r.acumulado = acum(r.faturamento);
    r.antesAcumulado = acum(p.antes.faturamento);
    r.kpi = {
      pedidos: C.soma(r.pedidos), antesPedidos: C.soma(p.antes.pedidos),
      fat: C.soma(r.faturamento), antesFat: C.soma(p.antes.faturamento),
    };
    r.kpi.ticket = r.kpi.fat / r.kpi.pedidos;
    r.kpi.antesTicket = r.kpi.antesFat / r.kpi.antesPedidos;
    return r;
  };

  const variacao = (a, b) => {
    const v = (a / b - 1) * 100;
    const t = Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
    return `<span class="cd-var ${v >= 0 ? 'sobe' : 'desce'}"><span aria-hidden="true">${v >= 0 ? '↑' : '↓'}</span><span class="cd-sr">${v >= 0 ? 'alta de' : 'queda de'}</span> ${t}</span>`;
  };

  const teto = (max) => {
    const p = 10 ** Math.floor(Math.log10(max));
    const m = [1, 1.2, 1.5, 2, 3, 4, 5, 6, 8, 10].find((k) => k * p >= max);
    return m * p;
  };

  /* gráfico em SVG na largura real; mouse, toque e setas movem o mesmo ponto */
  const grafico = (el, { tipo, r, valores, antes, fmt, nome }) => {
    const n = valores.length;
    const max = teto(Math.max(...valores, ...antes) * 1.02);
    const M = { t: 10, r: 6, b: 22, l: tipo === 'linha' ? 46 : 30 };
    let idx = n - 1;
    let W = 0;
    const dica = document.createElement('div');
    dica.className = 'cd-dica';
    el.tabIndex = 0;
    el.setAttribute('role', 'slider');
    el.setAttribute('aria-label', nome + '. Use as setas para percorrer');
    el.setAttribute('aria-valuemin', 0);
    el.setAttribute('aria-valuemax', n - 1);
    let H = 168;
    const y = (v) => M.t + (H - M.t - M.b) * (1 - v / max);
    const passo = () => (W - M.l - M.r) / n;
    const x = (i) => (tipo === 'linha' ? M.l + ((W - M.l - M.r) * i) / (n - 1) : M.l + passo() * (i + .5));

    const desenha = () => {
      W = el.clientWidth;
      if (!W) return;
      H = el.clientHeight;
      const eixos = [0, .5, 1].map((k) => `<line x1="${M.l}" x2="${W - M.r}" y1="${y(max * k)}" y2="${y(max * k)}" class="g"/><text x="${M.l - 8}" y="${y(max * k) + 4}" text-anchor="end">${tipo === 'linha' ? (max * k >= 1000 ? C.num(max * k / 1000) + ' mil' : C.num(max * k)) : C.num(Math.round(max * k))}</text>`).join('');
      const salto = n > 8 ? (W < 340 ? 4 : 2) : 1;
      const rot = r.rotulos.map((t, i) => (i % salto ? '' : `<text x="${x(i)}" y="${H - 5}" text-anchor="${tipo === 'linha' && i === 0 ? 'start' : tipo === 'linha' && i === n - 1 ? 'end' : 'middle'}">${t}</text>`)).join('');
      let arte;
      if (tipo === 'barra') {
        const b = Math.min(22, passo() * .5);
        const l = Math.min(40, passo() * .84);
        arte = valores.map((v, i) => `<rect class="a" x="${x(i) - l / 2}" width="${l}" y="${y(antes[i])}" height="${Math.max(0, H - M.b - y(antes[i]))}" rx="3"/><rect class="b" style="--i:${i}" data-i="${i}" x="${x(i) - b / 2}" width="${b}" y="${y(v)}" height="${Math.max(0, H - M.b - y(v))}" rx="3"/>`).join('');
      } else {
        const l = (vs) => vs.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
        arte = `<path class="area" d="${l(valores)}L${x(n - 1)} ${H - M.b}L${x(0)} ${H - M.b}Z"/><path class="l2" d="${l(antes)}"/><path class="l1" pathLength="1" d="${l(valores)}"/><line class="guia" y1="${M.t}" y2="${H - M.b}"/><circle class="pt" r="4.5"/>`;
      }
      el.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true">${eixos}${rot}${arte}</svg>`;
      el.append(dica);
      marca(idx, el.matches(':focus-visible'));
    };
    const marca = (i, mostra = true) => {
      idx = Math.max(0, Math.min(n - 1, i));
      el.setAttribute('aria-valuenow', idx);
      el.setAttribute('aria-valuetext', `${r.rotulos[idx]}: ${fmt(valores[idx])}. ${r.anterior}: ${fmt(antes[idx])}`);
      dica.innerHTML = `<b>${r.rotulos[idx]}</b><span><i class="c1"></i>${r.unidade === 'hora' ? 'Hoje' : 'Atual'} <em>${fmt(valores[idx])}</em></span><span><i class="c2"></i>${r.anterior} <em>${fmt(antes[idx])}</em></span>`;
      el.classList.toggle('mostra', mostra);
      const px = x(idx);
      const topo = y(Math.max(valores[idx], antes[idx]));
      const larg = dica.offsetWidth || 150;
      dica.style.left = Math.max(0, Math.min(W - larg, px - larg / 2)) + 'px';
      dica.style.top = Math.max(-34, topo - (dica.offsetHeight || 70) - 10) + 'px';
      if (tipo === 'linha') {
        const g = el.querySelector('.guia');
        g.setAttribute('x1', px); g.setAttribute('x2', px);
        const c = el.querySelector('.pt');
        c.setAttribute('cx', px); c.setAttribute('cy', y(valores[idx]));
      } else el.querySelectorAll('.b').forEach((b) => b.classList.toggle('on', +b.dataset.i === idx));
    };
    const perto = (e) => {
      const px = e.clientX - el.getBoundingClientRect().left;
      marca(tipo === 'linha' ? Math.round(((px - M.l) / (W - M.l - M.r)) * (n - 1)) : Math.floor((px - M.l) / passo()));
    };
    el.addEventListener('pointermove', perto);
    el.addEventListener('pointerdown', perto);
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !el.matches(':focus-visible')) el.classList.remove('mostra'); });
    el.addEventListener('focus', () => marca(idx, el.matches(':focus-visible')));
    el.addEventListener('blur', () => el.classList.remove('mostra'));
    el.addEventListener('keydown', (e) => {
      const k = { ArrowRight: idx + 1, ArrowUp: idx + 1, ArrowLeft: idx - 1, ArrowDown: idx - 1, Home: 0, End: n - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault();
      marca(k);
    });
    new ResizeObserver(() => { if (el.isConnected && el.clientWidth !== W) desenha(); }).observe(el);
    desenha();
  };

  const kpi = (nome, valor, v, comp, acao) => {
    const dentro = `<span class="cd-k-n">${nome}${acao ? C.ic('seta') : ''}</span><strong>${valor}</strong><span class="cd-k-v">${v} <span>vs. ${comp}</span></span>`;
    return acao ? `<button type="button" class="cd-kpi" data-a="ir" data-v="pedidos" data-f="kpi-pedidos" aria-label="${nome}: ${valor}. Abrir Pedidos">${dentro}</button>` : `<div class="cd-kpi">${dentro}</div>`;
  };

  C.telas.visao = {
    titulo: 'Visão geral',
    pinta(el) {
      const ch = C.S.periodo;
      const r = leitura(ch);
      const k = r.kpi;
      const topo = r.funil[0];
      const quedas = r.funil.map((v, i) => (i ? 1 - v / r.funil[i - 1] : 0));
      const pior = quedas.indexOf(Math.max(...quedas));
      C.pinta(el, `
        <div class="cd-linha-topo">
          <p class="cd-sub">Acompanhe as vendas da loja${ch === 'hoje' ? ' até 14h' : ''}.</p>
          <div class="cd-seg" role="group" aria-label="Período">${Object.entries(D.periodos).map(([c, p]) => `<button type="button" data-a="periodo" data-v="${c}" data-f="per-${c}" aria-pressed="${c === ch}">${p.nome}</button>`).join('')}</div>
        </div>
        <div class="cd-kpis">
          ${kpi('Pedidos', C.num(k.pedidos), variacao(k.pedidos, k.antesPedidos), r.comparado, true)}
          ${kpi('Faturamento', C.rs(k.fat), variacao(k.fat, k.antesFat), r.comparado)}
          ${kpi('Ticket médio', C.rs2(k.ticket), variacao(k.ticket, k.antesTicket), r.comparado)}
          ${kpi('Clientes novos', C.num(r.novos), variacao(r.novos, r.antes.novos), r.comparado)}
        </div>
        <button type="button" class="cd-alerta" data-a="semfoto" data-f="semfoto"><span class="cd-al-ic">${C.ic('semfoto')}</span><span><b>${D.semFoto.length} produtos sem foto</b> Inclua a imagem para completar o cadastro.</span><span class="cd-al-ir">Ver produtos${C.ic('seta')}</span></button>
        <div class="cd-graficos">
          <section class="cd-cartao"><header><h3>Pedidos por ${r.unidade}</h3><span class="cd-leg"><i class="c1"></i>${ch === 'hoje' ? 'Hoje' : 'Atual'}<i class="c2"></i>${r.anterior}</span></header><div class="cd-graf" data-g="pedidos" data-f="g-pedidos"></div></section>
          <section class="cd-cartao"><header><h3>Faturamento acumulado</h3><span class="cd-leg"><i class="c1"></i>${ch === 'hoje' ? 'Hoje' : 'Atual'}<i class="c2"></i>${r.anterior}</span></header><div class="cd-graf" data-g="fat" data-f="g-fat"></div></section>
        </div>
        <section class="cd-cartao cd-funil"><header><h3>Funil de vendas</h3></header>
          <ol>${r.funil.map((v, i) => `<li><span class="cd-k-n">${D.etapas[i]}</span><strong>${C.num(v)}${i === pior ? '<em>maior queda</em>' : ''}</strong><span class="cd-barra"><i style="--p:${v / topo}"></i></span><span class="cd-fn">${(v / topo * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}% dos carrinhos</span></li>`).join('')}</ol>
        </section>`);
      grafico(el.querySelector('[data-g="pedidos"]'), { tipo: 'barra', r, valores: r.pedidos, antes: r.antes.pedidos, nome: 'Pedidos por ' + r.unidade, fmt: (v) => C.num(v) + (v === 1 ? ' pedido' : ' pedidos') });
      grafico(el.querySelector('[data-g="fat"]'), { tipo: 'linha', r, valores: r.acumulado, antes: r.antesAcumulado, nome: 'Faturamento acumulado', fmt: C.rs });
    },
    acao: {
      periodo(v) { if (C.S.periodo === v) return; C.S.periodo = v; C.repinta(); C.anuncia('Mostrando ' + D.periodos[v].nome.toLowerCase() + '.'); },
      semfoto() {
        C.abre('Produtos sem foto', `<p class="cd-sub">No console, é por aqui que se chega ao produto para incluir a imagem.</p><ul class="cd-lista">${D.semFoto.map((p) => `<li><span class="cd-sem">${C.ic('semfoto')}</span><span><b>${p.nome}</b><small>${p.sku}</small></span></li>`).join('')}</ul>`);
      },
    },
  };
  C.comeca();
})();
