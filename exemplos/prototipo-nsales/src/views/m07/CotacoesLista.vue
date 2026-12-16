<!-- M07-RF-002 — Lista de cotações expressas cadastradas, com filtros. -->
<template>
  <CabecalhoTela titulo="Cotação Expressa" />

  <CCard class="mb-3">
    <CCardHeader role="button" class="fw-semibold" @click="info = !info">
      <CIcon icon="cil-info" class="me-1" /> Informações
    </CCardHeader>
    <CCollapse :visible="info">
      <CCardBody>
        <ul class="mb-0">
          <li>Na lista abaixo estão todas as cotações cadastradas.</li>
          <li>As cotações estão ordenadas pela data de criação, as mais recentes no topo.</li>
          <li>Use os filtros abaixo para procurar uma cotação específica.</li>
        </ul>
      </CCardBody>
    </CCollapse>
  </CCard>

  <CCard class="mb-3">
    <CCardHeader role="button" class="fw-semibold" @click="painelFiltros = !painelFiltros">
      <CIcon icon="cil-filter" class="me-1" /> Filtrar por
      <CBadge v-if="filtrosAtivos" color="primary" class="ms-2">{{ filtrosAtivos }} ativo(s)</CBadge>
    </CCardHeader>
    <CCollapse :visible="painelFiltros">
      <CCardBody>
        <CForm class="row g-3" @submit.prevent="aplicar">
          <CCol md="3"><CFormInput v-model="rascunho.de" type="date" label="Data de Criação De" /></CCol>
          <CCol md="3"><CFormInput v-model="rascunho.ate" type="date" label="Data de Criação Até" /></CCol>
          <CCol md="3">
            <CFormInput v-model="rascunho.cliente" label="Cliente" placeholder="Digite 2 letras ou mais" list="lista-clientes" />
            <datalist id="lista-clientes"><option v-for="c in clientes" :key="c" :value="c" /></datalist>
          </CCol>
          <CCol md="3">
            <CFormSelect v-model="rascunho.vendedor" label="Vendedor">
              <option value=""></option>
              <option v-for="v in vendedores" :key="v">{{ v }}</option>
            </CFormSelect>
          </CCol>
          <CCol md="3">
            <CFormLabel>Unidade de Venda (Filial)</CFormLabel>
            <div class="border rounded px-2 py-1">
              <CFormCheck v-for="u in UNIDADES" :id="`un-${u}`" :key="u" v-model="rascunho.unidades" :value="u" :label="u" />
            </div>
          </CCol>
          <CCol md="3">
            <CFormSelect v-model="rascunho.status" label="Status">
              <option value=""></option>
              <option v-for="s in STATUS" :key="s.codigo" :value="s.codigo">{{ s.nome }}</option>
            </CFormSelect>
          </CCol>
          <CCol md="3">
            <CFormSelect v-model="rascunho.probabilidade" label="Probabilidade">
              <option value=""></option>
              <option v-for="p in PROBABILIDADES" :key="p.nome">{{ p.nome }}</option>
            </CFormSelect>
          </CCol>
          <CCol md="3">
            <CFormSelect v-model="rascunho.somenteOportunidades" label="Mostrar Somente Oportunidades Geradas">
              <option value=""></option>
              <option value="sim">Sim</option>
            </CFormSelect>
            <CFormInput v-model="rascunho.numero" class="mt-3" label="Número da Cotação" maxlength="50" />
          </CCol>
          <CCol xs="12" class="d-flex gap-2">
            <CButton type="submit" color="primary">Aplicar</CButton>
            <CButton type="button" color="secondary" variant="outline" @click="limpar">Limpar</CButton>
          </CCol>
        </CForm>
      </CCardBody>
    </CCollapse>
  </CCard>

  <CCard class="mb-4">
    <CCardBody>
      <TabelaDados :colunas="colunas" :linhas="filtradas" :ordem="{ chave: 'criacao', direcao: 'desc' }">
        <template #celula-clienteNome="{ valor }">
          <span :title="valor">{{ valor.length > 40 ? valor.slice(0, 40) + '…' : valor }}</span>
        </template>
        <template #celula-status="{ valor }">
          <CBadge :color="statusPorCodigo(valor).cor">{{ statusPorCodigo(valor).nome }}</CBadge>
        </template>
        <template #celula-probabilidade="{ valor }">
          <CBadge :color="corProbabilidade(valor)">{{ valor }}</CBadge>
        </template>
        <template #celula-opcoes="{ linha }">
          <CButton size="sm" color="primary" variant="ghost" title="Abrir cotação" @click="abrir(linha)">
            <CIcon icon="cil-magnifying-glass" />
          </CButton>
        </template>
      </TabelaDados>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import CabecalhoTela from '@/components/CabecalhoTela.vue'
