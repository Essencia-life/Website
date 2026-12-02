<script lang="ts">
	import { pageCollection } from '#lib/cms/Page';
	import type { InferCollectionType } from '#lib/types/cms-types';
	import HeroSection from './sections/HeroSection.svelte';
	import SEO from '#lib/components/atoms/SEO.svelte';
	import { Media } from '#lib/services/Media';
	import DefaultSection from './sections/DefaultSection.svelte';
	import PeopleSection from './sections/PeopleSection.svelte';
	import FactsSection from './sections/FactsSection.svelte';
	import JoinUsColumnsSection from './sections/JoinUsColumnsSection.svelte';
	import HealingOffersSection from '#lib/components/templates/sections/HealingOffersSection.svelte';

	interface Props {
		page: InferCollectionType<typeof pageCollection>;
	}

	const { page }: Props = $props();
</script>

<SEO
	schema={{
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: page.meta.title,
		description: page.meta.description,
		image: page.meta.cover && Media.getFile(page.meta.cover).img.src
		// url: `https://${page.data.VERCEL_PROJECT_PRODUCTION_URL}${page.url.pathname}` // TODO
	}}
/>

{#each page.sections as section, index (index)}
	{@const props = { section, first: index === 0, last: index === page.sections.length - 1 }}

	{#if section.type === heroSectionField.name}
		<HeroSection {...props} />
	{:else if section.type === defaultSectionField.name}
		<DefaultSection {...props} />
	{:else if section.type === peopleSectionField.name}
		<PeopleSection {...props} />
	{:else if section.type === factsSectionField.name}
		<FactsSection {...props} />
	{:else if section.type === joinUsColumnsSectionField.name}
		<JoinUsColumnsSection {...props} />
	{:else if section.type === healingOffersSectionField.name}
		<HealingOffersSection {...props} />
	{/if}
{/each}
