<script lang="ts">
	import { stepsWidgetField } from '#lib/cms/widgets/StepsWidget';
	import type { InferFieldsObject } from '#lib/types/cms-types';
	import StepList from '#lib/components/molecules/StepList.svelte';

	interface Props {
		widget: InferFieldsObject<typeof stepsWidgetField.fields>;
	}

	const { widget }: Props = $props();
</script>

<StepList items={widget.steps} />
