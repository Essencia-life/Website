<script lang="ts">
	import { contentWidgetField } from '#lib/cms/widgets/ContentWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import Markdown from '#lib/components/molecules/Markdown.svelte';
	import { type LucideIcon } from '@lucide/svelte';
	import DoorClosed from '@lucide/svelte/icons/door-closed';
	import FlameKindling from '@lucide/svelte/icons/flame-kindling';
	import SunMedium from '@lucide/svelte/icons/sun-medium';
	import Wifi from '@lucide/svelte/icons/wifi';
	import WavesVertical from '@lucide/svelte/icons/waves-vertical';
	import ShowerHead from '@lucide/svelte/icons/shower-head';
	import Houses from '@lucide/svelte/icons/houses';
	import Tent from '@lucide/svelte/icons/tent';
	import Bed from '@lucide/svelte/icons/bed';
	import Van from '@lucide/svelte/icons/van';
	import SunSnow from '@lucide/svelte/icons/sun-snow';
	import SiWhatsapp from '@icons-pack/svelte-simple-icons/icons/SiWhatsapp';

	interface Props {
		widget: InferFieldsObject<typeof contentWidgetField.fields>;
		first: boolean;
	}

	const { widget, first }: Props = $props();

	const iconMap: Record<string, LucideIcon> = {
		room: DoorClosed,
		flame: FlameKindling,
		heating: WavesVertical,
		solar: SunMedium,
		wifi: Wifi,
		shower: ShowerHead,
		houses: Houses,
		tent: Tent,
		bed: Bed,
		van: Van,
		seasons: SunSnow,
	};
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

{#if widget.headline}
	<svelte:element this={first ? 'h2' : 'h3'} class="mb-6">
		{#if widget.supline}
			<sup class="top-0 mb-2 block">{widget.supline}</sup>
		{/if}
		{widget.headline}
	</svelte:element>
{/if}

{#if widget.content}
	{#if widget.settings?.listIcons}
		{@const iconNames = widget.settings?.listIcons.split(',')}
			<Markdown content={widget.content}>
				{#snippet listNode(node, sharedProps)}
					<ul	class="py-4">
						{#each node.children as listItem, index (index)}
							{@const Icon = iconMap[iconNames[index]] ?? DoorClosed}
							<li class="pl-1 flex gap-2 py-1 [&_p]:my-0">
								<Icon size={16} class="shrink-0 mt-1" />
								<Markdown content={listItem} {...sharedProps} />
							</li>
						{/each}
					</ul>
				{/snippet}
			</Markdown>
		{:else}
			<Markdown content={widget.content} />
	{/if}
{/if}

{#if widget.buttons?.length}
	<div class="mt-8 inline-flex flex-wrap gap-4">
		{#each widget.buttons ?? [] as button (button)}
			<a
				href={button.link}
				class="button"
				class:button-primary={button.variant === 'primary'}
				class:border-green-600={button.variant === 'whatsapp'}
				class:text-green-600={button.variant === 'whatsapp'}
			>
				{#if button.variant === 'whatsapp'}
					<SiWhatsapp size={20} />
				{/if}
				{button.label}
			</a>
		{/each}
	</div>
{/if}