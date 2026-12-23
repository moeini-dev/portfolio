import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',      
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,webp,jpg,jpeg,svg}'],
      },
      manifest: false
    })
  ],
  base: '/portfolio/'
})
