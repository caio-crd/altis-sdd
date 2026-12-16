// Formatação e comparação usadas pelas telas e pela TabelaDados.

/** '2026-11-03' ou Date → '03/11/2026'. Com hora=true, inclui hh:mm. */
export function data(valor, hora = false) {
  if (!valor) return ''
  const d = valor instanceof Date ? valor : new Date(valor.length === 10 ? `${valor}T00:00:00` : valor)
  const opcoes = { day: '2-digit', month: '2-digit', year: 'numeric' }
  if (hora) Object.assign(opcoes, { hour: '2-digit', minute: '2-digit' })
  return d.toLocaleString('pt-BR', opcoes)
}

/** Número em moeda. moeda: 'BRL' (R$ 1.234,50) ou 'USD' (US$ 1,234.50). */
export function moeda(valor, codigo = 'BRL') {
  if (valor === null || valor === undefined || valor === '') return ''
  const local = codigo === 'BRL' ? 'pt-BR' : 'en-US'
  return Number(valor).toLocaleString(local, { style: 'currency', currency: codigo })
}

/** Texto sem acento e em minúsculas, para busca e comparação que ignoram caixa e acento. */
export function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

/** Data de hoje no formato ISO (AAAA-MM-DD), somando dias. */
export function hojeISO(somarDias = 0) {
  const d = new Date()
  d.setDate(d.getDate() + somarDias)
  return d.toISOString().slice(0, 10)
}
