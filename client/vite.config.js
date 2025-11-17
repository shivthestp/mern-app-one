import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
  plugins: [react()],

  // *** APP TITLE ***
  // Define a global constant '__APP_TITLE__' which is accessible in the client code.
  // The value must be stringified (JSON.stringify) to be injected correctly.
  define: {
    '__APP_TITLE__': JSON.stringify('App One'),
  },

  // *** VITE PROXY configuration ***
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Common Server Port
        changeOrigin: true,
      },
    },
  },

  // *** proxy conf ends ***

  build: {
    outDir: 'dist',
  },
})
