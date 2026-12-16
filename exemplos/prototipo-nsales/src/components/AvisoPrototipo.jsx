import React from 'react'
import { CAlert } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import ADefinir from './ADefinir'

const AvisoPrototipo = () => (
  <CAlert color="warning" className="py-2 small d-flex align-items-center gap-2">
    <CIcon icon={cilWarning} />
    <span>
      <strong>Protótipo para validação.</strong> Os dados são fictícios e ficam só neste navegador; nada é gravado em
      sistema. Itens marcados <ADefinir /> ainda não foram definidos na especificação.
    </span>
  </CAlert>
)

export default AvisoPrototipo
