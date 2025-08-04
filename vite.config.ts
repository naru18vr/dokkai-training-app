// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/dokkai-training-app/', // 👈 リポジトリ名に合わせて絶対追加！
  plugins: [react()],
})
