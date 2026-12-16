// M07-RF-003 — Detalhe da cotação (Menu 360), com a aba Linha do tempo do M07-RF-001.
import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  CAlert, CBadge, CButton, CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormSelect, CFormTextarea, CModal,
  CModalBody, CModalFooter, CModalHeader, CModalTitle, CNav, CNavItem, CNavLink, CRow, CTable, CTableBody,
  CTableDataCell, CTableHead, CTableHeaderCell, CTableRow, CToast, CToastBody, CToaster,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilBriefcase, cilPencil, cilSave, cilTask } from '@coreui/icons'

import ADefinir from '../../components/ADefinir'
import CabecalhoTela from '../../components/CabecalhoTela'
import RefRequisito from '../../components/RefRequisito'
import TabelaDados from '../../components/TabelaDados'
import { data, moeda } from '../../utils/formato'
import { useLoja } from '../../utils/loja'
import {
  obter, listar, salvarFormulario, mudarStatusKanban, gerarOportunidade, statusPorCodigo,
  STATUS, PROBABILIDADES, UNIDADES, CONDICOES, MOTIVOS_PERDA,
} from '../../mocks/cotacoes'

const Campo = ({ rotulo, valor, largo }) => (
  <CCol md={largo ? 6 : 3}>
    <div className="small fw-semibold text-body-secondary">{rotulo}</div>
    <div className="text-break">{valor || '—'}</div>
  </CCol>
)

const colunasHistorico = [
  { chave: 'acao', titulo: 'Ação' },
  { chave: 'campo', titulo: 'Campo' },
  { chave: 'usuario', titulo: 'Alterado por' },
  { chave: 'quando', titulo: 'Alterado em', formatar: (v) => data(v, true) },
  { chave: 'antigo', titulo: 'Valor antigo', quebrar: true },
  { chave: 'novo', titulo: 'Valor novo', quebrar: true },
]

