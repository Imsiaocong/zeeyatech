import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      // The repository entry point also opens this single-page build directly from disk.
      name: 'local-html-preview',
      apply: 'build',
      transformIndexHtml(html) {
        return html
          .replace('<script type="module" crossorigin src=', '<script defer src=')
          .replace('<link rel="stylesheet" crossorigin href=', '<link rel="stylesheet" href=')
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    modulePreload: false,
    rollupOptions: { output: { format: 'iife' } },
  },
})
