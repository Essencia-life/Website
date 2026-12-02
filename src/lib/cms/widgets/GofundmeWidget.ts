import type { ObjectField } from '@sveltia/cms';

export const gofundmeWidgetField = {
	name: 'gofundme',
	label: 'Gofundme',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'gofundme'
		},
		{
			name: 'projects',
			label: 'Project Links',
			widget: 'list',
			field: {
				name: 'link',
				label: 'Gofundme Link',
			}
		},
	] as const
} satisfies ObjectField;
