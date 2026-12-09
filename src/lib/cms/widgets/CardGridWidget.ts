import type { ObjectField } from '@sveltia/cms';

export const cardGridWidgetField = {
	name: 'card-grid',
	label: 'Card Grid',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'card-grid'
		},
		{
			name: 'cards',
			label: 'Cards',
			label_singular: 'Card',
			widget: 'list',
			collapsed: 'auto',
			min: 1,
			fields: [
				{
					name: 'image',
					label: 'Image',
					widget: 'image',
					choose_url: false,
					required: false
				},
				{
					name: 'content',
					label: 'Content',
					widget: 'richtext'
				},
				{
					name: 'link',
					label: 'Link',
					required: false
				},
				{
					name: 'icon',
					label: 'Icon',
					required: false,
					widget: 'object',
					fields: [
						{
							name: 'name',
							label: 'Icon Name',
							widget: 'select',
							options: ['power', 'water', 'toilet', 'waste']
						},
						{
							name: 'position',
							label: 'Icon Position',
							widget: 'select',
							options: ['left']
						},
						{
							name: 'color',
							label: 'Icon Color',
							widget: 'select',
							options: ['amber', 'cyan', 'taupe', 'olive']
						}
					]
				}
			]
		},
		{
			name: 'settings',
			label: 'Card Grid Settings',
			widget: 'object',
			required: false,
			fields: [
				{
					name: 'columns',
					label: 'Number of columns',
					widget: 'number',
					value_type: 'int',
					required: false
				}
			]
		}
	] as const
} satisfies ObjectField;
