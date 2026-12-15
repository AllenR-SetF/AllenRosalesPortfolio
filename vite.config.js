import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages has no server-side routing: serving index.html as 404.html
// lets deep links like /projects/pantrypilot load the app.
const spaFallback = () => ({
  name: 'spa-404-fallback',
  closeBundle() {
    const out = resolve(__dirname, 'dist');
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'));
  },
});

export default defineConfig({
  // '/' for a user site (AllenR-SetF.github.io); '/<repo>/' for a project site.
  // The GitHub Actions workflow sets BASE_PATH automatically.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), spaFallback()],
});
