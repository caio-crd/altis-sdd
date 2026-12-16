import React from 'react'
import RefRequisito from './RefRequisito'
import { useRotaAtual } from './rotaAtual'

// Título da tela com os requisitos da rota (vindos de telas.js) e espaço para ações (children).
const CabecalhoTela = ({ titulo, children }) => {
  const rota = useRotaAtual()
  const requisitos = rota?.requisitos || []
  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
      <div>
        <h1 className="h4 mb-1">{titulo || rota?.name}</h1>
        {requisitos.length > 0 && <RefRequisito ids={requisitos} />}
      </div>
      <div className="d-flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

export default CabecalhoTela
