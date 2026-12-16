// Abre cada tela do roteiro de revisão de um protótipo já publicado ou em `npm run preview`, procura erros de
// JavaScript e salva uma captura por tela (para o documento de UX/UI).
// Uso: node verificar_prototipo.mjs <url-do-prototipo> [pasta-capturas]
// Ex.: node verificar_prototipo.mjs http://localhost:4173/ prototipo/capturas
// Precisa do Playwright com Chromium (npm i -D playwright && npx playwright install chromium).
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const require = createRequire(path.join(process.cwd(), 'noop.js'))
const { chromium } = require('playwright')

const base = process.argv[2]
const pasta = process.argv[3] || 'capturas'
if (!base) {
  console.error('Uso: node verificar_prototipo.mjs <url-do-prototipo> [pasta-capturas]')
  process.exit(2)
}
mkdirSync(pasta, { recursive: true })

const navegador = await chromium.launch()
const pagina = await navegador.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
const erros = []
pagina.on('pageerror', (e) => erros.push(`${pagina.url()}: ${e.message}`))
pagina.on('console', (m) => m.type() === 'error' && erros.push(`${pagina.url()}: ${m.text()}`))

await pagina.goto(new URL('#/inicio', base).href)
await pagina.waitForLoadState('networkidle')
const telas = await pagina.$$eval('table tbody tr td:first-child a', (as) =>
  as.map((a) => ({ nome: a.textContent.trim(), href: a.getAttribute('href') })),
)
if (!telas.length) erros.push('O roteiro de revisão não lista nenhuma tela (src/telas.js vazio?).')

await pagina.screenshot({ path: path.join(pasta, '00-roteiro.png'), fullPage: true })
let i = 1
for (const t of telas) {
  await pagina.goto(new URL(t.href, base).href)
  await pagina.waitForTimeout(500)
  if (await pagina.locator('text=Tela não encontrada').count()) erros.push(`${t.nome}: rota ${t.href} não existe.`)
  const arquivo = `${String(i++).padStart(2, '0')}-${t.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w]+/g, '-').toLowerCase()}.png`
  await pagina.screenshot({ path: path.join(pasta, arquivo), fullPage: true })
  console.log(`ok  ${t.nome} → ${arquivo}`)
}
await navegador.close()

if (erros.length) {
  console.error(`\n${erros.length} problema(s):\n- ${erros.join('\n- ')}`)
  process.exit(1)
}
console.log(`\n${telas.length} tela(s) verificadas, sem erros. Capturas em ${pasta}/`)
