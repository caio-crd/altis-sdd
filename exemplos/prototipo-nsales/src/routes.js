import React from 'react'
import telas from './telas'

const Inicio = React.lazy(() => import('./views/Inicio'))

// Rotas do protótipo: o roteiro de revisão e as telas de telas.js.
export const routes = [
  { path: '/inicio', name: 'Roteiro de revisão', element: Inicio },
  ...telas.map((t) => ({
    path: t.caminho,
    name: t.nome,
    element: t.componente,
    requisitos: t.requisitos || [],
  })),
]
