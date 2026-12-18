import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => {
  return {
    server: {
      host: true,
      port: 3000,
      strictPort: true,
    },
    preview: {
      host: true,
      port: 3000,
      strictPort: true,
    },
    build: {
      outDir: 'build',
    },
    plugins: [react()],
  };
});