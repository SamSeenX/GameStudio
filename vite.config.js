import { defineConfig } from 'vite'

const isWebBundle = process.env.BUILD_TARGET === 'web'

export default defineConfig({
  base: isWebBundle ? '/play/' : '/',
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2022',
    outDir: isWebBundle ? 'dist/play' : 'dist',
    emptyOutDir: !isWebBundle,
    sourcemap: false,
  },
})
