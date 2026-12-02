import type { ObjectField } from '@sveltia/cms';

export const peopleSectionField = {
	name: 'people',
	label: 'People of Essência Section',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'people'
		},
	] as const
} satisfies ObjectField;
