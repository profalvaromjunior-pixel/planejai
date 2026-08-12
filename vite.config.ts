import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  // Publicado como projeto próprio no Cloudflare Pages/Workers,
  // servindo na raiz do subdomínio (ex: planejai.alvaromjunior.com).
  // viteSingleFile() embute todo o JS/CSS dentro do próprio index.html,
  // então o upload vira UM arquivo só — sem pasta assets/ para se perder.
  base: '/',
  build: {
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
  },
})
