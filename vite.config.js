import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // react-helmet-async is CommonJS; bundle it into the prerender build.
  ssr: { noExternal: ['react-helmet-async'] },
})
