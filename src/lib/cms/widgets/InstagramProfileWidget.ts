import type { ObjectField } from '@sveltia/cms';

export const instagramProfileWidgetField = {
	name: 'instagram-profile',
	label: 'Embedded Instagram Profile',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'instagram-profile'
		},
		{
			name: 'link',
			label: 'Instagram Profile Link'
		},
		{
			name: 'title',
			label: 'Title'
		}
	] as const
} satisfies ObjectField;
