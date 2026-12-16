/**
 * Registro das telas do protótipo. É a única lista a manter: as rotas, o menu lateral e a tela inicial
 * (roteiro de revisão) saem daqui. Veja os campos no README do protótipo.
 */
import React from 'react'
import { cilDollar } from '@coreui/icons'

const telas = [
  {
    caminho: '/m07/cotacoes',
    nome: 'Cotações Expressas',
    componente: React.lazy(() => import('./views/m07/CotacoesLista')),
    requisitos: ['M07-RF-002'],
    revisar: 'Colunas, filtros, ordem padrão (mais recentes no topo), busca e paginação da lista.',
    modulo: 'M07 — Cotação Expressa',
    icone: cilDollar,
  },
  {
    caminho: '/m07/cotacoes/:id',
    exemplo: '/m07/cotacoes/30',
    nome: 'Cotação Expressa',
    componente: React.lazy(() => import('./views/m07/CotacaoDetalhe')),
    requisitos: ['M07-RF-003', 'M07-RF-001'],
    revisar:
      'Campos do detalhe e quando aparecem (Distribuidor, Motivo da Perda). Na aba Linha do tempo: editar, mudar status ou gerar oportunidade e conferir as linhas novas.',
    modulo: 'M07 — Cotação Expressa',
    menu: false,
  },
]

export default telas
