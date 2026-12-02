<script lang="ts">
	import { priceTableWidgetField } from '#lib/cms/widgets/PriceTableWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import Markdown from '#lib/components/molecules/Markdown.svelte';
	import Card from '#lib/components/organisms/Card.svelte';

	interface Props {
		widget: InferFieldsObject<typeof priceTableWidgetField.fields>;
	}

	const { widget }: Props = $props();
</script>

<div class="grid md:grid-cols-[repeat(var(--columns),1fr)] gap-4 text-sm mt-4" style:--columns={widget.priceGroups.length}>
	{#each widget.priceGroups as group (group)}
		<Card>
			<h4 class="uppercase mb-2">{group.headline}</h4>
			<table class="w-full">
				{#each group.prices as price (price)}
					<tr>
						<th class="font-normal text-gray-600 dark:text-stone-600 text-left py-1">{price.label}</th>
						<td class="text-right font-semibold py-1">{price.price}</td>
					</tr>
				{/each}
			</table>
		</Card>
	{/each}
</div>
<div class="italic text-xs mt-2 mb-6 text-gray-500 dark:text-stone-500">{widget.subtext}</div>
<a href={widget.button.link} class="button button-primary">{widget.button.label}</a>