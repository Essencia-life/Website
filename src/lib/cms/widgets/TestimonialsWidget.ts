import type { ObjectField } from '@sveltia/cms';

export const testimonialsWidgetField = {
	name: 'testimonials',
	label: 'Testimonials',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'testimonials'
		},
		{
			name: 'items',
			label: 'Testimonials',
			label_singular: 'Testimonial',
			widget: 'list',
			collapsed: 'auto',
			summary: '{{cite}} ({{platform}})',
			min: 1,
			fields: [
				{ name: 'quote', label: 'Quote', widget: 'text' },
				{ name: 'cite', label: 'Author' },
				{ name: 'link', label: 'Link to the review' },
				{
					name: 'platform',
					label: 'Platform',
					widget: 'select',
					options: ['Airbnb', 'Google Maps']
				}
			] as const
		}
	] as const
} satisfies ObjectField;
