import React from 'react'
import { CBadge } from '@coreui/react'

// Mostra os IDs de requisito que a tela ou o bloco representa (rastreabilidade com o documento 05).
const RefRequisito = ({ ids }) => (
  <span className="d-inline-flex flex-wrap gap-1 align-middle">
    {(Array.isArray(ids) ? ids : [ids]).map((id) => (
      <CBadge key={id} color="info" className="text-white" title={`Requisito ${id}`}>
        {id}
      </CBadge>
    ))}
  </span>
)

export default RefRequisito
