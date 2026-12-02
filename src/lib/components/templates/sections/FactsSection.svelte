<script lang="ts">
	import { factsSectionField } from '#lib/cms/sections/FactsSection';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import Markdown from '#lib/components/molecules/Markdown.svelte';

	interface Props {
		section: InferFieldsObject<typeof factsSectionField.fields>;
	}

	const { section }: Props = $props();
</script>

<section class="dark py-8">
	<div class="page-content">
		<ul
			class="mb-8 flex flex-wrap gap-8 *:not-last:border-white/50 *:not-last:pr-8 md:*:not-last:border-r"
		>
			{#each section.facts as fact (fact)}
				<li>
					<b class="mb-1 block font-serif text-3xl leading-none font-bold">
						{fact.title}{#if fact.suffix}<span
								class="text-base">{fact.suffix}</span
							>{/if}
					</b>
					<i class="text-sm">{fact.subtitle}</i>
				</li>
			{/each}
		</ul>

		<Markdown content={section.content} />
	</div>
</section>

<style>
	.dark {
		color-scheme: dark;
		background: var(--color-forest);
		color: var(--color-stonewhite);
	}
</style>
