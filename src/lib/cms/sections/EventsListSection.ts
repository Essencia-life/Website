import type { ObjectField } from '@sveltia/cms';

export const eventsListSectionField = {
	name: 'events-list',
	label: 'Events List Section',
	widget: 'object',
	hint: 'The upcoming events and retreats with the filter (All / Events / Retreats)',
	summary: '{{headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'events-list'
		},
		{
			name: 'supline',
			label: 'Supline',
			hint: 'Is part of the headline but displayed above',
			required: false
		},
		{ name: 'headline', label: 'Headline' }
	] as const
} satisfies ObjectField;
