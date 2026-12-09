import type { ObjectField } from '@sveltia/cms';

export const homeHeroSectionField = {
	name: 'home-hero',
	label: 'Home Hero',
	widget: 'object',
	hint: 'Video hero of the home page. Place it first.',
	summary: '{{slogan}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'home-hero'
		},
		{
			name: 'slogan',
			label: 'Slogan',
			widget: 'text'
		}
	] as const
} satisfies ObjectField;
