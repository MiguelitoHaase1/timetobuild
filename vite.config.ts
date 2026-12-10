import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import sourceStamp from './babel-source-stamp'

// https://vite.dev/config/
export default defineConfig({
  // sourceStamp feeds the #improve overlay: every element knows its file:line.
  plugins: [react({ babel: { plugins: [sourceStamp] } })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})
