// M07-RF-002 — Lista de cotações expressas cadastradas, com filtros.
import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CBadge, CButton, CCard, CCardBody, CCardHeader, CCol, CCollapse, CForm, CFormCheck, CFormInput, CFormLabel,
  CFormSelect,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilFilter, cilInfo, cilMagnifyingGlass } from '@coreui/icons'

import CabecalhoTela from '../../components/CabecalhoTela'
import TabelaDados from '../../components/TabelaDados'
import { data, moeda, normalizar } from '../../utils/formato'
import { useLoja } from '../../utils/loja'
import { listar, STATUS, PROBABILIDADES, UNIDADES, statusPorCodigo, corProbabilidade } from '../../mocks/cotacoes'

const vazio = () => ({
  de: '', ate: '', cliente: '', vendedor: '', unidades: [], status: '', probabilidade: '', somenteOportunidades: '', numero: '',
})

const CotacoesLista = () => {
  const versao = useLoja()
  const navigate = useNavigate()
  const [info, setInfo] = useState(false)
  const [painelFiltros, setPainelFiltros] = useState(true)
  const [rascunho, setRascunho] = useState(vazio())
  const [filtros, setFiltros] = useState(vazio())

  const cotacoes = useMemo(() => [...listar()], [versao])
  const clientes = useMemo(() => [...new Set(cotacoes.map((c) => c.clienteNome))], [cotacoes])
  const vendedores = useMemo(() => [...new Set(cotacoes.map((c) => c.vendedor))], [cotacoes])
  const campo = (chave) => (e) => setRascunho((r) => ({ ...r, [chave]: e.target.value }))
  const alternarUnidade = (u) =>
    setRascunho((r) => ({ ...r, unidades: r.unidades.includes(u) ? r.unidades.filter((x) => x !== u) : [...r.unidades, u] }))

  const aplicar = (e) => {
    e?.preventDefault()
    setFiltros(rascunho)
  }
  const limpar = () => {
    setRascunho(vazio())
    setFiltros(vazio())
  }

  const filtrosAtivos = Object.values(filtros).filter((v) => (Array.isArray(v) ? v.length : v !== '')).length

  const filtradas = useMemo(() => {
    const f = filtros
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
  }, [cotacoes, filtros])

  const colunas = [
    { chave: 'numero', titulo: 'N° da Cotação' },
    { chave: 'criacao', titulo: 'Data de Criação', formatar: (v) => data(v) },
    { chave: 'validade', titulo: 'Data de Validade', formatar: (v) => data(v) },
    { chave: 'criador', titulo: 'Criador(a)' },
    {
      chave: 'clienteNome',
      titulo: 'Cliente',
      render: (l, v) => <span title={v}>{v.length > 40 ? `${v.slice(0, 40)}…` : v}</span>,
    },
    { chave: 'contatoNome', titulo: 'Contato' },
    { chave: 'vendedor', titulo: 'Vendedor' },
    {
      chave: 'status',
      titulo: 'Status',
      formatar: (v) => statusPorCodigo(v).nome,
      render: (l, v) => <CBadge color={statusPorCodigo(v).cor}>{statusPorCodigo(v).nome}</CBadge>,
    },
    { chave: 'probabilidade', titulo: 'Probabilidade', render: (l, v) => <CBadge color={corProbabilidade(v)}>{v}</CBadge> },
    { chave: 'oportunidade', titulo: 'Oportunidade' },
    { chave: 'total', titulo: 'Total', alinhar: 'end', formatar: (v) => moeda(v, 'USD') },
    {
      chave: 'opcoes',
      titulo: 'Opções',
      ordenavel: false,
      formatar: () => '',
      render: (l) => (
        <CButton size="sm" color="primary" variant="ghost" title="Abrir cotação" onClick={() => navigate(`/m07/cotacoes/${l.id}`)}>
          <CIcon icon={cilMagnifyingGlass} />
        </CButton>
      ),
    },
  ]

  return (
    <>
      <CabecalhoTela titulo="Cotação Expressa" />

      <CCard className="mb-3">
        <CCardHeader role="button" className="fw-semibold" onClick={() => setInfo(!info)}>
          <CIcon icon={cilInfo} className="me-1" /> Informações
        </CCardHeader>
        <CCollapse visible={info}>
          <CCardBody>
            <ul className="mb-0">
              <li>Na lista abaixo estão todas as cotações cadastradas.</li>
              <li>As cotações estão ordenadas pela data de criação, as mais recentes no topo.</li>
              <li>Use os filtros abaixo para procurar uma cotação específica.</li>
            </ul>
          </CCardBody>
        </CCollapse>
      </CCard>

      <CCard className="mb-3">
        <CCardHeader role="button" className="fw-semibold" onClick={() => setPainelFiltros(!painelFiltros)}>
          <CIcon icon={cilFilter} className="me-1" /> Filtrar por
          {filtrosAtivos > 0 && <CBadge color="primary" className="ms-2">{filtrosAtivos} ativo(s)</CBadge>}
        </CCardHeader>
        <CCollapse visible={painelFiltros}>
          <CCardBody>
            <CForm className="row g-3" onSubmit={aplicar}>
              <CCol md={3}><CFormInput type="date" label="Data de Criação De" value={rascunho.de} onChange={campo('de')} /></CCol>
              <CCol md={3}><CFormInput type="date" label="Data de Criação Até" value={rascunho.ate} onChange={campo('ate')} /></CCol>
              <CCol md={3}>
                <CFormInput label="Cliente" placeholder="Digite 2 letras ou mais" list="lista-clientes" value={rascunho.cliente} onChange={campo('cliente')} />
                <datalist id="lista-clientes">{clientes.map((c) => <option key={c} value={c} />)}</datalist>
              </CCol>
              <CCol md={3}>
                <CFormSelect label="Vendedor" value={rascunho.vendedor} onChange={campo('vendedor')}>
                  <option value=""></option>
                  {vendedores.map((v) => <option key={v}>{v}</option>)}
                </CFormSelect>
              </CCol>
              <CCol md={3}>
                <CFormLabel>Unidade de Venda (Filial)</CFormLabel>
                <div className="border rounded px-2 py-1">
                  {UNIDADES.map((u) => (
                    <CFormCheck key={u} id={`un-${u}`} label={u} checked={rascunho.unidades.includes(u)} onChange={() => alternarUnidade(u)} />
                  ))}
                </div>
              </CCol>
              <CCol md={3}>
                <CFormSelect label="Status" value={rascunho.status} onChange={campo('status')}>
                  <option value=""></option>
                  {STATUS.map((s) => <option key={s.codigo} value={s.codigo}>{s.nome}</option>)}
                </CFormSelect>
              </CCol>
              <CCol md={3}>
                <CFormSelect label="Probabilidade" value={rascunho.probabilidade} onChange={campo('probabilidade')}>
                  <option value=""></option>
                  {PROBABILIDADES.map((p) => <option key={p.nome}>{p.nome}</option>)}
                </CFormSelect>
              </CCol>
              <CCol md={3}>
                <CFormSelect label="Mostrar Somente Oportunidades Geradas" value={rascunho.somenteOportunidades} onChange={campo('somenteOportunidades')}>
                  <option value=""></option>
                  <option value="sim">Sim</option>
                </CFormSelect>
                <CFormInput className="mt-3" label="Número da Cotação" maxLength={50} value={rascunho.numero} onChange={campo('numero')} />
              </CCol>
              <CCol xs={12} className="d-flex gap-2">
                <CButton type="submit" color="primary">Aplicar</CButton>
                <CButton type="button" color="secondary" variant="outline" onClick={limpar}>Limpar</CButton>
              </CCol>
            </CForm>
          </CCardBody>
        </CCollapse>
      </CCard>

      <CCard className="mb-4">
        <CCardBody>
          <TabelaDados colunas={colunas} linhas={filtradas} ordem={{ chave: 'criacao', direcao: 'desc' }} />
        </CCardBody>
      </CCard>
    </>
  )
}

export default CotacoesLista