const CotacaoDetalhe = () => {
  const versao = useLoja()
  const { id } = useParams()
  const navigate = useNavigate()
  const perfil = useSelector((s) => s.perfil)
  const c = useMemo(() => obter(id), [id, versao])
  const clientes = useMemo(() => [...new Set(listar().map((x) => x.cliente))], [versao])

  const [aba, setAba] = useState('cotacao')
  const [avisos, setAvisos] = useState([])
  const [edicao, setEdicao] = useState(false)
  const [form, setForm] = useState({})
  const [kanban, setKanban] = useState(false)
  const [formKanban, setFormKanban] = useState({ status: 1, motivoPerda: '', notasDistribuidor: '' })
  const [confirmarOportunidade, setConfirmarOportunidade] = useState(false)

  // CA-07: sem permissão de visualizar cotações expressas, a aba Linha do tempo não aparece.
  const podeVerHistorico = !perfil.startsWith('Sem permissão')
  useEffect(() => {
    if (!podeVerHistorico) setAba('cotacao')
  }, [podeVerHistorico])

  if (!c) {
    return (
      <CAlert color="danger">
        Cotação não encontrada. <Link to="/m07/cotacoes">Voltar à lista</Link>
      </CAlert>
    )
  }

  const avisar = (antes) => {
    const novas = obter(id).historico.length - antes
    setAvisos((a) => [...a, novas ? `Salvo. ${novas} linha(s) nova(s) na Linha do tempo.` : 'Salvo. Nenhuma linha nova na Linha do tempo.'])
  }
  const campoForm = (chave) => (e) => setForm((f) => ({ ...f, [chave]: e.target.value }))

  const abrirEdicao = () => {
    const { cliente, contato, condPagamento, unidade, ncm, origem, probabilidade, notasRodape } = c
    setForm({ cliente, contato, condPagamento, unidade, ncm, origem, probabilidade, notasRodape })
    setEdicao(true)
  }
  const salvar = () => {
    const antes = c.historico.length
    salvarFormulario(c.id, form, perfil)
    setEdicao(false)
    avisar(antes)
  }

  const abrirKanban = () => {
    setFormKanban({ status: c.status === 5 ? 1 : c.status, motivoPerda: '', notasDistribuidor: '' })
    setKanban(true)
  }
  const mudarStatus = () => {
    const antes = c.historico.length
    const s = Number(formKanban.status)
    mudarStatusKanban(c.id, {
      status: s,
      motivoPerda: s === 2 ? formKanban.motivoPerda : '',
      notasDistribuidor: s === 4 ? formKanban.notasDistribuidor : '',
    })
    setKanban(false)
    avisar(antes)
  }

  const oportunidade = () => {
    const antes = c.historico.length
    gerarOportunidade(c.id)
    setConfirmarOportunidade(false)
    avisar(antes)
  }

  const status = statusPorCodigo(c.status)

  return (
    <>
      <CabecalhoTela titulo="Cotação Expressa">
        <CButton color="primary" onClick={abrirEdicao}><CIcon icon={cilPencil} className="me-1" />Editar</CButton>
        <CButton color="primary" variant="outline" onClick={abrirKanban}><CIcon icon={cilTask} className="me-1" />Mudar status (kanban)</CButton>
        <CButton color="success" variant="outline" disabled={c.status === 5} onClick={() => setConfirmarOportunidade(true)}>
          <CIcon icon={cilBriefcase} className="me-1" />Gerar oportunidade
        </CButton>
        <CButton color="secondary" variant="ghost" onClick={() => navigate('/m07/cotacoes')}>Voltar</CButton>
      </CabecalhoTela>

      <CToaster placement="top-end">
        {avisos.map((t, i) => (
          <CToast key={i} autohide delay={4000} visible color="success" className="text-white">
            <CToastBody>{t}</CToastBody>
          </CToast>
        ))}
      </CToaster>

      <CNav variant="tabs">
        <CNavItem>
          <CNavLink as="button" type="button" active={aba === 'cotacao'} onClick={() => setAba('cotacao')}>Cotação</CNavLink>
        </CNavItem>
        {podeVerHistorico && (
          <CNavItem>
            <CNavLink as="button" type="button" active={aba === 'linha'} onClick={() => setAba('linha')}>
              Linha do tempo <CBadge color="secondary" className="ms-1">{c.historico.length}</CBadge>
            </CNavLink>
          </CNavItem>
        )}
      </CNav>

      {aba === 'cotacao' && (
        <CCard className="mb-4 border-top-0 rounded-top-0">
          <CCardHeader className="d-flex justify-content-between align-items-center">
            <span className="fs-5 fw-semibold">{c.numero}</span>
            <CBadge color={status.cor} className="fs-6">{status.nome}</CBadge>
          </CCardHeader>
          <CCardBody>
            <h2 className="h6 text-body-secondary">Informações principais <RefRequisito ids="M07-RF-003" /></h2>
            <CRow className="g-3 mb-3">
              <Campo rotulo="Criado Por" valor={c.criador} />
              <Campo rotulo="Data de Criação" valor={data(c.criacao)} />
              <Campo rotulo="Data de Validade" valor={data(c.validade)} />
              <Campo rotulo="Status" valor={status.nome} />
              <Campo rotulo="Probabilidade" valor={c.probabilidade} />
              <Campo rotulo="Notas" valor={c.notasDistribuidor} />
              {c.status === 4 && <Campo rotulo="Distribuidor" valor={c.distribuidor} />}
              {c.status === 2 && <Campo rotulo="Motivo da Perda" valor={c.motivoPerda} />}
              {c.oportunidade && <Campo rotulo="Oportunidade" valor={c.oportunidade} />}
            </CRow>
            <hr />
            <CRow className="g-3 mb-3">
              <Campo rotulo="Cliente" valor={c.cliente} largo />
              <Campo rotulo="Contato" valor={c.contato} largo />
            </CRow>
            <hr />
            <CRow className="g-3 mb-3">
              <Campo rotulo="Cond. de Pagamento" valor={c.condPagamento} />
              <Campo rotulo="Unidade de Venda" valor={c.unidade} />
              <Campo rotulo="NCM/HTS" valor={c.ncm} />
              <Campo rotulo="Origem" valor={c.origem} />
              <Campo rotulo="Notas do Rodapé da Cotação" valor={c.notasRodape} largo />
            </CRow>

            <h2 className="h6 text-body-secondary mt-4">Itens</h2>
            <CTable responsive bordered small align="middle">
              <CTableHead color="light">
                <CTableRow>
                  <CTableHeaderCell>SKU | Descrição do Produto</CTableHeaderCell>
                  <CTableHeaderCell className="text-end">Preço UN.</CTableHeaderCell>
                  <CTableHeaderCell className="text-end">Qty</CTableHeaderCell>
                  <CTableHeaderCell className="text-end">Estoque</CTableHeaderCell>
                  <CTableHeaderCell className="text-end">Estoque EUA</CTableHeaderCell>
                  <CTableHeaderCell className="text-end">Desconto (%)</CTableHeaderCell>
                  <CTableHeaderCell>Prazo de Entrega</CTableHeaderCell>
                  <CTableHeaderCell className="text-end">Total</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {c.itens.map((i, k) => (
                  <CTableRow key={k}>
                    <CTableDataCell>{i.sku ? `${i.sku} | ${i.descricao}` : i.descricao}</CTableDataCell>
                    <CTableDataCell className="text-end">{i.preco.toFixed(2)}</CTableDataCell>
                    <CTableDataCell className="text-end">{i.qtd}</CTableDataCell>
                    <CTableDataCell className="text-end">{i.estoque ?? ''}</CTableDataCell>
                    <CTableDataCell className="text-end">{i.estoqueEua ?? ''}</CTableDataCell>
                    <CTableDataCell className="text-end">{i.desconto.toFixed(2)}</CTableDataCell>
                    <CTableDataCell>{i.prazo}</CTableDataCell>
                    <CTableDataCell className="text-end">{(i.preco * i.qtd * (1 - i.desconto / 100)).toFixed(2)}</CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
            <div className="d-flex justify-content-between">
              <small className="text-body-secondary">*Os preços estão em dólar (US$)</small>
              <span className="fw-semibold">Total {moeda(c.total, 'USD')}</span>
            </div>
          </CCardBody>
        </CCard>
      )}

      {aba === 'linha' && podeVerHistorico && (
        <CCard className="mb-4 border-top-0 rounded-top-0">
          <CCardBody>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
              <h2 className="h6 mb-0">Linha do tempo</h2>
              <RefRequisito ids="M07-RF-001" />
              <ADefinir motivo="usuário nas mudanças pelo kanban (pendência 1)" />
              <ADefinir motivo="caixa e acento contam como alteração? (pendência 2)" />
            </div>
            <TabelaDados
              colunas={colunasHistorico}
              linhas={c.historico}
              ordem={{ chave: 'quando', direcao: 'desc' }}
              vazio="Nenhuma alteração registrada nesta cotação."
            />
          </CCardBody>
        </CCard>
      )}

      {/* Caminho 1: formulário */}
      <CModal visible={edicao} size="lg" onClose={() => setEdicao(false)}>
        <CModalHeader><CModalTitle>Editar {c.numero}</CModalTitle></CModalHeader>
        <CModalBody>
          <CRow className="g-3">
            <CCol md={6}>
              <CFormSelect label="Cliente" value={form.cliente || ''} onChange={campoForm('cliente')}>
                {clientes.map((cl) => <option key={cl}>{cl}</option>)}
              </CFormSelect>
            </CCol>
            <CCol md={6}><CFormInput label="Contato" value={form.contato || ''} onChange={campoForm('contato')} /></CCol>
            <CCol md={4}>
              <CFormSelect label="Cond. de Pagamento" value={form.condPagamento || ''} onChange={campoForm('condPagamento')}>
                {CONDICOES.map((o) => <option key={o}>{o}</option>)}
              </CFormSelect>
            </CCol>
            <CCol md={4}>
              <CFormSelect label="Unidade de Venda" value={form.unidade || ''} onChange={campoForm('unidade')}>
                {UNIDADES.map((o) => <option key={o}>{o}</option>)}
              </CFormSelect>
            </CCol>
            <CCol md={2}>
              <CFormSelect label="NCM/HTS" value={form.ncm || ''} onChange={campoForm('ncm')}><option>NCM</option><option>HTS</option></CFormSelect>
            </CCol>
            <CCol md={2}>
              <CFormSelect label="Origem" value={form.origem || ''} onChange={campoForm('origem')}><option>Sim</option><option>Não</option></CFormSelect>
            </CCol>
            <CCol md={4}>
              <CFormSelect label="Probabilidade" value={form.probabilidade || ''} onChange={campoForm('probabilidade')}>
                {PROBABILIDADES.map((p) => <option key={p.nome}>{p.nome}</option>)}
              </CFormSelect>
            </CCol>
            <CCol xs={12}>
              <CFormTextarea label="Notas do Rodapé da Cotação" rows={3} value={form.notasRodape ?? ''} onChange={campoForm('notasRodape')} />
            </CCol>
          </CRow>
          <CAlert color="info" className="mt-3 mb-0 small">
            Ao salvar, a Data de Validade passa a ser hoje + 3 dias, como no sistema atual.{' '}
            <ADefinir motivo="é regra de negócio? (pendência 4)" />
          </CAlert>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" variant="ghost" onClick={() => setEdicao(false)}>Cancelar</CButton>
          <CButton color="primary" onClick={salvar}><CIcon icon={cilSave} className="me-1" />Salvar</CButton>
        </CModalFooter>
      </CModal>

      {/* Caminho 2: kanban */}
      <CModal visible={kanban} onClose={() => setKanban(false)}>
        <CModalHeader><CModalTitle>Mudar status de {c.numero}</CModalTitle></CModalHeader>
        <CModalBody>
          <p className="small text-body-secondary">Simula a mudança de status feita pelo quadro kanban de cotações.</p>
          <CFormSelect label="Status" className="mb-3" value={formKanban.status} onChange={(e) => setFormKanban((f) => ({ ...f, status: Number(e.target.value) }))}>
            {STATUS.filter((s) => s.codigo !== 5).map((s) => <option key={s.codigo} value={s.codigo}>{s.nome}</option>)}
          </CFormSelect>
          {formKanban.status === 2 && (
            <CFormSelect label="Motivo da Perda" className="mb-3" value={formKanban.motivoPerda} onChange={(e) => setFormKanban((f) => ({ ...f, motivoPerda: e.target.value }))}>
              <option value=""></option>
              {MOTIVOS_PERDA.map((m) => <option key={m}>{m}</option>)}
            </CFormSelect>
          )}
          {formKanban.status === 4 && (
            <CFormTextarea label="Notas para o distribuidor" rows={2} value={formKanban.notasDistribuidor} onChange={(e) => setFormKanban((f) => ({ ...f, notasDistribuidor: e.target.value }))} />
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" variant="ghost" onClick={() => setKanban(false)}>Cancelar</CButton>
          <CButton color="primary" onClick={mudarStatus}>Confirmar</CButton>
        </CModalFooter>
      </CModal>

      {/* Caminho 3: gerar oportunidade */}
      <CModal visible={confirmarOportunidade} onClose={() => setConfirmarOportunidade(false)}>
        <CModalHeader><CModalTitle>Gerar oportunidade</CModalTitle></CModalHeader>
        <CModalBody>Gerar uma oportunidade a partir de {c.numero}? O status passa a Convertido em Oportunidade.</CModalBody>
        <CModalFooter>
          <CButton color="secondary" variant="ghost" onClick={() => setConfirmarOportunidade(false)}>Cancelar</CButton>
          <CButton color="success" className="text-white" onClick={oportunidade}>Gerar</CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

export default CotacaoDetalhe
