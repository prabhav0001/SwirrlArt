// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
	site: 'https://swirrart.com', // Update with your actual domain
	integrations: [tailwind()],
	image: {
		domains: [],
	},
});
