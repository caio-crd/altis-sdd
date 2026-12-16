// Cotações expressas fictícias (M07). Nenhum dado vem do legado ou da NOVUS.
import { hojeISO, normalizar } from '../utils/formato'
import { notificar } from '../utils/loja'

// Domínios exibidos na lista e no detalhe (rótulos do legado, conforme o protótipo estático de 15/12).
// Os códigos são fictícios, exceto 5 = Convertido em Oportunidade (M07-RF-001, CA-06).
export const STATUS = [
  { codigo: 1, nome: 'Aberto', cor: 'primary' },
  { codigo: 2, nome: 'Perdido', cor: 'danger' },
  { codigo: 3, nome: 'Fechado em Outra Oportunidade', cor: 'success' },
  { codigo: 4, nome: 'Enviado ao Distribuidor', cor: 'warning' },
  { codigo: 5, nome: 'Convertido em Oportunidade', cor: 'success' },
]
export const PROBABILIDADES = [
  { nome: 'Baixa', cor: 'danger' },
  { nome: 'Média', cor: 'warning' },
  { nome: 'Alta', cor: 'success' },
  { nome: 'Não Qualificado', cor: 'secondary' },
]
export const UNIDADES = ['Novus INC', 'Brasil', 'Argentina', 'Novus Midwest']
export const CONDICOES = ['30 dias | 030', '60 dias | 060', 'À vista | 000']
export const MOTIVOS_PERDA = ['Preço', 'Prazo de entrega', 'Cliente desistiu']

const CLIENTES = [
  { nome: 'Alfa Alimentos Ltda', cnpj: '11.111.111/0001-11', codigo: 'C00001' },
  { nome: 'Beta Bebidas S.A.', cnpj: '22.222.222/0001-22', codigo: 'C00002' },
  { nome: 'Delta Nutrição', cnpj: '44.444.444/0001-44', codigo: 'C00004' },
  { nome: 'Épsilon Foods', cnpj: '55.555.555/0001-55', codigo: 'C00005' },
  { nome: 'Companhia Exemplo de Ingredientes e Aromas Naturais do Sul', cnpj: '66.666.666/0001-66', codigo: 'C00006' },
]
const VENDEDORES = ['Carla Modelo', 'Bruno Exemplo']
const CRIADORES = ['Ana Teste', 'Diego Fictício']
const DISTRIBUIDOR = 'Distribuidora Exemplo - 00.000.000/0001-00 | C00009'
const ITENS = [
  { sku: 'SKU-001', descricao: 'Sample product 1/2"', preco: 500, qtd: 2, estoque: 10, estoqueEua: 0, desconto: 10, prazo: '10 days' },
  { sku: 'SKU-002', descricao: 'Sample sensor', preco: 167, qtd: 2, estoque: null, estoqueEua: 5, desconto: 0, prazo: 'In stock' },
  { sku: null, descricao: 'Produto não encontrado', preco: 20, qtd: 1, estoque: null, estoqueEua: null, desconto: 0, prazo: '' },
]

// Os 13 campos que geram histórico (M07-RF-001, Descrição), com o rótulo exibido na coluna Campo.
export const CAMPOS_HISTORICO = [
  ['validade', 'Data de Validade'],
  ['status', 'Status'],
  ['cliente', 'Cliente'],
  ['contato', 'Contato'],
  ['condPagamento', 'Cond. de Pagamento'],
  ['unidade', 'Unidade de Venda'],
  ['ncm', 'NCM/HTS'],
  ['origem', 'Origem'],
  ['notasRodape', 'Notas do Rodapé da Cotação'],
  ['total', 'Total Geral (US$)'],
  ['motivoPerda', 'Motivo da Perda'],
  ['notasDistribuidor', 'Notas'],
  ['probabilidade', 'Probabilidade'],
]

const totalItens = (itens) => itens.reduce((s, i) => s + i.preco * i.qtd * (1 - i.desconto / 100), 0)

function gerar(n) {
  const criacao = hojeISO(-(60 - n) * 2)
  const status = STATUS[(n * 3) % 5].codigo
  const cliente = CLIENTES[n % CLIENTES.length]
  const itens = ITENS.map((i, k) => ({ ...i, qtd: k === 0 ? 1 + (n % 7) : i.qtd }))
  return {
    id: n,
    numero: `TESTE-${String(n).padStart(4, '0')}`,
    criacao,
    validade: new Date(new Date(criacao).getTime() + 30 * 864e5).toISOString().slice(0, 10),
    criador: CRIADORES[n % 2],
    alterador: n % 4 === 0 ? '' : CRIADORES[n % 2], // RN-004: vazio se nunca salva pelo formulário
    cliente: `${cliente.nome} - ${cliente.cnpj} | ${cliente.codigo}`,
    clienteNome: cliente.nome,
    contato: `Contato ${n} || Modelo || contato${n}@exemplo.test || 11 5555-${String(n).padStart(4, '0')}`,
    contatoNome: `Contato ${n}`,
    vendedor: VENDEDORES[n % 2],
    status,
    probabilidade: PROBABILIDADES[n % 4].nome,
    oportunidade: status === 5 ? `Oportunidade ${n}` : '',
    unidade: UNIDADES[n % UNIDADES.length],
    condPagamento: CONDICOES[n % CONDICOES.length],
    ncm: n % 2 ? 'HTS' : 'NCM',
    origem: n % 3 ? 'Sim' : 'Não',
    notasRodape:
      'Before placing your order or submitting your payment, request your Proforma Invoice and all delivery information.',
    motivoPerda: status === 2 ? MOTIVOS_PERDA[n % 3] : null,
    notasDistribuidor: status === 4 ? 'Enviar com a proposta do mês.' : null,
    distribuidor: status === 4 ? DISTRIBUIDOR : '',
    itens,
    total: Math.round(totalItens(itens) * 100) / 100,
    ultimoSalvamentoFormulario: criacao,
    historico: [],
  }
}

