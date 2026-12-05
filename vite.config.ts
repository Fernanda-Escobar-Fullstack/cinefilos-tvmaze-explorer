import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  css: {
    preprocessorOptions: {
      scss: {
        // Metronic and Bootstrap still use legacy Sass APIs internally. Keep
        // development output actionable until those upstream styles migrate.
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 3000,
  },
})
