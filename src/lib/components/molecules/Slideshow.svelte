<script lang="ts">
	import type { Picture } from 'vite-imagetools';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import { SvelteMap } from 'svelte/reactivity';
	import type { Attachment } from 'svelte/attachments';
	import Image from '#lib/components/atoms/Image.svelte';

	export interface Photo {
		// resolved on the server so the island doesn't ship the media index
		photo: Picture;
		caption?: string;
	}

	interface Props {
		photos: Photo[];
	}

	const { photos }: Props = $props();

	let photosRef: HTMLDivElement | undefined = $state();
	let currentPhoto: HTMLElement | undefined = $state();
	let intersectionRatioMap = new SvelteMap<Element, number>();

	let observer: IntersectionObserver;

	const observe: Attachment = (element) => {
		intersectionRatioMap.set(element, 0);

		observer ||= new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					intersectionRatioMap.set(entry.target, entry.intersectionRatio);

					if (entry.isIntersecting) {
						currentPhoto = entry.target as HTMLElement;
					}
				});
			},
			{
				root: photosRef,
				threshold: Array.from({ length: 11 }, (_, i) => i / 10)
			}
		);

		observer.observe(element);

		return () => {
			observer.unobserve(element);
		};
	};

	function prev() {
		currentPhoto?.previousElementSibling?.scrollIntoView({
			behavior: 'smooth',
			inline: 'center',
			block: 'nearest'
		});
	}

	function next() {
		currentPhoto?.nextElementSibling?.scrollIntoView({
			behavior: 'smooth',
			inline: 'center',
			block: 'nearest'
		});
	}
</script>

<!--
	One markup for both variants: with CSS scroll markers/buttons support the browser draws the
	controls and this component is never hydrated; otherwise it hydrates and renders them itself
	(the controls below only exist on the client, so they are not part of the server HTML).
-->
<div class="slideshow relative" class:single={photos.length < 2}>
	<div
		class="gallery flex snap-x snap-mandatory items-center gap-4 overflow-x-auto overflow-y-hidden rounded-2xl shadow-md"
		bind:this={photosRef}
	>
		{#each photos as photo, index (index)}
			<figure
				{@attach observe}
				class="relative m-0 min-w-full snap-center snap-always overflow-hidden rounded-2xl"
			>
				<Image
					src={photo.photo}
					alt={photo.caption ?? ''}
					loading="lazy"
					class="aspect-3/2 h-full max-w-full object-cover"
				/>
				{#if photo.caption}
					<figcaption
						class="absolute inset-0 top-auto bg-linear-to-t from-black/95 to-black/0 p-4 pt-12 italic"
					>
						{photo.caption}
					</figcaption>
				{/if}
			</figure>
		{/each}
	</div>
	{#if intersectionRatioMap.size > 1}
		<div class="indicators">
			{#each intersectionRatioMap as [target, ratio], index (target)}
				<button
					aria-label="Photo {index + 1}"
					style:--ratio={ratio}
					onclick={() =>
						target.scrollIntoView({
							behavior: 'smooth',
							inline: 'center',
							block: 'nearest'
						})}
				></button>
			{/each}
		</div>
		<button
			class="navigate left-2"
			onclick={prev}
			disabled={photosRef && photosRef.firstElementChild === currentPhoto}
		>
			<ChevronLeft size={48} />
		</button>
		<button
			class="navigate right-2"
			onclick={next}
			disabled={photosRef && photosRef.lastElementChild === currentPhoto}
		>
			<ChevronRight size={48} />
		</button>
	{/if}
</div>

<style>
	.indicators {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem;
	}

	.indicators > button {
		cursor: pointer;
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 100%;
		background: color-mix(in oklab, var(--color-stone-900) 25%, transparent);
	}

	.indicators > button::after {
		content: '';
		display: block;
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 100%;
		background: color-mix(in oklab, var(--color-stone-900) 70%, transparent);
		opacity: var(--ratio);
	}

	figcaption {
		color: var(--color-stonewhite);
	}

	.navigate {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		appearance: none;
		background: none;
		border: none;
		padding: 0;
		margin: 0;
		color: #fff;
		cursor: pointer;
		filter: drop-shadow(var(--color-shadow) 0 0 0.25rem);
	}

	.navigate:disabled {
		opacity: 0.3;
	}

	.slideshow:not(:hover) .navigate {
		display: none;
	}

	.gallery::-webkit-scrollbar {
		display: none;
	}

	@supports (scroll-marker-group: after) {
		.gallery {
			scroll-marker-group: after;
			scrollbar-width: none;

			@media (prefers-reduced-motion: no-preference) {
				scroll-behavior: smooth;
			}
		}

		.gallery::scroll-marker-group {
			display: flex;
			justify-content: center;
			align-items: center;
			gap: 0.5rem;
			height: 2rem;
		}

		/* nothing to navigate with a single photo */
		.single .gallery {
			scroll-marker-group: none;
		}

		.single .gallery::scroll-button(*) {
			display: none;
		}

		figure::scroll-marker {
			content: '';
			width: 0.5rem;
			height: 0.5rem;
			border-radius: 100%;
			background: color-mix(in oklab, var(--color-stone-900) 25%, transparent);
		}

		figure::scroll-marker:target-current {
			background: color-mix(in oklab, var(--color-stone-900) 70%, transparent);
		}

		.gallery::scroll-button(left),
		.gallery::scroll-button(right) {
			position: absolute;
			top: 50%;
			translate: 0 -50%;
			width: 3rem;
			height: 3rem;
			background: none no-repeat center / contain;
			border: 0;
			cursor: pointer;
		}

		.gallery::scroll-button(left) {
			content: '' / 'Previous photo';
			background-image: url('/icons/chevron.svg#left-shadow');
			left: 0.5rem;
		}

		.gallery::scroll-button(right) {
			content: '' / 'Next photo';
			background-image: url('/icons/chevron.svg#right-shadow');
			right: 0.5rem;
		}

		.gallery::scroll-button(*):disabled {
			opacity: 0.3;
		}

		/* arrows only while hovering (after :disabled, equal specificity) */
		.gallery:not(:hover, :focus-within)::scroll-button(*) {
			opacity: 0;
		}
	}
</style>
