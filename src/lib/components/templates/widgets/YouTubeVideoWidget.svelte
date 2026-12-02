<script lang="ts">
	import { youtubeVideoWidgetField } from '#lib/cms/widgets/YouTubeVideoWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import YouTube from '#lib/components/organisms/YouTube.svelte';

	interface Props {
		widget: InferFieldsObject<typeof youtubeVideoWidgetField.fields>;
	}

	const { widget }: Props = $props();
</script>

<YouTube
	id={widget.id}
	title={widget.title}
	class="mx-auto mt-16 mb-12 w-full rounded-xl bg-gray-300 shadow-xl/40 max-md:min-h-[50vw] aspect-video"
	loading="lazy"
/>
