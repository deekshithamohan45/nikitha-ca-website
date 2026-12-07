import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH is set by the deploy workflow: "/" on a custom domain,
// "/<repo-name>/" on the temporary github.io address.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
