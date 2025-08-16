import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  server: { open: '/' },
  resolve: {
    alias: {
      '@app': fileURLToPath(new URL('./src/app', import.meta.url)),
      '@pixibook': fileURLToPath(new URL('./pixibook/src', import.meta.url)),
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        pixibook: 'pixibook.html',
      }
    }
  }
});
