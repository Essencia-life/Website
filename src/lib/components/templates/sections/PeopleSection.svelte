<script lang="ts">
	import People from '#lib/components/templates/People.svelte';

	interface Props {
		last: boolean;
	}

	const { last }: Props = $props();
</script>

<section class="py-16" class:pb-50={last}>
	<div class="page-content">
		<People />
	</div>
</section>