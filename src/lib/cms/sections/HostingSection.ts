import type { ObjectField } from '@sveltia/cms';

export const hostingSectionField = {
	name: 'hosting',
	label: 'Hosting Section',
	widget: 'object',
	hint: 'An invitation on a picture. The details unfold below it when the "Learn more" button is used.',
	summary: '{{headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'hosting'
		},
		{
			name: 'image',
			label: 'Background image',
			widget: 'image',
			choose_url: false
		},
		{
			name: 'supline',
			label: 'Supline',
			hint: 'Is part of the headline but displayed above',
			required: false
		},
		{ name: 'headline', label: 'Headline' },
		{ name: 'content', label: 'Content', widget: 'richtext' },
		{
			name: 'button',
			label: 'Button',
			widget: 'object',
			required: false,
			fields: [
				{ name: 'label', label: 'Label' },
				{ name: 'link', label: 'Link' }
			] as const
		},
		{
			name: 'detailsLabel',
			label: 'Label of the "Learn more" button',
			hint: 'Unfolds the details below. Leave empty to hide the button and the details.',
			required: false
		},
		{
			name: 'columns',
			label: 'Details columns',
			label_singular: 'Column',
			widget: 'list',
			collapsed: 'auto',
			required: false,
			summary: '{{headline}}',
			fields: [
				{ name: 'headline', label: 'Headline' },
				{
					name: 'cards',
					label: 'Cards',
					label_singular: 'Card',
					widget: 'list',
					collapsed: 'auto',
					summary: '{{value}}',
					fields: [
						{ name: 'value', label: 'Highlight', hint: 'The big text, e.g. 50€' },
						{ name: 'title', label: 'Title', required: false },
						{ name: 'text', label: 'Text' },
						{
							name: 'link',
							label: 'Link',
							widget: 'object',
							required: false,
							fields: [
								{ name: 'label', label: 'Label' },
								{ name: 'url', label: 'URL' }
							] as const
						}
					] as const
				},
				{
					name: 'note',
					label: 'Note below the cards',
					widget: 'richtext',
					required: false
				}
			] as const
		}
	] as const
} satisfies ObjectField;
