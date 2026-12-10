// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { imagetools } from './vite/plugins/imagetools.js';

// pages flagged "No index" in the CMS stay out of the sitemap, a noindex page in it is a contradicting signal
const pagesDir = 'src/lib/content/pages/';
const noindexPaths = readdirSync(pagesDir, { recursive: true })
	.map(String)
	.filter((file) => file.endsWith('.json'))
	.filter((file) => JSON.parse(readFileSync(pagesDir + file, 'utf8')).meta?.noindex)
	.map((file) => `/${file.slice(0, -'.json'.length)}/`);

export default defineConfig({
	// canonical URLs and the GoFundMe UTM host come from here
	site: process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: undefined,
	integrations: [
		svelte(),
		sitemap({
			// /heal/* filter variants have /heal as canonical
			filter: (page) =>
				!/\/(heal\/.|admin)/.test(page) && !noindexPaths.includes(new URL(page).pathname)
		}),
		{
			name: 'client-unsupported',
			hooks: {
				'astro:config:setup': ({ addClientDirective }) =>
					addClientDirective({ name: 'unsupported', entrypoint: './src/client-unsupported.js' })
			}
		}
	],
	adapter: vercel({
		// the Tally webhook downloads images and talks to GitHub
		maxDuration: 60,
		// pages that depend on the current date are rendered on demand and cached for six hours; everything dynamic below is excluded
		isr: {
			expiration: 6 * 60 * 60,
			bypassToken: process.env.BYPASS_TOKEN,
			exclude: [/^\/_server-islands/, /^\/contact/, /^\/admin/, /^\/altcha/, /^\/_actions/]
		},
		imagesConfig: {
			sizes: [480, 768, 1024, 1200, 1920, 2560, 3840],
			formats: ['image/avif', 'image/webp'],
			minimumCacheTTL: 7 * 24 * 60 * 60,
			domains: process.env.VERCEL_PROJECT_PRODUCTION_URL
				? [process.env.VERCEL_PROJECT_PRODUCTION_URL]
				: []
		}
	}),
	vite: {
		// byte sizes of the public media files, shown next to the hero play button (the server island has no file access)
		define: {
			__MEDIA_SIZES__: JSON.stringify(
				Object.fromEntries(
					readdirSync('public/media').map((name) => [name, statSync(`public/media/${name}`).size])
				)
			)
		},
		plugins: [tailwindcss(), imagetools()],
		ssr: { noExternal: ['rrule'] },
		environments: { prerender: { resolve: { noExternal: ['rrule'] } } }
	}
});
