import type { ObjectField } from '@sveltia/cms';

export const factsSectionField = {
	name: 'facts-section',
	label: 'Facts Section',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'facts-section'
		},
		{
			name: 'facts',
			label: 'Facts',
			label_singular: 'Fact',
			widget: 'list',
			min: 2,
			fields: [
				{
					name: 'title',
					label: 'Title',
				},
				{
					name: 'suffix',
					label: 'Suffix',
					required: false
				},
				{
					name: 'subtitle',
					label: 'Subtitle'
				}
			]
		},
		{
			name: 'content',
			label: 'Content',
			widget: 'richtext'
		}
	] as const
} satisfies ObjectField;
