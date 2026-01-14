import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Expense-Tracker/',   // 👈 repo ka exact naam
  plugins: [react()],
})
