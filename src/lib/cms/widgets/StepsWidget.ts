import type { ObjectField } from '@sveltia/cms';

export const stepsWidgetField = {
	name: 'steps',
	label: 'Steps',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'steps'
		},
		{
			name: 'steps',
			label: 'Steps',
			widget: 'list',
			min: 3,
			fields: [
				{
					name: 'title',
					label: 'Title'
				},
				{
					name: 'description',
					label: 'Description'
				}
			]
		}
	] as const
} satisfies ObjectField;
