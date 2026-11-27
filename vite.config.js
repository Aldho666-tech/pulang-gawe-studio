import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    // Foto website lama diteruskan lewat alamat yang sama, supaya bisa dipakai WebGL (Flex Carousel)
    proxy: {
      '/pg-img': {
        target: 'https://pgstudio.netlify.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/pg-img/, ''),
      },
    },
  },
});
