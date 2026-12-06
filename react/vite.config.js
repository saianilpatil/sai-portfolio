import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import process from 'node:process'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.GITHUB_ACTIONS && repository && !repository.endsWith('.github.io')
  ? `/${repository}/`
  : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
