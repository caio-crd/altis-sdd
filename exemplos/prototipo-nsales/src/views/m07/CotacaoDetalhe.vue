<!-- M07-RF-003 — Detalhe da cotação (Menu 360), com a aba Linha do tempo do M07-RF-001. -->
<template>
  <template v-if="c">
    <CabecalhoTela titulo="Cotação Expressa">
      <CButton color="primary" @click="abrirEdicao"><CIcon icon="cil-pencil" class="me-1" />Editar</CButton>
      <CButton color="primary" variant="outline" @click="abrirKanban">
        <CIcon icon="cil-task" class="me-1" />Mudar status (kanban)
      </CButton>
      <CButton color="success" variant="outline" :disabled="c.status === 5" @click="confirmarOportunidade = true">
        <CIcon icon="cil-briefcase" class="me-1" />Gerar oportunidade
      </CButton>
      <CButton color="secondary" variant="ghost" @click="router.push('/m07/cotacoes')">Voltar</CButton>
    </CabecalhoTela>

    <CToaster placement="top-end">
      <CToast v-for="(t, i) in avisos" :key="i" :autohide="true" :delay="4000" visible color="success" class="text-white">
        <CToastBody>{{ t }}</CToastBody>
      </CToast>
    </CToaster>

    <CNav variant="tabs" class="mb-0">
      <CNavItem><CNavLink as="button" type="button" :active="aba === 'cotacao'" @click="aba = 'cotacao'">Cotação</CNavLink></CNavItem>
      <CNavItem v-if="podeVerHistorico">
        <CNavLink as="button" type="button" :active="aba === 'linha'" @click="aba = 'linha'">
          Linha do tempo <CBadge color="secondary" class="ms-1">{{ c.historico.length }}</CBadge>
        </CNavLink>
      </CNavItem>
    </CNav>

    <CCard v-if="aba === 'cotacao'" class="mb-4 border-top-0 rounded-top-0">
      <CCardHeader class="d-flex justify-content-between align-items-center">
        <span class="fs-5 fw-semibold">{{ c.numero }}</span>
        <CBadge :color="statusPorCodigo(c.status).cor" class="fs-6">{{ statusPorCodigo(c.status).nome }}</CBadge>
      </CCardHeader>
      <CCardBody>
        <h2 class="h6 text-body-secondary">Informações principais <RefRequisito ids="M07-RF-003" /></h2>
        <CRow class="g-3 mb-3">
          <Campo rotulo="Criado Por" :valor="c.criador" />
          <Campo rotulo="Data de Criação" :valor="data(c.criacao)" />
          <Campo rotulo="Data de Validade" :valor="data(c.validade)" />
          <Campo rotulo="Status" :valor="statusPorCodigo(c.status).nome" />
          <Campo rotulo="Probabilidade" :valor="c.probabilidade" />
          <Campo rotulo="Notas" :valor="c.notasDistribuidor" />
          <Campo v-if="c.status === 4" rotulo="Distribuidor" :valor="c.distribuidor" />
          <Campo v-if="c.status === 2" rotulo="Motivo da Perda" :valor="c.motivoPerda" />
          <Campo v-if="c.oportunidade" rotulo="Oportunidade" :valor="c.oportunidade" />
        </CRow>
        <hr />
        <CRow class="g-3 mb-3">
          <Campo rotulo="Cliente" :valor="c.cliente" largo />
          <Campo rotulo="Contato" :valor="c.contato" largo />
        </CRow>
        <hr />
        <CRow class="g-3 mb-3">
          <Campo rotulo="Cond. de Pagamento" :valor="c.condPagamento" />
          <Campo rotulo="Unidade de Venda" :valor="c.unidade" />
          <Campo rotulo="NCM/HTS" :valor="c.ncm" />
          <Campo rotulo="Origem" :valor="c.origem" />
          <Campo rotulo="Notas do Rodapé da Cotação" :valor="c.notasRodape" largo />
        </CRow>

        <h2 class="h6 text-body-secondary mt-4">Itens</h2>
        <CTable responsive bordered small align="middle">
          <CTableHead color="light">
            <CTableRow>
              <CTableHeaderCell>SKU | Descrição do Produto</CTableHeaderCell>
              <CTableHeaderCell class="text-end">Preço UN.</CTableHeaderCell>
              <CTableHeaderCell class="text-end">Qty</CTableHeaderCell>
              <CTableHeaderCell class="text-end">Estoque</CTableHeaderCell>
              <CTableHeaderCell class="text-end">Estoque EUA</CTableHeaderCell>
              <CTableHeaderCell class="text-end">Desconto (%)</CTableHeaderCell>
              <CTableHeaderCell>Prazo de Entrega</CTableHeaderCell>
              <CTableHeaderCell class="text-end">Total</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            <CTableRow v-for="(i, k) in c.itens" :key="k">
              <CTableDataCell>{{ i.sku ? `${i.sku} | ${i.descricao}` : i.descricao }}</CTableDataCell>
              <CTableDataCell class="text-end">{{ i.preco.toFixed(2) }}</CTableDataCell>
              <CTableDataCell class="text-end">{{ i.qtd }}</CTableDataCell>
              <CTableDataCell class="text-end">{{ i.estoque ?? '' }}</CTableDataCell>
              <CTableDataCell class="text-end">{{ i.estoqueEua ?? '' }}</CTableDataCell>
              <CTableDataCell class="text-end">{{ i.desconto.toFixed(2) }}</CTableDataCell>
              <CTableDataCell>{{ i.prazo }}</CTableDataCell>
              <CTableDataCell class="text-end">{{ (i.preco * i.qtd * (1 - i.desconto / 100)).toFixed(2) }}</CTableDataCell>
            </CTableRow>
          </CTableBody>
        </CTable>
        <div class="d-flex justify-content-between">
          <small class="text-body-secondary">*Os preços estão em dólar (US$)</small>
          <span class="fw-semibold">Total {{ moeda(c.total, 'USD') }}</span>
        </div>
      </CCardBody>
    </CCard>

    <CCard v-if="aba === 'linha' && podeVerHistorico" class="mb-4 border-top-0 rounded-top-0">
      <CCardBody>
        <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
          <h2 class="h6 mb-0">Linha do tempo</h2>
          <RefRequisito ids="M07-RF-001" />
          <ADefinir motivo="usuário nas mudanças pelo kanban (pendência 1)" />
          <ADefinir motivo="caixa e acento contam como alteração? (pendência 2)" />
        </div>
        <TabelaDados :colunas="colunasHistorico" :linhas="c.historico" :ordem="{ chave: 'quando', direcao: 'desc' }">
          <template #vazio>Nenhuma alteração registrada nesta cotação.</template>
        </TabelaDados>
      </CCardBody>
    </CCard>

    <!-- Caminho 1: formulário -->
    <CModal :visible="edicao" size="lg" @close="edicao = false">
      <CModalHeader><CModalTitle>Editar {{ c.numero }}</CModalTitle></CModalHeader>
      <CModalBody>
        <CRow class="g-3">
          <CCol md="6">
            <CFormSelect v-model="form.cliente" label="Cliente">
              <option v-for="cl in clientes" :key="cl">{{ cl }}</option>
            </CFormSelect>
          </CCol>
          <CCol md="6"><CFormInput v-model="form.contato" label="Contato" /></CCol>
          <CCol md="4">
            <CFormSelect v-model="form.condPagamento" label="Cond. de Pagamento">
              <option v-for="o in CONDICOES" :key="o">{{ o }}</option>
            </CFormSelect>
          </CCol>
          <CCol md="4">
            <CFormSelect v-model="form.unidade" label="Unidade de Venda">
              <option v-for="o in UNIDADES" :key="o">{{ o }}</option>
            </CFormSelect>
          </CCol>
          <CCol md="2">
            <CFormSelect v-model="form.ncm" label="NCM/HTS"><option>NCM</option><option>HTS</option></CFormSelect>
          </CCol>
          <CCol md="2">
            <CFormSelect v-model="form.origem" label="Origem"><option>Sim</option><option>Não</option></CFormSelect>
          </CCol>
          <CCol md="4">
            <CFormSelect v-model="form.probabilidade" label="Probabilidade">
              <option v-for="p in PROBABILIDADES" :key="p.nome">{{ p.nome }}</option>
            </CFormSelect>
          </CCol>
          <CCol xs="12">
            <CFormTextarea v-model="form.notasRodape" label="Notas do Rodapé da Cotação" rows="3" />
          </CCol>
        </CRow>
        <CAlert color="info" class="mt-3 mb-0 small">
          Ao salvar, a Data de Validade passa a ser hoje + 3 dias, como no sistema atual.
          <ADefinir motivo="é regra de negócio? (pendência 4)" />
        </CAlert>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" variant="ghost" @click="edicao = false">Cancelar</CButton>
        <CButton color="primary" @click="salvar"><CIcon icon="cil-save" class="me-1" />Salvar</CButton>
      </CModalFooter>
    </CModal>

    <!-- Caminho 2: kanban -->
    <CModal :visible="kanban" @close="kanban = false">
      <CModalHeader><CModalTitle>Mudar status de {{ c.numero }}</CModalTitle></CModalHeader>
      <CModalBody>
        <p class="small text-body-secondary">Simula a mudança de status feita pelo quadro kanban de cotações.</p>
        <CFormSelect v-model.number="formKanban.status" label="Status" class="mb-3">
          <option v-for="s in STATUS.filter((s) => s.codigo !== 5)" :key="s.codigo" :value="s.codigo">{{ s.nome }}</option>
        </CFormSelect>
        <CFormSelect v-if="formKanban.status === 2" v-model="formKanban.motivoPerda" label="Motivo da Perda" class="mb-3">
          <option value=""></option>
          <option v-for="m in MOTIVOS_PERDA" :key="m">{{ m }}</option>
        </CFormSelect>
        <CFormTextarea v-if="formKanban.status === 4" v-model="formKanban.notasDistribuidor" label="Notas para o distribuidor" rows="2" />
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" variant="ghost" @click="kanban = false">Cancelar</CButton>
        <CButton color="primary" @click="mudarStatus">Confirmar</CButton>
      </CModalFooter>
    </CModal>

    <!-- Caminho 3: gerar oportunidade -->
    <CModal :visible="confirmarOportunidade" @close="confirmarOportunidade = false">
      <CModalHeader><CModalTitle>Gerar oportunidade</CModalTitle></CModalHeader>
      <CModalBody>Gerar uma oportunidade a partir de {{ c.numero }}? O status passa a Convertido em Oportunidade.</CModalBody>
      <CModalFooter>
        <CButton color="secondary" variant="ghost" @click="confirmarOportunidade = false">Cancelar</CButton>
        <CButton color="success" class="text-white" @click="oportunidade">Gerar</CButton>
      </CModalFooter>
    </CModal>
  </template>

  <CAlert v-else color="danger">Cotação não encontrada. <RouterLink to="/m07/cotacoes">Voltar à lista</RouterLink></CAlert>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ADefinir from '@/components/ADefinir.vue'
