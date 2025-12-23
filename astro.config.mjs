import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
    integrations: [tailwind()],
    site: 'https://example.com', // Placeholder, will be replaced by GitHub Pages URL
    base: '/', // Change this if deploying to a subpath like /repo-name/
});
