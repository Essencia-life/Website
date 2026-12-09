import type { ObjectField } from '@sveltia/cms';

export const imageWidgetField = {
	name: 'image',
	label: 'Image',
	widget: 'object',
	summary: '{{alt}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'image'
		},
		{
			name: 'photo',
			label: 'Photo',
			widget: 'image',
			choose_url: false
		},
		{
			name: 'alt',
			label: 'Alternative text',
			hint: 'Leave empty for purely decorative images',
			required: false
		}
	] as const
} satisfies ObjectField;