import CabecalhoTela from '@/components/CabecalhoTela.vue'
import RefRequisito from '@/components/RefRequisito.vue'
import TabelaDados from '@/components/TabelaDados.vue'
import Campo from '@/views/m07/CampoDetalhe.vue'
import { usePerfilStore } from '@/stores/perfil'
import { data, moeda } from '@/utils/formato'
import {
  obter, listar, salvarFormulario, mudarStatusKanban, gerarOportunidade, statusPorCodigo,
  STATUS, PROBABILIDADES, UNIDADES, CONDICOES, MOTIVOS_PERDA,
} from '@/mocks/cotacoes'

const route = useRoute()
const router = useRouter()
const perfil = usePerfilStore()

const c = computed(() => obter(route.params.id))
const aba = ref('cotacao')
const avisos = ref([])

// CA-07: sem permissão de visualizar cotações expressas, a aba Linha do tempo não aparece.
const podeVerHistorico = computed(() => !perfil.atual.startsWith('Sem permissão'))
watch(podeVerHistorico, (pode) => { if (!pode) aba.value = 'cotacao' })

const clientes = [...new Set(listar().map((x) => x.cliente))]

const edicao = ref(false)
const form = reactive({})
function abrirEdicao() {
  const { cliente, contato, condPagamento, unidade, ncm, origem, probabilidade, notasRodape } = c.value
  Object.assign(form, { cliente, contato, condPagamento, unidade, ncm, origem, probabilidade, notasRodape })
  edicao.value = true
}
function salvar() {
  const antes = c.value.historico.length
  salvarFormulario(c.value.id, { ...form }, perfil.atual)
  c.value.clienteNome = form.cliente.split(' - ')[0]
  c.value.contatoNome = form.contato.split(' || ')[0]
  edicao.value = false
  avisar(antes)
}

