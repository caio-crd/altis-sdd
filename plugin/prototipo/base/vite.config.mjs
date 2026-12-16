import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import autoprefixer from 'autoprefixer'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` gera dist/ para publicar (GitLab Pages, servidor estático).
// `npm run build:arquivo` gera dist-arquivo/index.html, um único arquivo que abre direto no navegador.
export default defineConfig(({ mode }) => {
  const arquivo = mode === 'arquivo'
  return {
    base: './',
    publicDir: arquivo ? false : 'public',
    build: { outDir: arquivo ? 'dist-arquivo' : 'dist' },
    css: { postcss: { plugins: [autoprefixer({})] } },
    plugins: [react(), ...(arquivo ? [viteSingleFile()] : [])],
    resolve: {
      alias: [{ find: 'src/', replacement: `${path.resolve(__dirname, 'src')}/` }],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.scss'],
    },
    server: { port: 3000 },
  }
})
