// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { imagetools } from './vite/plugins/imagetools.js';

const shim = (name) => fileURLToPath(new URL(`./src/astro/shims/${name}.ts`, import.meta.url));

// shortcut: legacy redirects from hooks.server.ts are not ported yet, add them under `redirects` in phase 4
export default defineConfig({
	// canonical URLs and the GoFundMe UTM host come from here
	site: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined,
	integrations: [
		svelte(),
		{
			name: 'client-unsupported',
			hooks: {
				'astro:config:setup': ({ addClientDirective }) =>
					addClientDirective({ name: 'unsupported', entrypoint: './src/astro/client-unsupported.js' })
			}
		}
	],
	adapter: vercel({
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
		environments: { prerender: { resolve: { noExternal: ['rrule'] } } },
		resolve: {
			// shortcut: SvelteKit modules are shimmed so the existing Svelte components render unchanged; drop once they no longer import $app/* or $env/*
			alias: {
				'$app/environment': shim('app-environment'),
				'$app/state': shim('app-state'),
				'$app/navigation': shim('app-navigation'),
				'$app/paths': shim('app-paths'),
				'$app/forms': shim('app-forms'),
				'$env/dynamic/private': shim('env-dynamic-private')
			}
		}
	}
});
