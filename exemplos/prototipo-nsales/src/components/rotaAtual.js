import { matchPath, useLocation } from 'react-router-dom'
import { routes } from '../routes'

// Rota de routes.js que corresponde ao endereço atual (aceita parâmetros como :id).
export function useRotaAtual() {
  const { pathname } = useLocation()
  return routes.find((r) => matchPath({ path: r.path, end: true }, pathname))
}
