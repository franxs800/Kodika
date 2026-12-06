import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { rollup: '@rollup/wasm-node' } },
  server: { proxy: { '/api': 'http://localhost:3001' } },
});
