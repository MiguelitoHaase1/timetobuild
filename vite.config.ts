import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import sourceStamp from './babel-source-stamp'

// Michael's calendar answers through his booking page. vercel.json does the same on the live site.
// /projects is another site, the project types (~/AI/Products/ttb-portfolio). vercel.json serves it on this address, and so do dev and preview.
const proxy = {
  '/projects': { target: 'https://ttb-portfolio.vercel.app', changeOrigin: true },
  '/api/booking': {
    target: 'https://hej-michael.lovable.app',
    changeOrigin: true,
    rewrite: (url: string) => url.replace('/api/booking', '/api/public'),
  },
}

// https://vite.dev/config/
export default defineConfig({
  // sourceStamp feeds the #improve overlay: every element knows its file:line.
  plugins: [react({ babel: { plugins: [sourceStamp] } })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // /hej and /listen are their own documents, so a shared link carries its own title. vercel.json points the addresses at them.
  build: { rollupOptions: { input: ['index.html', 'hej.html', 'listen.html'] } },
  server: {
    port: 5173,
    strictPort: true,
    proxy,
  },
  preview: { proxy },
})
