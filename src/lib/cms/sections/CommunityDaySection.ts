import type { ObjectField } from '@sveltia/cms';

export const communityDaySectionField = {
	name: 'community-day',
	label: 'Community Day Section',
	widget: 'object',
	summary: '{{headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'community-day'
		},
		{
			name: 'id',
			label: 'Section ID',
			hint: 'Relevant as scroll target',
			required: false
		},
		{ name: 'headline', label: 'Headline' },
		{ name: 'content', label: 'Content', widget: 'richtext' },
		{
			name: 'photos',
			label: 'Photos',
			label_singular: 'Photo',
			widget: 'list',
			min: 2,
			max: 2,
			field: { name: 'photo', label: 'Photo', widget: 'image', choose_url: false }
		},
		{
			name: 'button',
			label: 'Button',
			widget: 'object',
			required: false,
			fields: [
				{ name: 'label', label: 'Label' },
				{ name: 'link', label: 'Link' }
			] as const
		}
	] as const
} satisfies ObjectField;
