// Builds the drop-in overlay (dist/improve/overlay-app.js) as one IIFE with
// React inside. Runs after the site build; see "build" in package.json.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import type { Plugin as PostcssPlugin } from 'postcss'
import improveTailwind from './tailwind.improve.config'

// Host pages set their own root font size (some use 62.5%), and rem follows
// the host, not the shadow root. Pin every rem to 16px so the overlay looks
// the same everywhere.
const remToPx: PostcssPlugin = {
  postcssPlugin: 'rem-to-px',
  Declaration(decl) {
    if (decl.value.includes('rem')) {
      decl.value = decl.value.replace(/(-?\d*\.?\d+)rem\b/g, (_, n: string) => `${parseFloat(n) * 16}px`)
    }
  },
}

export default defineConfig({
  plugins: [react()],
  css: { postcss: { plugins: [tailwindcss(improveTailwind), autoprefixer(), remToPx] } },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  // Library mode doesn't replace these; React and our DEV-only button need it.
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'import.meta.env.DEV': 'false',
  },
  // public/ is already copied by the site build; don't copy it again here.
  publicDir: false,
  build: {
    outDir: 'dist/improve',
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, 'src/improve/standalone.tsx'),
      formats: ['iife'],
      name: 'ImproveOverlay',
      fileName: () => 'overlay-app.js',
    },
  },
})
