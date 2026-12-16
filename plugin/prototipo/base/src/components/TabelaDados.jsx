/**
 * Tabela de listagem com busca, ordenação por coluna, paginação e itens por página (só componentes gratuitos do CoreUI).
 *
 * Props:
 * - colunas: [{ chave, titulo, ordenavel = true, alinhar: 'end' | 'center', formatar: (valor, linha) => texto,
 *     render: (linha, valor, texto) => nó React, quebrar: true para textos longos (padrão: não quebra linha) }]
 * - linhas: array de objetos (use `id` como chave).
 * - ordem: { chave, direcao: 'asc' | 'desc' } ordem inicial.
 * - porPagina: 25 por padrão; opcoesPorPagina: [25, 50, 100, 0] (0 = Todos).
 * - busca: mostra o campo "Procurar", que procura em todas as colunas, sem diferenciar caixa e acento.
 * - vazio: mensagem quando não há registros.
 * - aoClicarLinha: (linha) => void.
 */
import React, { useEffect, useId, useMemo, useState } from 'react'
import {
  CFormInput, CFormSelect, CPagination, CPaginationItem, CTable, CTableBody, CTableDataCell, CTableHead,
  CTableHeaderCell, CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilArrowBottom, cilArrowTop } from '@coreui/icons'
import { normalizar } from '../utils/formato'

const vazioOuNulo = (v) => v === null || v === undefined || v === ''

const TabelaDados = ({
  colunas,
  linhas,
  ordem = { chave: null, direcao: 'asc' },
  porPagina = 25,
  opcoesPorPagina = [25, 50, 100, 0],
  busca = true,
  vazio = 'Nenhum registro encontrado.',
  aoClicarLinha,
}) => {
  const uid = useId()
  const [termo, setTermo] = useState('')
  const [tamanho, setTamanho] = useState(porPagina)
  const [atual, setAtual] = useState(1)
  const [ordemAtual, setOrdemAtual] = useState(ordem)

  const texto = (c, l) => (c.formatar ? c.formatar(l[c.chave], l) : (l[c.chave] ?? ''))

  const ordenar = (c) => {
    if (c.ordenavel === false) return
    setOrdemAtual((o) => ({ chave: c.chave, direcao: o.chave === c.chave && o.direcao === 'asc' ? 'desc' : 'asc' }))
  }

  const filtradas = useMemo(() => {
    const t = normalizar(termo.trim())
    if (!t) return linhas
    return linhas.filter((l) => colunas.some((c) => normalizar(texto(c, l)).includes(t)))
  }, [termo, linhas, colunas]) // eslint-disable-line react-hooks/exhaustive-deps

  const ordenadas = useMemo(() => {
    const { chave, direcao } = ordemAtual
    if (!chave) return filtradas
    const fator = direcao === 'asc' ? 1 : -1
    return [...filtradas].sort((a, b) => {
      const va = a[chave]
      const vb = b[chave]
      if (va === vb) return 0
      if (vazioOuNulo(va)) return 1
      if (vazioOuNulo(vb)) return -1
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * fator
      return String(va).localeCompare(String(vb), 'pt-BR', { numeric: true, sensitivity: 'base' }) * fator
    })
  }, [filtradas, ordemAtual])

  useEffect(() => setAtual(1), [termo, tamanho, linhas])

  const total = ordenadas.length
  const totalPaginas = tamanho === 0 ? 1 : Math.max(1, Math.ceil(total / tamanho))
  const pagina = tamanho === 0 ? ordenadas : ordenadas.slice((atual - 1) * tamanho, atual * tamanho)
  const de = Math.max(1, Math.min(atual - 2, totalPaginas - 4))
  const paginasVisiveis = Array.from({ length: Math.min(5, totalPaginas) }, (_, i) => de + i)
  const ir = (n) => setAtual(Math.min(Math.max(1, n), totalPaginas))
  const inicio = tamanho === 0 ? 1 : (atual - 1) * tamanho + 1
  const fim = tamanho === 0 ? total : Math.min(total, atual * tamanho)
  const resumo = total
    ? `Mostrando ${inicio} a ${fim} de ${total} registros${total !== linhas.length ? ` (filtrados de ${linhas.length})` : ''}`
    : 'Nenhum registro'

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor={`${uid}-pp`} className="small text-body-secondary mb-0">Por página</label>
          <CFormSelect id={`${uid}-pp`} size="sm" className="w-auto" value={tamanho} onChange={(e) => setTamanho(Number(e.target.value))}>
            {opcoesPorPagina.map((n) => (
              <option key={n} value={n}>{n === 0 ? 'Todos' : n}</option>
            ))}
          </CFormSelect>
        </div>
        {busca && (
          <div className="d-flex align-items-center gap-2">
            <label htmlFor={`${uid}-busca`} className="small text-body-secondary mb-0">Procurar</label>
            <CFormInput id={`${uid}-busca`} type="search" size="sm" value={termo} onChange={(e) => setTermo(e.target.value)} />
          </div>
        )}
      </div>

      <div className="table-responsive">
        <CTable hover small align="middle" className="mb-2 border">
          <CTableHead color="light">
            <CTableRow>
              {colunas.map((c) => (
                <CTableHeaderCell
                  key={c.chave}
                  scope="col"
                  className={[c.alinhar ? `text-${c.alinhar}` : '', 'text-nowrap'].join(' ')}
                  style={c.ordenavel !== false ? { cursor: 'pointer', userSelect: 'none' } : undefined}
                  aria-sort={ordemAtual.chave === c.chave ? (ordemAtual.direcao === 'asc' ? 'ascending' : 'descending') : 'none'}
                  onClick={() => ordenar(c)}
                >
                  {c.titulo}{' '}
                  {ordemAtual.chave === c.chave && (
                    <CIcon icon={ordemAtual.direcao === 'asc' ? cilArrowTop : cilArrowBottom} size="sm" />
                  )}
                </CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {pagina.map((l, i) => (
              <CTableRow key={l.id ?? i} onClick={aoClicarLinha ? () => aoClicarLinha(l) : undefined}>
                {colunas.map((c) => (
                  <CTableDataCell
                    key={c.chave}
                    className={[c.alinhar ? `text-${c.alinhar}` : '', c.quebrar ? 'text-break' : 'text-nowrap'].join(' ')}
                  >
                    {c.render ? c.render(l, l[c.chave], texto(c, l)) : texto(c, l)}
                  </CTableDataCell>
                ))}
              </CTableRow>
            ))}
            {pagina.length === 0 && (
              <CTableRow>
                <CTableDataCell colSpan={colunas.length} className="text-center text-body-secondary py-4">{vazio}</CTableDataCell>
              </CTableRow>
            )}
          </CTableBody>
        </CTable>
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <small className="text-body-secondary">{resumo}</small>
        {totalPaginas > 1 && (
          <CPagination size="sm" className="mb-0" aria-label="Páginas">
            <CPaginationItem as="button" disabled={atual === 1} onClick={() => ir(atual - 1)}>Anterior</CPaginationItem>
            {paginasVisiveis.map((n) => (
              <CPaginationItem as="button" key={n} active={n === atual} onClick={() => ir(n)}>{n}</CPaginationItem>
            ))}
            <CPaginationItem as="button" disabled={atual === totalPaginas} onClick={() => ir(atual + 1)}>Próxima</CPaginationItem>
          </CPagination>
        )}
      </div>
    </div>
  )
}

export default TabelaDados
