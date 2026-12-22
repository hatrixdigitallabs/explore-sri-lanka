/// <reference types="vitest" />
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Writes sw.js with the list of built files, so the whole app is available offline. */
function offline(): Plugin {
  return {
    name: 'offline',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const template = readFileSync('src/sw.js', 'utf8');
      const built = Object.keys(bundle).filter((f) => f.startsWith('assets/')).sort();
      const files = ['./', 'favicon.svg', 'manifest.webmanifest', ...built];
      const hash = createHash('sha256').update(template);
      ['index.html', 'public/favicon.svg', 'public/manifest.webmanifest'].forEach((f) => hash.update(readFileSync(f)));
      const source = template
        .replace('__VERSION__', hash.update(files.join()).digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(files));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

// Relative base + HashRouter means the build works on any GitHub Pages path
// (user.github.io/<repo>/) and on a custom domain, with no 404.html tricks.
export default defineConfig({
  base: './',
  plugins: [react(), offline()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          map: ['leaflet', 'react-leaflet'],
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
