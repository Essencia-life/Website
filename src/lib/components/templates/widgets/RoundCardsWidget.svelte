<script lang="ts">
	import { roundCardsWidgetField } from '#lib/cms/widgets/RoundCardsWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import { Media } from '#lib/services/Media';
	import Image from '#lib/components/atoms/Image.svelte';

	interface Props {
		widget: InferFieldsObject<typeof roundCardsWidgetField.fields>;
	}

	const { widget }: Props = $props();
</script>

<!-- one fixed-width column per card; scrolls and snaps sideways when they do not fit (safe: stays scrollable from the first card) -->
<div
	class="my-12 grid snap-x snap-mandatory [scrollbar-width:none] grid-cols-[repeat(var(--cards),min(calc(300px-2rem),80vw))] justify-center-safe gap-[max(2rem,5vw)] overflow-x-auto overflow-y-hidden max-[799px]:-mx-4 max-[799px]:px-[calc(15vw+1rem)] [&::-webkit-scrollbar]:hidden"
	style:--cards={widget.cards.length}
>
	{#each widget.cards as card (card)}
		<div class="flex snap-center snap-always flex-col items-center gap-3">
			{#snippet photo()}
				<Image
					src={Media.getFile(card.photo)}
					alt=""
					loading="lazy"
					class="aspect-square h-auto w-full rounded-full object-cover"
					sizes="(max-width: 335px) 80vw, 268px"
				/>
			{/snippet}
			{#if card.link}
				<!-- the photo has no text, so the link is named after the card; w-full keeps all photos the same size -->
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href={card.link} class="no-link w-full" aria-label={card.headline}>
					{@render photo()}
				</a>
			{:else}
				<div class="w-full">{@render photo()}</div>
			{/if}
			<h3 class="m-0!">{card.headline}</h3>
			<p class="px-2 text-justify">
				{card.description}
			</p>
			{#if card.link && card.button}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href={card.link} class="button button-primary mt-auto">
					{card.button}
				</a>
			{/if}
		</div>
	{/each}
</div>
