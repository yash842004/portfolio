import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' keeps asset paths relative, so the build works on GitHub Pages
// sub-paths (user.github.io/repo/) as well as on Netlify / Vercel roots.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
});
