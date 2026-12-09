import type { ObjectField } from '@sveltia/cms';

export const pastEventsSectionField = {
	name: 'past-events',
	label: 'Past Events Section',
	widget: 'object',
	hint: 'The past events and retreats',
	summary: '{{headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'past-events'
		},
		{ name: 'headline', label: 'Headline' }
	] as const
} satisfies ObjectField;