const kanban = ref(false)
const formKanban = reactive({ status: 1, motivoPerda: '', notasDistribuidor: '' })
function abrirKanban() {
  Object.assign(formKanban, { status: c.value.status === 5 ? 1 : c.value.status, motivoPerda: '', notasDistribuidor: '' })
  kanban.value = true
}
function mudarStatus() {
  const antes = c.value.historico.length
  mudarStatusKanban(c.value.id, {
    status: formKanban.status,
    motivoPerda: formKanban.status === 2 ? formKanban.motivoPerda : '',
    notasDistribuidor: formKanban.status === 4 ? formKanban.notasDistribuidor : '',
  })
  kanban.value = false
  avisar(antes)
}

const confirmarOportunidade = ref(false)
function oportunidade() {
  const antes = c.value.historico.length
  gerarOportunidade(c.value.id)
  confirmarOportunidade.value = false
  avisar(antes)
}

function avisar(antes) {
  const novas = c.value.historico.length - antes
  avisos.value.push(novas ? `Salvo. ${novas} linha(s) nova(s) na Linha do tempo.` : 'Salvo. Nenhuma linha nova na Linha do tempo.')
}

const colunasHistorico = [
  { chave: 'acao', titulo: 'Ação' },
  { chave: 'campo', titulo: 'Campo' },
  { chave: 'usuario', titulo: 'Alterado por' },
  { chave: 'quando', titulo: 'Alterado em', formatar: (v) => data(v, true) },
  { chave: 'antigo', titulo: 'Valor antigo', quebrar: true },
  { chave: 'novo', titulo: 'Valor novo', quebrar: true },
]
</script>
