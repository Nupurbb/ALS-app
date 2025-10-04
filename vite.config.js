import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'ALS Awareness App',
        short_name: 'ALS App',
        description: 'Learn, support, and take action for ALS awareness.',
        theme_color: '#B91C1C',        // dark red background color
        background_color: '#B91C1C',
        display: 'standalone',          // makes it full-screen like an app
        start_url: '/',
        icons: [
          {
            src: '/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
});

