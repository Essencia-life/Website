<script lang="ts">
	import { defaultSectionField } from '#lib/cms/sections/DefaultSection';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import ContentWidget from '../widgets/ContentWidget.svelte';
	import CardGridWidget from '../widgets/CardGridWidget.svelte';
	import GalleryGridWidget from '../widgets/GalleryGridWidget.svelte';
	import YouTubeVideoWidget from '../widgets/YouTubeVideoWidget.svelte';
	import StepsWidget from '../widgets/StepsWidget.svelte';
	import TallyFormWidget from '../widgets/TallyFormWidget.svelte';
	import ColumnsWidget from '../widgets/ColumnsWidget.svelte';
	import InstagramProfileWidget from '../widgets/InstagramProfileWidget.svelte';
	import SlideshowWidget from '#lib/components/templates/widgets/SlideshowWidget.svelte';
	import PriceTableWidget from '#lib/components/templates/widgets/PriceTableWidget.svelte';
	import GofundmeWidget from '#lib/components/templates/widgets/GofundmeWidget.svelte';
	import DonorboxWidget from '#lib/components/templates/widgets/DonorboxWidget.svelte';
	import MembershipSubscriptions from '#lib/components/templates/widgets/MembershipSubscriptions.svelte';
	import ContactFormWidget from '#lib/components/templates/widgets/ContactFormWidget.svelte';
	import MapWidget from '#lib/components/templates/widgets/MapWidget.svelte';

	interface Props {
		section: InferFieldsObject<typeof defaultSectionField.fields>;
		first: boolean;
		last: boolean;
	}

	const { section, first, last }: Props = $props();

	const cssClass = $derived.by(() => {
		const classes: string[] = [];

		if (section.settings?.textCenter) {
			classes.push('text-center');
		}

		if (section.settings?.variant === 'secondary') {
			classes.push('bg-stone-100');
		} else if (section.settings?.variant === 'dark') {
			classes.push('dark');
		}

		if (section.settings?.spacing) {
			if (section.settings.spacing === 'top') {
				classes.push('pt-16');
			} else if (section.settings?.spacing === 'bottom') {
				classes.push(last ? 'pb-50' : 'pb-16');
			}
		} else {
			classes.push('py-16');

			if (last) {
				classes.push('pb-50');
			}
		}

		return classes.join(' ');
	});
</script>

<section id={section.id} class={cssClass}>
	<div
		class="page-content grid items-center gap-12"
		class:md:grid-cols-2={section.settings?.layout?.startsWith('column')}
	>
		{#each section.widget as widget, index (index)}
			<div class:text-center={widget.settings?.textCenter}>
				{#if widget.type === contentWidgetField.name}
					<ContentWidget {widget} {first} />
				{:else if widget.type === cardGridWidgetField.name}
					<CardGridWidget {widget} />
				{:else if widget.type === galleryGridWidgetField.name}
					<GalleryGridWidget {widget} />
				{:else if widget.type === columnsWidgetField.name}
					<ColumnsWidget {widget} />
				{:else if widget.type === stepsWidgetField.name}
					<StepsWidget {widget} />
				{:else if widget.type === youtubeVideoWidgetField.name}
					<YouTubeVideoWidget {widget} />
				{:else if widget.type === instagramProfileWidgetField.name}
					<InstagramProfileWidget {widget} />
				{:else if widget.type === tallyFormWidgetField.name}
					<TallyFormWidget {widget} />
				{:else if widget.type === slideshowWidgetField.name}
					<SlideshowWidget {widget} />
				{:else if widget.type === priceTableWidgetField.name}
					<PriceTableWidget {widget} />
				{:else if widget.type === gofundmeWidgetField.name}
					<GofundmeWidget {widget} />
				{:else if widget.type === donorboxWidgetField.name}
					<DonorboxWidget {widget} />
				{:else if widget.type === membershipSubscriptionsWidgetField.name}
					<MembershipSubscriptions {widget} />
				{:else if widget.type === contactFormWidgetField.name}
					<ContactFormWidget {widget} />
				{:else if widget.type === mapWidgetField.name}
					<MapWidget {widget} />
				{/if}
			</div>
		{/each}
	</div>
</section>

<style>
	.dark {
		color-scheme: dark;
		background: var(--color-forest);
		color: var(--color-stonewhite);
	}

	.dark :global(h2),
	.dark :global(h3),
	.dark :global(h4),
	.dark :global(h5) {
		color: var(--color-amber-300);
	}
</style>
