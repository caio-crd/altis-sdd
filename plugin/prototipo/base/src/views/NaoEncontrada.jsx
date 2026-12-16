import React from 'react'
import { Link } from 'react-router-dom'
import { CContainer } from '@coreui/react'

const NaoEncontrada = () => (
  <CContainer className="py-5 text-center">
    <h1 className="display-6">Tela não encontrada</h1>
    <p className="text-body-secondary">Esta tela não faz parte do protótipo.</p>
    <Link to="/inicio" className="btn btn-primary">Ir para o roteiro de revisão</Link>
  </CContainer>
)

export default NaoEncontrada
