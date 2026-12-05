import { defineConfig } from 'astro/config';
import koLinebreak from './integrations/ko-linebreak.mjs';
import ctaCheck from './integrations/cta-check.mjs';

const gvBuildId = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', '-').replace(':', '');

export default defineConfig({
  site: 'https://data-ganeum.com',
  vite: { define: { 'import.meta.env.PUBLIC_GV_BUILD_ID': JSON.stringify(gvBuildId) } },
  integrations: [koLinebreak(), ctaCheck()],
  markdown: {
    shikiConfig: { theme: 'css-variables' },
  },
});
