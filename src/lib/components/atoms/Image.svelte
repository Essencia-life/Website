<script lang="ts">
	import type { HTMLImgAttributes } from 'svelte/elements';
	import type { Picture } from 'vite-imagetools';
	import { dev } from '$app/environment';
	import { getContext } from 'svelte';

	interface Props extends Omit<HTMLImgAttributes, 'src'> {
		src: Picture;
		widths?: string | number[];
		quality?: number;
		preload?: boolean;
	}

	function lqipToBackground(lqip) {
		return lqip[0] === '#' ? lqip : `url(data:image/webp;base64,${lqip}) no-repeat center/cover`
	}

	function srcsetVercel(src: string, widths: string | number[] = [], quality = 100) {
		let isCmsPreview = false;
		try {
			isCmsPreview = getContext<boolean>('CmsPreview') ?? false;
		} catch {
			// rendered outside a Svelte component tree
		}

		if (typeof widths === 'string') {
			widths = widths
				.replaceAll(' ')
				.split(',')
				.map((x) => +x) as number[];
		}

		// blob:, data: and remote URLs (CMS preview uploads) can't go through the Vercel image optimizer
		if (!src.startsWith('/')) return undefined;

		return widths
			.slice()
			.sort((a, b) => a - b)
			.map((width) => {
				let vercelUrl = `/_vercel/image?url=${encodeURIComponent(src.startsWith('/') ? src : new URL(src).pathname)}&w=${width}&q=${quality}`;
				if (dev || isCmsPreview) vercelUrl = `${src}#${vercelUrl}`;
				return `${vercelUrl} ${width}w`;
			})
			.join(', ')
	}

	const {
		src,
		widths = [480, 768, 1024, 1920, 2560, 3840],
		width,
		height,
		preload,
		quality = 85,
		sizes = '(width >= 40rem) 50vw, 100vw',
		...restProps
	}: Props = $props();

	const { img } = $derived(src);

	const srcset = $derived(img?.src && srcsetVercel(img.src, widths, quality));
	const background = $derived(img?.lqip && lqipToBackground(img.lqip));
</script>

<svelte:head>
	{#if preload}
		<link as="image" rel="preload" fetchpriority="high" imagesizes={sizes} imagesrcset={srcset} />
	{/if}
</svelte:head>

<img
	width={width || img?.w}
	height={height || img?.h}
	style:background={background}
	{...restProps}
	{srcset}
	{sizes}
	src={img?.src ?? src}
/>