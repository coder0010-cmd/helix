import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/**
 * HELIX Vite Configuration
 * ------------------------
 * Configurable `VITE_BASE_PATH` supports standalone root hosting,
 * subdomain deployment, or future mounting under a sub-route.
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three';
          }
        },
      },
    },
  },
  server: {
    host: true,
    port: 4174,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4174,
    allowedHosts: true,
  },
})
