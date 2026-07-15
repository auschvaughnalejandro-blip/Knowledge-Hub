import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// viteSingleFile inlines all JS/CSS into dist/index.html so the demo
// opens by double-click (file://) with no server — the presentation artifact.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
})
