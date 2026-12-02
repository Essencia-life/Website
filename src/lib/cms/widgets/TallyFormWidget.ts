import type { ObjectField } from '@sveltia/cms';

export const tallyFormWidgetField = {
	name: 'tally-form',
	label: 'Tally Form',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'tally-form'
		},
		{
			name: 'id',
			label: 'Form ID'
		},
		{
			name: 'title',
			label: 'Title'
		}
	] as const
} satisfies ObjectField;
