import React from 'react'
import { CBadge } from '@coreui/react'

// Marca na tela uma lacuna da spec: o protótipo não inventa o que a especificação não diz.
const ADefinir = ({ motivo = '' }) => (
  <CBadge
    color="secondary"
    shape="rounded-pill"
    style={{ fontWeight: 500, border: '1px dashed currentColor' }}
    title={motivo || 'Não definido na especificação'}
  >
    A definir{motivo && `: ${motivo}`}
  </CBadge>
)

export default ADefinir
