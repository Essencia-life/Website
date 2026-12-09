import type { ObjectField } from '@sveltia/cms';

export const heroVideoSectionField = {
	name: 'hero-video',
	label: 'Hero Video Section',
	widget: 'object',
	hint: 'Video hero of the home page. Place it first.',
	summary: '{{slogan}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'hero-video'
		},
		{
			name: 'slogan',
			label: 'Slogan',
			widget: 'text'
		}
	] as const
} satisfies ObjectField;
