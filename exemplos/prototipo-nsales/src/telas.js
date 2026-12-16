/**
 * Registro das telas do protótipo. É a única lista a manter: o router, o menu lateral e a tela inicial
 * (roteiro de revisão) saem daqui. Veja os campos no README do protótipo.
 */
export default [
  {
    caminho: '/m07/cotacoes',
    nome: 'Cotações Expressas',
    componente: () => import('@/views/m07/CotacoesLista.vue'),
    requisitos: ['M07-RF-002'],
    revisar: 'Colunas, filtros, ordem padrão (mais recentes no topo), busca e paginação da lista.',
    modulo: 'M07 — Cotação Expressa',
    icone: 'cil-dollar',
  },
  {
    caminho: '/m07/cotacoes/:id',
    exemplo: '/m07/cotacoes/30',
    nome: 'Cotação Expressa',
    componente: () => import('@/views/m07/CotacaoDetalhe.vue'),
    requisitos: ['M07-RF-003', 'M07-RF-001'],
    revisar:
      'Campos do detalhe e quando aparecem (Distribuidor, Motivo da Perda). Na aba Linha do tempo: editar, mudar status ou gerar oportunidade e conferir as linhas novas.',
    modulo: 'M07 — Cotação Expressa',
    menu: false,
  },
]
