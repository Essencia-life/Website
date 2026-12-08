/// <reference path="../.astro/types.d.ts" />

declare namespace astroHTML.JSX {
	interface IntrinsicAttributes {
		'client:unsupported'?: string;
	}
}

declare module '*?as=run:0' {
	import type { Picture } from 'vite-imagetools';
	const picture: Picture;
	export default picture;
}

interface Window {
	Tally?: { loadEmbeds(): void };
}

// injected at build time, see astro.config.mjs
declare const __MEDIA_SIZES__: Record<string, number>;
