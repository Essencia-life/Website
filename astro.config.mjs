// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { imagetools } from './vite/plugins/imagetools.js';

export default defineConfig({
	// inline all CSS: no render-blocking stylesheet requests (about 14 KB gzip more HTML per page, not cached across pages)
	build: { inlineStylesheets: 'always' },
	// pages are separate documents, links are prefetched on hover/touch by a small inline script in Base.astro
	redirects: {
		'/about-3': '/eco-village',
		'/kidstemple': '/eco-village/kids-temple',
		'/joinus': '/join-us',
		'/eco-village/join': '/join-us',
		'/journeys': '/heal',
		'/healing-center': '/heal',
		'/workshops': '/events',
		'/the-art-of-touch': '/events/2025-10-27-the-art-of-touch',
		'/copy-of-retreats': '/retreats',
		'/theembodiedvoice2026': '/retreats/2026-03-05-the-embodied-voice',
		'/autumn-yoga-retreat-with-ehud': '/retreats/2025-10-31-autum-yoga-retreat',
		'/the-embodied-woman-retreat': '/retreats/2025-10-07-the-embodied-woman-retreat',
		'/general-7': '/retreats/2025-09-06-harvest-of-the-heart'
	},
	// canonical URLs and the GoFundMe UTM host come from here
	site: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined,
	integrations: [
		svelte(),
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
		// pages that depend on the current date are rendered on demand and cached for an hour; everything dynamic below is excluded
		isr: {
			expiration: 60 * 60,
			bypassToken: process.env.BYPASS_TOKEN,
			exclude: [/^\/contact/, /^\/admin/, /^\/altcha/, /^\/_actions/]
		},
		imagesConfig: {
			sizes: [480, 768, 1024, 1920, 2560, 3840],
			formats: ['image/avif', 'image/webp'],
			minimumCacheTTL: 7 * 24 * 60 * 60,
			domains: process.env.VERCEL_PROJECT_PRODUCTION_URL ? [process.env.VERCEL_PROJECT_PRODUCTION_URL] : []
		}
	}),
	vite: {
		plugins: [tailwindcss(), imagetools()],
		ssr: { noExternal: ['rrule'] },
		environments: { prerender: { resolve: { noExternal: ['rrule'] } } }
	}
});
