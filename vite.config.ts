import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps assets working on GitHub Pages project sites.
// Routing is hash-based, so deep links work without server rewrites.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
});
