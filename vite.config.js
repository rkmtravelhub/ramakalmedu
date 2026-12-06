import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { guideSlugs } from './src/guides.js';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        jeepSafari: resolve(import.meta.dirname, 'jeep-safari/index.html'),
        ...Object.fromEntries(guideSlugs.map((s) => [s, resolve(import.meta.dirname, `${s}/index.html`)])),
      },
    },
  },
});
