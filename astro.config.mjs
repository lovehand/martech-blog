// @ts-check
import { defineConfig } from 'astro/config';
import visualEditor from '@opacedev/astro-visual-editor';
import localEditor from './scripts/local-editor.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://martech.blog',
  integrations: [visualEditor()],
  vite: { plugins: [localEditor()] },
  server: {
    headers: {
      'Strict-Transport-Security': 'max-age=604800'
    }
  }
});
