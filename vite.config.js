import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La ruta base se adapta al nombre del repositorio en GitHub Actions.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
export default defineConfig({
  plugins: [react()],
  base: repo ? `/${repo}/` : '/',
})
