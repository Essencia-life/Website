import type { ObjectField } from '@sveltia/cms';

export const contactFormWidgetField = {
	name: 'contactForm',
	label: 'Contact Form',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'contactForm'
		},
		{
			name: 'image',
			label: 'Image',
			widget: 'image'
		},
		{
			name: 'caption',
			label: 'Caption',
			widget: 'string'
		},
		{
			name: 'successMessage',
			label: 'Success message',
			widget: 'richtext'
		},
		{
			name: 'errorMessage',
			label: 'Error message',
			widget: 'richtext'
		},
	] as const
} satisfies ObjectField;
