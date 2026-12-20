import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { prerenderAllSeoPages } from './scripts/prerender-seo.mjs';

function seoPrerenderPlugin() {
  let rootDir = process.cwd();
  let outDir = 'dist';
  let isBuild = false;

  return {
    name: 'digiquant-seo-prerender',
    apply: 'build',
    configResolved(config) {
      rootDir = config.root;
      outDir = config.build.outDir;
      isBuild = config.command === 'build';
    },
    async closeBundle() {
      if (!isBuild) return;
      await prerenderAllSeoPages(rootDir, outDir);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoPrerenderPlugin()],
  server: {
    port: 3000,
    host: true,
  },
});
