import type { ObjectField } from '@sveltia/cms';

export const eventsCarouselWidgetField = {
	name: 'events-carousel',
	label: 'Events Carousel',
	widget: 'object',
	hint: 'Shows the upcoming events and retreats',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'events-carousel'
		},
		{
			name: 'button',
			label: 'Button below the carousel',
			widget: 'object',
			required: false,
			fields: [
				{ name: 'label', label: 'Label' },
				{ name: 'link', label: 'Link' }
			] as const
		}
	] as const
} satisfies ObjectField;
