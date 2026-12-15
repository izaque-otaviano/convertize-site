/* Movimento das páginas institucionais (inst.css). Um momento por página, sempre ligado ao que entra na tela. */
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aoVer = (el, fn) => {
    if (!el) return;
    if (!('IntersectionObserver' in window)) return fn();
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); fn(); } }), { threshold: .35 });
    o.observe(el);
  };
  const espera = ms => new Promise(r => setTimeout(r, ms));

  /* Conversa com a IA: o pedido é digitado, enviado e a resposta chega */
  const term = document.querySelector('.in-term');
  if (term) {
    const lista = term.querySelector('ol'), campo = term.querySelector('footer b');
    const falas = JSON.parse(term.dataset.falas);
    const linha = (cls, txt) => {
      const li = document.createElement('li'); li.className = cls;
      li.innerHTML = cls === 'ia' ? '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span></span>' : '<span></span>';
      li.querySelector('span').textContent = txt; lista.append(li);
      requestAnimationFrame(() => li.classList.add('on'));
      while (lista.children.length > 6) lista.firstChild.remove();
    };
    aoVer(term, async () => {
      if (calmo) { falas.forEach(([a, b]) => { linha('eu', a); linha('ia', b); }); return; }
      for (let k = 0; ; k = (k + 1) % falas.length) {
        const [a, b] = falas[k];
        for (let n = 1; n <= a.length; n++) { campo.textContent = a.slice(0, n); await espera(34); }
        await espera(500); campo.textContent = ''; linha('eu', a);
        await espera(1100); linha('ia', b); await espera(2600);
      }
    });
  }

  /* Do zero ou migrando: troca o caminho e refaz o percurso das etapas */
  const rota = document.querySelector('.in-rota');
  if (rota) {
    const itens = [...rota.querySelectorAll('.in-fx li')], fio = rota.querySelector('.in-fx>i');
    let vez = 0; rota.classList.add('js');
    const percorre = async () => {
      const eu = ++vez;
      itens.forEach(li => li.classList.remove('on')); fio.style.setProperty('--p', 0);
      if (calmo) { itens.forEach(li => li.classList.add('on')); fio.style.setProperty('--p', 1); return; }
      await espera(120); if (eu !== vez) return;
      fio.style.setProperty('--p', 1);
      for (const li of itens) { if (eu !== vez) return; li.classList.add('on'); await espera(780); }
    };
    document.querySelectorAll('.in-tabs button').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.in-tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
      rota.dataset.v = b.dataset.v; percorre();
    }));
    aoVer(rota, percorre);
  }

  /* Assistente de compra: o botão flutuante abre a conversa, e a conversa acontece sozinha até alguém mexer */
  const loja = document.querySelector('.as-loja');
  if (loja) {
    const bot = loja.querySelector('.as-bot'), lista = loja.querySelector('.as-chat ol'), fecha = loja.querySelector('.as-chat header button');
    const falas = JSON.parse(loja.dataset.falas); let vez = 0;
    const li = (cls, html) => { const e = document.createElement('li'); e.className = cls; e.innerHTML = html; lista.append(e); return e; };
    const prod = (P) => P.map(([img, n, v]) => `<a href="#contato" tabindex="-1"><img src="assets/demo/${img}.webp" alt=""><b>${n}</b><span>${v}</span></a>`).join('');
    const tudo = () => { lista.innerHTML = ''; falas.forEach(([q, t, P]) => { li(q, P ? prod(P) : t); }); };
    const conversa = async () => {
      const eu = ++vez; lista.innerHTML = '';
      for (const [q, t, P] of falas) {
        if (q !== 'eu') { const d = li('dg', '<i></i><i></i><i></i>'); await espera(1100); d.remove(); if (eu !== vez) return; }
        li(q, P ? prod(P) : t); await espera(q === 'eu' ? 900 : 1700); if (eu !== vez) return;
      }
    };
    let manual = false;
    bot.addEventListener('click', () => { manual = true; loja.classList.add('ab'); calmo ? tudo() : conversa(); });
    fecha.addEventListener('click', () => { manual = true; vez++; loja.classList.remove('ab'); });
    aoVer(loja, async () => {
      if (calmo) { loja.classList.add('ab'); tudo(); return; }
      while (!manual) {
        await espera(1800); if (manual) break; loja.classList.add('ab'); await conversa(); if (manual) break;
        await espera(4200); if (manual) break; loja.classList.remove('ab'); vez++;
      }
    });
  }

  /* Convertize Log: as alterações entram no topo da lista, uma a uma */
  const feed = document.querySelector('.lg-feed');
  if (feed) {
    const ol = feed.querySelector('ol'), E = JSON.parse(feed.dataset.ev), cont = feed.querySelector('header span'); let k = 0, total = 1284;
    const poe = () => { const [h, t, a] = E[k % E.length]; k++; const li = document.createElement('li'); li.innerHTML = `<time>${h}</time><b>${t}</b><span>${a}</span>`; ol.prepend(li); while (ol.children.length > 6) ol.lastChild.remove(); cont.textContent = (total++).toLocaleString('pt-BR') + ' alterações no mês'; };
    for (let n = 0; n < 5; n++) poe();
    if (!calmo) aoVer(feed, async () => { for (;;) { await espera(2600); if (!document.hidden) poe(); } });
  }

  /* Central de ajuda: o campo filtra as categorias enquanto a pessoa digita */
  const busca = document.querySelector('.aj-b input');
  if (busca) {
    const itens = [...document.querySelectorAll('.aj-g li')], vazio = document.querySelector('.aj-0');
    const limpa = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    busca.addEventListener('input', () => { const q = limpa(busca.value.trim()); let n = 0;
      itens.forEach((li) => { const ok = !q || limpa(li.textContent).includes(q); li.hidden = !ok; n += ok; }); vazio.hidden = n > 0; });
  }
})();
