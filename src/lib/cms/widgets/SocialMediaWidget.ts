import type { ObjectField } from '@sveltia/cms';

export const socialMediaWidgetField = {
	name: 'social-media',
	label: 'Social Media',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'social-media'
		},
		{
			name: 'platforms',
			label: 'Platforms',
			hint: 'Links and descriptions are maintained in "Social Media Platforms"',
			widget: 'select',
			multiple: true,
			min: 1,
			options: ['instagram', 'telegram', 'youtube', 'facebook']
		}
	] as const
} satisfies ObjectField;
