import { SITE_URL } from './scripts/site-url.mjs';
import { enquiryDevPlugin } from './scripts/enquiry-dev.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react(), enquiryDevPlugin()],
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          animation: ['gsap', 'framer-motion', 'lenis'],
        },
      },
    },
  },
});
