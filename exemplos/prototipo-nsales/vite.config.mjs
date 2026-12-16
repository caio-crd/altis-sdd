import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import autoprefixer from 'autoprefixer'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` gera dist/ para publicar (GitLab Pages, servidor estático).
// `npm run build:arquivo` gera dist-arquivo/index.html, um único arquivo que abre direto no navegador.
export default defineConfig(({ mode }) => {
  const arquivo = mode === 'arquivo'
  return {
    plugins: [vue(), ...(arquivo ? [viteSingleFile()] : [])],
    base: './',
    publicDir: arquivo ? false : 'public',
    build: arquivo ? { outDir: 'dist-arquivo' } : {},
    css: {
      postcss: { plugins: [autoprefixer({})] },
    },
    resolve: {
      alias: [
        { find: /^~(.*)$/, replacement: '$1' },
        { find: '@/', replacement: `${path.resolve(__dirname, 'src')}/` },
        { find: '@', replacement: path.resolve(__dirname, '/src') },
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue', '.scss'],
    },
    server: { port: 3000 },
  }
})
