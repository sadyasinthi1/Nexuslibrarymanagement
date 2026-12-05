import { defineConfig } from 'vite';
export default defineConfig({ publicDir: false, build: { outDir: 'dist', sourcemap: true }, server: { proxy: { '/api': 'http://localhost:3000' } } });
