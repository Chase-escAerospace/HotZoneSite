import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  // The site used to be HOTZONE only: its old addresses keep working.
  redirects: {
    '/game': '/hotzone/',
    '/changelog': '/hotzone/changelog/',
  },
});
