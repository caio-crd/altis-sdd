import React from 'react'
import CIcon from '@coreui/icons-react'
import { cilList } from '@coreui/icons'
import { CNavItem, CNavTitle } from '@coreui/react'
import telas from './telas'

// Menu lateral: "Roteiro de revisão" e, depois, um grupo por módulo com as telas de menu.
const grupos = new Map()
for (const t of telas) {
  if (t.menu === false) continue
  const modulo = t.modulo || 'Telas'
  if (!grupos.has(modulo)) grupos.set(modulo, [])
  grupos.get(modulo).push({
    component: CNavItem,
    name: t.nome,
    to: t.caminho,
    icon: t.icone ? <CIcon icon={t.icone} customClassName="nav-icon" /> : undefined,
  })
}

const _nav = [
  { component: CNavItem, name: 'Roteiro de revisão', to: '/inicio', icon: <CIcon icon={cilList} customClassName="nav-icon" /> },
  ...[...grupos].flatMap(([modulo, itens]) => [{ component: CNavTitle, name: modulo }, ...itens]),
]

export default _nav