import TabelaDados from '@/components/TabelaDados.vue'
import { data, moeda, normalizar } from '@/utils/formato'
import { listar, STATUS, PROBABILIDADES, UNIDADES, statusPorCodigo, corProbabilidade } from '@/mocks/cotacoes'

const router = useRouter()
const info = ref(false)
const painelFiltros = ref(true)

const vazio = () => ({ de: '', ate: '', cliente: '', vendedor: '', unidades: [], status: '', probabilidade: '', somenteOportunidades: '', numero: '' })
const rascunho = reactive(vazio())
const filtros = ref(vazio())

const cotacoes = listar()
const clientes = [...new Set(cotacoes.map((c) => c.clienteNome))]
const vendedores = [...new Set(cotacoes.map((c) => c.vendedor))]

const colunas = [
  { chave: 'numero', titulo: 'N° da Cotação' },
  { chave: 'criacao', titulo: 'Data de Criação', formatar: (v) => data(v) },
  { chave: 'validade', titulo: 'Data de Validade', formatar: (v) => data(v) },
  { chave: 'criador', titulo: 'Criador(a)' },
  { chave: 'clienteNome', titulo: 'Cliente' },
  { chave: 'contatoNome', titulo: 'Contato' },
  { chave: 'vendedor', titulo: 'Vendedor' },
  { chave: 'status', titulo: 'Status', formatar: (v) => statusPorCodigo(v).nome },
  { chave: 'probabilidade', titulo: 'Probabilidade' },
  { chave: 'oportunidade', titulo: 'Oportunidade' },
  { chave: 'total', titulo: 'Total', alinhar: 'end', formatar: (v) => moeda(v, 'USD') },
  { chave: 'opcoes', titulo: 'Opções', ordenavel: false, formatar: () => '' },
]

function aplicar() {
  filtros.value = JSON.parse(JSON.stringify(rascunho))
}
function limpar() {
  Object.assign(rascunho, vazio())
  aplicar()
}

const filtrosAtivos = computed(() =>
  Object.values(filtros.value).filter((v) => (Array.isArray(v) ? v.length : v !== '')).length,
)

const filtradas = computed(() => {
  const f = filtros.value
  return cotacoes.filter((c) => {
    if (f.de && c.criacao < f.de) return false
    if (f.ate && c.criacao > f.ate) return false
    if (f.cliente.length >= 2 && !normalizar(c.clienteNome).includes(normalizar(f.cliente))) return false
    if (f.vendedor && c.vendedor !== f.vendedor) return false
    if (f.unidades.length && !f.unidades.includes(c.unidade)) return false
    if (f.status !== '' && c.status !== Number(f.status)) return false
    if (f.probabilidade && c.probabilidade !== f.probabilidade) return false
    if (f.somenteOportunidades && !c.oportunidade) return false
    if (f.numero && !normalizar(c.numero).includes(normalizar(f.numero))) return false
    return true
  })
})

const abrir = (linha) => router.push(`/m07/cotacoes/${linha.id}`)
</script>
