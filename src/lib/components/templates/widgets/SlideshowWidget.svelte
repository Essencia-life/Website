<script lang="ts">
	import { slideshowWidgetField } from '#lib/cms/widgets/SlideshowWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import Slideshow from '#lib/components/molecules/Slideshow.svelte';
	import { Media } from '#lib/services/Media';

	interface Props {
		widget: InferFieldsObject<typeof slideshowWidgetField.fields>;
	}

	const { widget }: Props = $props();
</script>

<Slideshow
	photos={widget.pictures.map(({ photo, caption }) => ({ photo: Media.getFile(photo), caption }))}
	classes={{
		gallery: 'rounded-2xl shadow-md',
		figure: 'rounded-2xl',
		caption: 'italic',
		image: 'aspect-3/2'
	}}
/>
