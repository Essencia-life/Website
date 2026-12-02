import type { ObjectField } from '@sveltia/cms';

export const galleryGridWidgetField = {
	name: 'gallery-grid',
	label: 'Gallery Grid',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'gallery-grid'
		},
		{
			name: 'pictures',
			label: 'Pictures',
			label_singular: 'Picture',
			widget: 'list',
			min: 5,
			max: 5,
			fields: [
				{
					name: 'image',
					label: 'Image',
					widget: 'image',
					choose_url: false
				},
				{
					name: 'caption',
					label: 'Caption'
				}
			]
		}
	] as const
} satisfies ObjectField;
