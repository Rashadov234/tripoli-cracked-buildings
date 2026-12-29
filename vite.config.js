import { copyFile, mkdir } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const LANGUAGES = ['en', 'ar'];

/**
 * Puts a copy of the page at dist/en/index.html and dist/ar/index.html, so /en/ and /ar/
 * are real pages on any static host. The page reads its language from the address.
 */
const languagePages = () => ({
  name: 'language-pages',
  apply: 'build',
  async writeBundle({ dir }) {
    for (const lang of LANGUAGES) {
      await mkdir(`${dir}/${lang}`, { recursive: true });
      await copyFile(`${dir}/index.html`, `${dir}/${lang}/index.html`);
    }
  },
});

export default defineConfig({
  plugins: [react(), languagePages()],
});
