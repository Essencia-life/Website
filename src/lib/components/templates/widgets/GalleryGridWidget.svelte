<script lang="ts">
	import { galleryGridWidgetField } from '#lib/cms/widgets/GalleryGridWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import { Media } from '#lib/services/Media';
	import Image from '#lib/components/atoms/Image.svelte';

	interface Props {
		widget: InferFieldsObject<typeof galleryGridWidgetField.fields>;
	}

	const { widget }: Props = $props();
</script>

<div class="gallery my-12 grid gap-6 md:grid-cols-3 md:gap-4">
	{#each widget.pictures as picture, index (index)}
		<figure>
			<Image src={Media.getFile(picture.image)} class="max-w-full h-full object-cover {index === 0 ? 'w-full' : 'aspect-3/2'}" />
			<figcaption>{picture.caption}</figcaption>
		</figure>
	{/each}
</div>

<style>
	.gallery figure {
		position: relative;
		margin: 0;
		border-radius: 1rem;
		overflow: hidden;
	}

	.gallery figcaption {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		padding: 2rem 1rem 1rem;
		background: linear-gradient(to top, rgba(0 0 0 / 70%), rgba(0 0 0 / 0));
		color: var(--color-stonewhite);
		font-style: italic;
		font-weight: 400;
	}

	.gallery figure:first-of-type {
		grid-row: span 2;
	}
</style>
