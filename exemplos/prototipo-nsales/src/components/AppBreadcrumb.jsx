import React from 'react'
import { Link } from 'react-router-dom'
import { CBreadcrumb, CBreadcrumbItem } from '@coreui/react'
import { useRotaAtual } from './rotaAtual'

const AppBreadcrumb = () => {
  const rota = useRotaAtual()
  return (
    <CBreadcrumb className="my-0">
      <CBreadcrumbItem>
        <Link to="/inicio">Início</Link>
      </CBreadcrumbItem>
      {rota && rota.path !== '/inicio' && <CBreadcrumbItem active>{rota.name}</CBreadcrumbItem>}
    </CBreadcrumb>
  )
}

export default AppBreadcrumb
