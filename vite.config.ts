import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': {
        target: 'https://api-dev.docnova.ai',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.setHeader('Origin', 'https://api-dev.docnova.ai');
            proxyReq.setHeader('Referer', 'https://api-dev.docnova.ai/');
          });
        },
      },
      '/invoice': {
        target: 'https://api-dev.docnova.ai',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.setHeader('Origin', 'https://api-dev.docnova.ai');
            proxyReq.setHeader('Referer', 'https://api-dev.docnova.ai/');
          });
        },
      },
    },
  },
});
