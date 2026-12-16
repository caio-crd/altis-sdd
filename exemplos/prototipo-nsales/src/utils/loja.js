import { useSyncExternalStore } from 'react'

// Avisa as telas quando os dados fictícios mudam. Os mocks chamam notificar() depois de alterar os dados;
// as telas chamam useLoja() e usam o número retornado como dependência de useMemo.
let versao = 0
const ouvintes = new Set()

export function notificar() {
  versao += 1
  ouvintes.forEach((f) => f())
}

export function useLoja() {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f)
      return () => ouvintes.delete(f)
    },
    () => versao,
  )
}
