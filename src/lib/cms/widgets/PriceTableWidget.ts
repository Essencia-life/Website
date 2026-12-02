import type { ObjectField } from '@sveltia/cms';

export const priceTableWidgetField = {
	name: 'price-table',
	label: 'Price Table',
	widget: 'object',
	summary: '{{headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'price-table'
		},
		{
			name: 'priceGroups',
			label: 'Price Groups',
			label_singular: 'Price Group',
			widget: 'list',
			min: 1,
			max: 2,
			fields: [
				{
					name: 'headline',
					label: 'Headline',
				},
				{
					name: 'prices',
					label: 'Prices',
					label_singular: 'Price',
					widget: 'list',
					min: 1,
					fields: [
						{
							name: 'label',
							label: 'Label',
						},
						{
							name: 'price',
							label: 'Price',
						},
					]
				}
			]
		},
		{
			name: 'subtext',
			label: 'Subtext',
			required: false
		},
		{
			name: 'button',
			label: 'Button',
			widget: 'object',
			fields: [
				{
					name: 'label',
					label: 'Label'
				},
				{
					name: 'link',
					label: 'Link'
				}
			]
		}
	] as const
} satisfies ObjectField;
