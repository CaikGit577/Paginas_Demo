import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths let the built demo live under any subpath,
  // for example https://caikgit577.github.io/Paginas_Demo/pulso/
  base: './',
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
