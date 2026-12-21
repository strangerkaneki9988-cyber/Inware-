import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          signup: path.resolve(__dirname, 'signup.html'),
          home: path.resolve(__dirname, 'home.html'),
          chat: path.resolve(__dirname, 'chat.html'),
          profile: path.resolve(__dirname, 'profile.html'),
          reels: path.resolve(__dirname, 'reels.html'),
          search: path.resolve(__dirname, 'search.html'),
          notifications: path.resolve(__dirname, 'notifications.html'),
          admin: path.resolve(__dirname, 'admin.html'),
          resetPassword: path.resolve(__dirname, 'reset-password.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
