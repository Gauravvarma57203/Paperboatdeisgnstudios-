import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set only by the GitHub Pages build (site lives under /<repo-name>/).
// Locally and on paperboatstudios.co it stays '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
});
