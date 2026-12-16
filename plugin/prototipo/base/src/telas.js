/**
 * Registro das telas do protótipo. É a única lista a manter: as rotas, o menu lateral e a tela inicial
 * (roteiro de revisão) saem daqui.
 *
 * Campos de cada tela:
 * - caminho: rota (ex.: '/m01/clientes'). Use ':id' para telas de detalhe.
 * - nome: título da tela e do breadcrumb.
 * - componente: React.lazy(() => import('./views/<modulo>/<Tela>'))
 * - requisitos: IDs do documento de requisitos que a tela representa (ex.: ['M01-RF-001']).
 * - revisar: o que o cliente deve conferir nesta tela, em uma frase.
 * - modulo: nome do módulo para agrupar no menu (ex.: 'M01 — Clientes').
 * - icone: ícone do menu, importado de '@coreui/icons' (ex.: cilPeople).
 * - menu: false para telas que não aparecem no menu (detalhe, edição).
 * - exemplo: rota concreta para abrir a tela no roteiro quando o caminho tem parâmetro.
 */
// import React from 'react'
// import { cilPeople } from '@coreui/icons'

const telas = [
  // {
  //   caminho: '/m01/clientes',
  //   nome: 'Clientes',
  //   componente: React.lazy(() => import('./views/m01/ClientesLista')),
  //   requisitos: ['M01-RF-001'],
  //   revisar: 'Colunas, filtros e ordem padrão da lista de clientes.',
  //   modulo: 'M01 — Clientes',
  //   icone: cilPeople,
  // },
]

export default telas
