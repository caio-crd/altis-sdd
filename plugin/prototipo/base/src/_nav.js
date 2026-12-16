import telas from '@/telas'

// Menu lateral: "Roteiro de revisão" e, depois, um grupo por módulo com as telas de menu.
const grupos = new Map()
for (const t of telas) {
  if (t.menu === false) continue
  const modulo = t.modulo || 'Telas'
  if (!grupos.has(modulo)) grupos.set(modulo, [])
  grupos.get(modulo).push({ component: 'CNavItem', name: t.nome, to: t.caminho, icon: t.icone })
}

export default [
  { component: 'CNavItem', name: 'Roteiro de revisão', to: '/inicio', icon: 'cil-list' },
  ...[...grupos].flatMap(([modulo, itens]) => [{ component: 'CNavTitle', name: modulo }, ...itens]),
]
