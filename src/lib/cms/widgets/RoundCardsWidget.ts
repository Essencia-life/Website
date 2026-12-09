import type { ObjectField } from '@sveltia/cms';

export const roundCardsWidgetField = {
	name: 'round-cards',
	label: 'Round Cards',
	widget: 'object',
	hint: 'Cards with a round photo, headline and short description',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'round-cards'
		},
		{
			name: 'cards',
			label: 'Cards',
			label_singular: 'Card',
			widget: 'list',
			collapsed: 'auto',
			summary: '{{headline}}',
			min: 1,
			fields: [
				{ name: 'photo', label: 'Photo', widget: 'image', choose_url: false },
				{ name: 'headline', label: 'Headline' },
				{ name: 'description', label: 'Description', widget: 'text' },
				{ name: 'link', label: 'Link', hint: 'Used for the photo and the button', required: false },
				{ name: 'button', label: 'Button label', required: false }
			] as const
		}
	] as const
} satisfies ObjectField;
