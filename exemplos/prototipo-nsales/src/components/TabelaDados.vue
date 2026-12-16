<!--
  Tabela de listagem com busca, ordenação por coluna, paginação e itens por página (só componentes gratuitos do CoreUI).

  Props:
  - colunas: [{ chave, titulo, ordenavel = true, alinhar: 'end' | 'center', formatar: (valor, linha) => texto,
      quebrar: true para textos longos (o padrão é não quebrar linha), classe }]
  - linhas: array de objetos.
  - ordem: { chave, direcao: 'asc' | 'desc' } ordem inicial.
  - porPagina: 25 por padrão; opcoesPorPagina: [25, 50, 100, 0] (0 = Todos).
  - busca: mostra o campo "Procurar", que procura em todas as colunas, sem diferenciar caixa e acento.
  Slots: #celula-<chave>="{ linha, valor, texto }" para personalizar uma coluna; #vazio para a mensagem sem resultados.
  Evento: clique-linha (linha).
-->
<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
      <div class="d-flex align-items-center gap-2">
        <label :for="`${uid}-pp`" class="small text-body-secondary mb-0">Por página</label>
        <CFormSelect :id="`${uid}-pp`" v-model.number="tamanho" size="sm" class="w-auto">
          <option v-for="n in opcoesPorPagina" :key="n" :value="n">{{ n === 0 ? 'Todos' : n }}</option>
        </CFormSelect>
      </div>
      <div v-if="busca" class="d-flex align-items-center gap-2">
        <label :for="`${uid}-busca`" class="small text-body-secondary mb-0">Procurar</label>
        <CFormInput :id="`${uid}-busca`" v-model="termo" type="search" size="sm" />
      </div>
    </div>

    <div class="table-responsive">
      <CTable hover small align="middle" class="mb-2 border">
        <CTableHead color="light">
          <CTableRow>
            <CTableHeaderCell
              v-for="c in colunas"
              :key="c.chave"
              scope="col"
              :class="[alinhamento(c), 'text-nowrap', c.ordenavel !== false ? 'ordenavel' : '']"
              :aria-sort="ordemAtual.chave === c.chave ? (ordemAtual.direcao === 'asc' ? 'ascending' : 'descending') : 'none'"
              @click="ordenar(c)"
            >
              {{ c.titulo }}
              <CIcon
                v-if="ordemAtual.chave === c.chave"
                :icon="ordemAtual.direcao === 'asc' ? 'cil-arrow-top' : 'cil-arrow-bottom'"
                size="sm"
              />
            </CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          <CTableRow v-for="(linha, i) in pagina" :key="linha.id ?? i" @click="$emit('clique-linha', linha)">
            <CTableDataCell v-for="c in colunas" :key="c.chave" :class="[alinhamento(c), c.quebrar ? 'text-break' : 'text-nowrap', c.classe]">
              <slot :name="`celula-${c.chave}`" :linha="linha" :valor="linha[c.chave]" :texto="texto(c, linha)">
                {{ texto(c, linha) }}
              </slot>
            </CTableDataCell>
          </CTableRow>
          <CTableRow v-if="!pagina.length">
            <CTableDataCell :colspan="colunas.length" class="text-center text-body-secondary py-4">
              <slot name="vazio">Nenhum registro encontrado.</slot>
            </CTableDataCell>
          </CTableRow>
        </CTableBody>
      </CTable>
    </div>

    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
      <small class="text-body-secondary">{{ resumo }}</small>
      <CPagination v-if="totalPaginas > 1" size="sm" class="mb-0" aria-label="Páginas">
        <CPaginationItem :disabled="atual === 1" @click="ir(atual - 1)">Anterior</CPaginationItem>
        <CPaginationItem v-for="n in paginasVisiveis" :key="n" :active="n === atual" @click="ir(n)">{{ n }}</CPaginationItem>
        <CPaginationItem :disabled="atual === totalPaginas" @click="ir(atual + 1)">Próxima</CPaginationItem>
      </CPagination>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, useId } from 'vue'
import { normalizar } from '@/utils/formato'

const props = defineProps({
  colunas: { type: Array, required: true },
  linhas: { type: Array, required: true },
  ordem: { type: Object, default: () => ({ chave: null, direcao: 'asc' }) },
  porPagina: { type: Number, default: 25 },
  opcoesPorPagina: { type: Array, default: () => [25, 50, 100, 0] },
  busca: { type: Boolean, default: true },
})
defineEmits(['clique-linha'])

const uid = useId()
const termo = ref('')
const tamanho = ref(props.porPagina)
const atual = ref(1)
const ordemAtual = ref({ ...props.ordem })

const texto = (c, linha) => (c.formatar ? c.formatar(linha[c.chave], linha) : (linha[c.chave] ?? ''))
const alinhamento = (c) => (c.alinhar ? `text-${c.alinhar}` : '')

function ordenar(c) {
  if (c.ordenavel === false) return
  const mesma = ordemAtual.value.chave === c.chave
  ordemAtual.value = { chave: c.chave, direcao: mesma && ordemAtual.value.direcao === 'asc' ? 'desc' : 'asc' }
}

const filtradas = computed(() => {
  const t = normalizar(termo.value.trim())
  if (!t) return props.linhas
  return props.linhas.filter((l) => props.colunas.some((c) => normalizar(texto(c, l)).includes(t)))
})

const ordenadas = computed(() => {
  const { chave, direcao } = ordemAtual.value
  if (!chave) return filtradas.value
  const fator = direcao === 'asc' ? 1 : -1
  return [...filtradas.value].sort((a, b) => {
    const va = a[chave]
    const vb = b[chave]
    if (va === vb) return 0
    if (va === null || va === undefined || va === '') return 1
    if (vb === null || vb === undefined || vb === '') return -1
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * fator
    return String(va).localeCompare(String(vb), 'pt-BR', { numeric: true, sensitivity: 'base' }) * fator
  })
})

const totalPaginas = computed(() =>
  tamanho.value === 0 ? 1 : Math.max(1, Math.ceil(ordenadas.value.length / tamanho.value)),
)
const pagina = computed(() => {
  if (tamanho.value === 0) return ordenadas.value
  const inicio = (atual.value - 1) * tamanho.value
  return ordenadas.value.slice(inicio, inicio + tamanho.value)
})
const paginasVisiveis = computed(() => {
  const total = totalPaginas.value
  const de = Math.max(1, Math.min(atual.value - 2, total - 4))
  return Array.from({ length: Math.min(5, total) }, (_, i) => de + i)
})
const resumo = computed(() => {
  const total = ordenadas.value.length
  if (!total) return 'Nenhum registro'
  const de = tamanho.value === 0 ? 1 : (atual.value - 1) * tamanho.value + 1
  const ate = tamanho.value === 0 ? total : Math.min(total, atual.value * tamanho.value)
  const filtro = total !== props.linhas.length ? ` (filtrados de ${props.linhas.length})` : ''
  return `Mostrando ${de} a ${ate} de ${total} registros${filtro}`
})

function ir(n) {
  atual.value = Math.min(Math.max(1, n), totalPaginas.value)
}
watch([termo, tamanho, () => props.linhas], () => (atual.value = 1))
</script>

<style scoped>
.ordenavel {
  cursor: pointer;
  user-select: none;
}
</style>
