import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // auto-open browser
    // PROXY REMOVED – it's not needed locally
  }
})