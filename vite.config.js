import { defineConfig } from 'vite';

// Relative base so the built site works from any GitHub Pages project path.
export default defineConfig({
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
  },
});
