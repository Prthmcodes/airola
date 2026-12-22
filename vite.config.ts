import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vercel previews have no Supabase settings, and without them the app can't start. Give previews a dead address so the
// pages can be checked: forms, sign-in and reviews don't work there, and no test data can reach the live database.
// Production is left alone, so a missing setting still fails the build.
const previewEnv = (mode: string): Record<string, string> =>
  process.env.VERCEL_ENV === 'preview' && !loadEnv(mode, __dirname).VITE_SUPABASE_URL
    ? {
        'import.meta.env.VITE_SUPABASE_URL': JSON.stringify('https://preview.invalid'),
        'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify('preview'),
      }
    : {};

export default defineConfig(({ mode }) => ({
  define: previewEnv(mode),
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
}));
