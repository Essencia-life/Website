import type { ObjectField } from '@sveltia/cms';

export const heroSectionField = {
	name: 'hero',
	label: 'Hero Section',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'hero'
		},
		{
			name: 'supline',
			label: 'Superline',
			hint: 'Is part of the headline but displayed above',
		},
		{
			name: 'headline',
			label: 'Headline'
		},
		{
			name: 'content',
			label: 'Content',
			widget: 'richtext'
		},
		{
			name: 'backgroundImage',
			label: 'Background image',
			hint: 'Choose horizontal image. It will be stretched to cover to whole section and display behind an overlay',
			widget: 'image',
			choose_url: false,
			required: false,
		},
		{
			name: 'button',
			label: 'CTA button',
			widget: 'object',
			required: false,
			fields: [
				{
					name: 'label',
					label: 'Label'
				},
				{
					name: 'link',
					label: 'Link'
				}
			] as const
		}
	] as const
} satisfies ObjectField;
