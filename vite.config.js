import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: اسم المستودع على GitHub Pages - مهم جداً للنشر الصحيح
export default defineConfig({
  plugins: [react()],
  base: '/CodeNile/',
})
