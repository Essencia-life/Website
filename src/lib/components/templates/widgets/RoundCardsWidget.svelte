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

<div class="accommodations">
	{#each widget.cards as card (card)}
		<div>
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
			<h3>{card.headline}</h3>
			<p>
				{card.description}
			</p>
			{#if card.link && card.button}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href={card.link} class="button button-primary">
					{card.button}
				</a>
			{/if}
		</div>
	{/each}
</div>

<style>
	.accommodations {
		display: grid;
		grid-template-columns: repeat(4, min(calc(300px - 2rem), 80vw));
		/* safe: stays scrollable from the first card when it does not fit */
		justify-content: safe center;
		gap: max(2rem, 5vw);
		margin: 3rem auto;
		overflow-y: hidden;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
	}

	.accommodations::-webkit-scrollbar {
		display: none;
	}

	h3 {
		margin: 0;
	}

	@media screen and (width < 800px) {
		.accommodations {
			padding: 0 calc(15vw + 1rem);
			margin-inline: -1rem;
		}
	}

	.accommodations > div {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		scroll-snap-align: center;
		scroll-snap-stop: always;
	}

	.accommodations p {
		padding-inline: 0.5rem;
		text-align: justify;
	}

	.accommodations .button {
		margin-top: auto;
	}
</style>
