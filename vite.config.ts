import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 以下の base パスを追加（リポジトリ名を / で囲む）
  base: '/TajaMap/',
})
