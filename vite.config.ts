import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
const base=process.env.GITHUB_PAGES==='true'?'/minik-kesif/':'/'
export default defineConfig({ base, plugins: [react(), VitePWA({ registerType: 'autoUpdate', includeAssets: [], manifest: { name: 'Minik Keşif', short_name: 'Minik Keşif', description: 'Oyunla keşif rehberi', theme_color: '#FFF8F1', background_color: '#FFF8F1', display: 'standalone', start_url: base, scope: base, icons: [{ src: `${base}icon.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }] } })] })
