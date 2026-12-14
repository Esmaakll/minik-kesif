import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig({ plugins: [react(), VitePWA({ registerType: 'autoUpdate', includeAssets: [], manifest: { name: 'Minik Keşif', short_name: 'Minik Keşif', description: 'Oyunla keşif rehberi', theme_color: '#FFF8F1', background_color: '#FFF8F1', display: 'standalone', start_url: '/', icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }] } })] })
