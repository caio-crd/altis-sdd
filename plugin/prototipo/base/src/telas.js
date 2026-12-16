/**
 * Registro das telas do protótipo. É a única lista a manter: o router, o menu lateral e a tela inicial
 * (roteiro de revisão) saem daqui.
 *
 * Campos de cada tela:
 * - caminho: rota (ex.: '/m07/cotacoes'). Use ':id' para telas de detalhe.
 * - nome: título da tela e do breadcrumb.
 * - componente: () => import('@/views/<modulo>/<Tela>.vue')
 * - requisitos: IDs do documento de requisitos que a tela representa (ex.: ['M07-RF-002']).
 * - revisar: o que o cliente deve conferir nesta tela, em uma frase.
 * - modulo: nome do módulo para agrupar no menu (ex.: 'M07 — Cotação Expressa').
 * - icone: ícone do menu (nome de @coreui/icons registrado em assets/icons).
 * - menu: false para telas que não aparecem no menu (detalhe, edição).
 * - exemplo: rota concreta para abrir a tela no roteiro quando o caminho tem parâmetro.
 */
export default [
  // Exemplo:
  // {
  //   caminho: '/m01/clientes',
  //   nome: 'Clientes',
  //   componente: () => import('@/views/m01/ClientesLista.vue'),
  //   requisitos: ['M01-RF-001'],
  //   revisar: 'Colunas, filtros e ordem padrão da lista de clientes.',
  //   modulo: 'M01 — Clientes',
  //   icone: 'cil-people',
  // },
]
