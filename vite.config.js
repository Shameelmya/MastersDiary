import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['minister.png'],
      manifest: {
        name: 'Master\'s Diary',
        short_name: 'MastersDiary',
        description: 'Secure Offline Schedule and Notes App',
        theme_color: '#4a3b32',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: 'minister.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'minister.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json,ttf,woff,woff2}'],
        maximumFileSizeToCacheInBytes: 5000000 // 5MB
      }
    })
  ],
})