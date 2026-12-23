import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwind()],
  base: command === 'build' ? '/Unscripted-Studio/' : '/',
  server: {
    host: '0.0.0.0',
    allowedHosts: ['surpass-diary-hypnotism.ngrok-free.dev'],
  },
  build: {
    outDir: 'dist/client',
  },
}));