const cotacoes = Array.from({ length: 48 }, (_, i) => gerar(i + 1))

// Histórico inicial: algumas alterações antigas, para a aba não abrir vazia.
for (const c of cotacoes) {
  if (c.id % 3 === 0) {
    registrar(c, 'probabilidade', 'Baixa', c.probabilidade, c.alterador, `${c.criacao}T10:15:00`)
    registrar(c, 'status', '1', String(c.status), c.alterador, `${c.criacao}T16:40:00`)
  }
}

export const statusPorCodigo = (codigo) => STATUS.find((s) => s.codigo === Number(codigo))
export const corProbabilidade = (nome) => PROBABILIDADES.find((p) => p.nome === nome)?.cor || 'secondary'

export function listar() {
  return cotacoes
}

export function obter(id) {
  return cotacoes.find((c) => c.id === Number(id))
}

function registrar(c, campo, antigo, novo, usuario, quando = new Date().toISOString()) {
  const rotulo = CAMPOS_HISTORICO.find(([k]) => k === campo)[1]
  c.historico.push({
    id: c.historico.length + 1,
    acao: 'Alteração',
    campo: rotulo,
    usuario,
    quando,
    antigo: antigo ?? '',
    novo: novo ?? '',
  })
}

// RN-002: muda quando o valor difere, inclusive vazio ↔ preenchido; caixa e acento não contam
// (comportamento de collation CI_AI, pendente de confirmação pela NOVUS).
function mudou(a, b) {
  const va = a === null || a === undefined ? null : String(a)
  const vb = b === null || b === undefined ? null : String(b)
  if (va === null || vb === null) return va !== vb
  return normalizar(va) !== normalizar(vb)
}

// RN-005: campos de seleção são gravados pelo código interno.
const valorGravado = (campo, v) => (campo === 'status' ? String(v) : v)

function aplicar(c, novos, usuario) {
  for (const [campo] of CAMPOS_HISTORICO) {
    if (!(campo in novos)) continue
    if (mudou(c[campo], novos[campo])) {
      registrar(c, campo, valorGravado(campo, c[campo]), valorGravado(campo, novos[campo]), usuario)
    }
  }
  Object.assign(c, novos)
  // Objeto novo a cada mudança, para o React perceber a alteração.
  cotacoes[cotacoes.indexOf(c)] = { ...c, historico: [...c.historico] }
  notificar()
}

/** Caminho 1, formulário: grava o alterador e refaz a validade para hoje + 3 dias (comportamento do legado). */
export function salvarFormulario(id, campos, usuario) {
  const c = obter(id)
  c.alterador = usuario
  c.ultimoSalvamentoFormulario = hojeISO()
  if (campos.cliente) c.clienteNome = campos.cliente.split(' - ')[0]
  if (campos.contato) c.contatoNome = campos.contato.split(' || ')[0]
  aplicar(c, { ...campos, validade: hojeISO(3) }, usuario)
}

/** Caminho 2, kanban: muda status, motivo da perda e notas; mantém o último alterador (RN-004). */
export function mudarStatusKanban(id, { status, motivoPerda, notasDistribuidor }) {
  const c = obter(id)
  const novos = { status: Number(status), motivoPerda: motivoPerda || null }
  if (notasDistribuidor) novos.notasDistribuidor = notasDistribuidor
  if (Number(status) === 4) c.distribuidor = DISTRIBUIDOR
  aplicar(c, novos, c.alterador)
}

/** Caminho 3, gerar oportunidade: status 5 e vínculo; mantém o último alterador (RN-004, CA-06). */
export function gerarOportunidade(id) {
  const c = obter(id)
  c.oportunidade = `Oportunidade ${c.id}`
  aplicar(c, { status: 5 }, c.alterador)
}

/** Itens não geram histórico (RN-003). */
export function alterarQuantidade(id, indice, qtd) {
  const c = obter(id)
  c.itens[indice].qtd = qtd
  notificar()
}
