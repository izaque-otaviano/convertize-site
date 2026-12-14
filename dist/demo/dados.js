/* Demonstração do console: dados fictícios. Nada aqui vem de lojas reais.
   Valores em reais inteiros. Totais, variações e ticket são calculados a partir
   destas listas, então os números sempre batem entre si. */
(() => {
  const D = {};

  D.produtos = [
    { id: 'vaso', nome: 'Vaso terracota', preco: 189, img: 'assets/demo/vaso.webp' },
    { id: 'luminaria', nome: 'Luminária de mesa', preco: 249, img: 'assets/demo/luminaria.webp' },
    { id: 'tacas', nome: 'Jogo de taças', preco: 139, img: 'assets/demo/tacas.webp' },
    { id: 'presente', nome: 'Kit presente', preco: 99, img: 'assets/demo/presente.webp' },
  ];

  D.FRETE = 18;

  D.semFoto = [
    { nome: 'Bandeja de madeira', sku: 'BDJ-014' },
    { nome: 'Porta-retrato duplo', sku: 'PRT-022' },
    { nome: 'Vela aromática figo', sku: 'VEL-107' },
    { nome: 'Jarra de vidro 1 litro', sku: 'JRR-031' },
  ];

  const semana = () => {
    const f = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' });
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - 6 + i);
      return i === 6 ? 'Hoje' : f.format(d).replace('.', '');
    });
  };

  // `antes` é o mesmo trecho do período anterior
  D.periodos = {
    hoje: {
      nome: 'Hoje', unidade: 'hora', comparado: 'ontem até 14h', anterior: 'Ontem',
      rotulos: Array.from({ length: 15 }, (_, h) => h + 'h'),
      pedidos: [1, 0, 0, 0, 0, 1, 2, 3, 5, 8, 11, 10, 9, 8, 6],
      faturamento: [189, 0, 0, 0, 0, 207, 356, 561, 925, 1448, 1991, 1835, 1629, 1424, 1083],
      novos: 23,
      funil: [212, 128, 86, 64],
      antes: {
        pedidos: [0, 1, 0, 0, 0, 1, 2, 3, 4, 7, 9, 10, 8, 7, 5],
        faturamento: [0, 157, 0, 0, 0, 189, 338, 520, 716, 1246, 1611, 1769, 1432, 1239, 929],
        novos: 20,
        funil: [198, 117, 78, 57],
      },
    },
    semana: {
      nome: 'Últimos 7 dias', unidade: 'dia', comparado: 'os 7 dias anteriores', anterior: '7 dias antes',
      rotulos: semana(),
      pedidos: [74, 81, 69, 88, 96, 58, 64],
      faturamento: [13468, 14904, 12351, 16104, 17856, 10266, 11648],
      novos: 171,
      funil: [1720, 1046, 702, 530],
      antes: {
        pedidos: [70, 73, 66, 80, 87, 55, 57],
        faturamento: [12530, 13067, 11748, 14400, 15747, 9735, 10146],
        novos: 158,
        funil: [1612, 967, 640, 488],
      },
    },
  };

  D.etapas = ['Carrinhos', 'Calcularam o frete', 'Escolheram o pagamento', 'Viraram pedido'];

  D.status = {
    aguardando: { nome: 'Aguardando pagamento', filtro: 'Aguardando', tom: 'amber' },
    enviar: { nome: 'A enviar', filtro: 'A enviar', tom: 'orange' },
    enviado: { nome: 'Enviado', filtro: 'Enviados', tom: 'blue' },
    entregue: { nome: 'Entregue', filtro: 'Entregues', tom: 'green' },
  };

  const ped = (num, cliente, origem, status, hora, itens, pagamento, cidade) =>
    ({ num, cliente, origem, status, hora, itens, pagamento, cidade });
  D.pedidos = [
    ped(10481, 'Marina Duarte', 'site', 'enviar', '14:12', { vaso: 1, presente: 1 }, 'Pix', 'Curitiba, PR'),
    ped(10480, 'Caio Brandão', 'whatsapp', 'aguardando', '13:58', { luminaria: 1 }, 'Boleto', 'Recife, PE'),
    ped(10479, 'Lívia Sampaio', 'site', 'enviar', '13:31', { tacas: 2 }, 'Cartão em 2x', 'Campinas, SP'),
    ped(10478, 'Otávio Reis', 'whatsapp', 'enviado', '12:47', { vaso: 2 }, 'Pix', 'Niterói, RJ'),
    ped(10477, 'Helena Prado', 'site', 'enviado', '11:20', { luminaria: 1, tacas: 1 }, 'Cartão em 3x', 'Goiânia, GO'),
    ped(10476, 'Renan Couto', 'site', 'aguardando', '10:55', { presente: 2 }, 'Pix', 'Salvador, BA'),
    ped(10475, 'Beatriz Nunes', 'whatsapp', 'entregue', '10:08', { vaso: 1, tacas: 1 }, 'Pix', 'São Paulo, SP'),
    ped(10474, 'Davi Moura', 'site', 'entregue', '09:36', { presente: 1, luminaria: 1 }, 'Cartão à vista', 'Vitória, ES'),
  ];

  // quem: 'c' cliente, 'l' loja. `link` mostra o cartão do catálogo.
  D.conversas = [
    { id: 'ana', nome: 'Ana Ribeiro', cidade: 'Belo Horizonte, MG', hora: '14:20', novo: true,
      msgs: [
        { quem: 'c', hora: '14:18', txt: 'Oi! Vi o vaso terracota de vocês. Ainda tem?' },
        { quem: 'l', hora: '14:19', txt: 'Oi, Ana! Temos sim, a pronta entrega. Você pode ver tudo por aqui:', link: true },
        { quem: 'c', hora: '14:20', txt: 'Que lindo! Quero um, e talvez um presente também.' },
      ] },
    { id: 'joao', nome: 'João Teles', cidade: 'Florianópolis, SC', hora: '13:52', novo: true,
      msgs: [
        { quem: 'c', hora: '13:50', txt: 'Boa tarde! Procuro uma luminária para a sala.' },
        { quem: 'c', hora: '13:52', txt: 'Vocês entregam em Florianópolis?' },
      ] },
    { id: 'sofia', nome: 'Sofia Lemos', cidade: 'Porto Alegre, RS', hora: '12:05',
      msgs: [
        { quem: 'c', hora: '12:01', txt: 'Oi, preciso de taças para um jantar no sábado.' },
        { quem: 'l', hora: '12:05', txt: 'Oi, Sofia! Temos um jogo que combina bem com jantar. Quer ver as opções?' },
      ] },
  ];

  D.respostas = [
    { id: 'catalogo', rotulo: 'Enviar catálogo', txt: 'Aqui está o nosso catálogo. É só escolher e adicionar à sacola:', link: true },
    { id: 'entrega', rotulo: 'Falar da entrega', txt: 'Entregamos na sua cidade em até 5 dias úteis, por R$ 18.' },
    { id: 'ajuda', rotulo: 'Oferecer ajuda', txt: 'Se precisar de ajuda para escolher, estou por aqui.' },
  ];

  D.secoes = [
    { id: 'banner', nome: 'Banner', det: 'Coleção Terra', ic: 'imagem' },
    { id: 'beneficios', nome: 'Benefícios', det: '3 itens', ic: 'selo' },
    { id: 'produtos', nome: 'Produtos', det: 'Mais pedidos', ic: 'grade' },
    { id: 'categorias', nome: 'Categorias', det: 'Atalhos', ic: 'formas' },
  ];
  D.cores = [
    { nome: 'Carvão', hex: '#292524' }, { nome: 'Terracota', hex: '#a8471f' }, { nome: 'Verde', hex: '#3e6f4e' },
    { nome: 'Azul', hex: '#2f5d8c' }, { nome: 'Vinho', hex: '#7a2f4b' },
  ];

  window.ConsoleDemo = { D, telas: {} };
})();
