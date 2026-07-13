import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages project pages
// (https://user.github.io/repo/) without hardcoding the repo name.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1200,
  },
});
