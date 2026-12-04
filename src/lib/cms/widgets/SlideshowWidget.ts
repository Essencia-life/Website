import type { ObjectField } from '@sveltia/cms';

export const slideshowWidgetField = {
	name: 'slideshow',
	label: 'Slideshow',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'slideshow'
		},
		{
			name: 'pictures',
			label: 'Pictures',
			label_singular: 'Picture',
			widget: 'list',
			min: 2,
			fields: [
				{
					name: 'photo',
					label: 'Photo',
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
