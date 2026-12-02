import type { ObjectField } from '@sveltia/cms';

export const membershipSubscriptionsWidgetField = {
	name: 'membership-subscriptions',
	label: 'Membership Subscriptions',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'membership-subscriptions'
		},
		{
			name: 'subscriptions',
			label: 'Subscriptions',
			label_singular: 'Subscription',
			widget: 'list',
			collapsed: 'auto',
			min: 3,
			max: 3,
			fields: [
				{
					name: 'title',
					label: 'Title'
				},
				{
					name: 'price',
					label: 'Price per Month',
					widget: 'number',
					value_type: 'float'
				},
				{
					name: 'benefits',
					label: 'Benefits',
					widget: 'list',
					root: true,
					field: {
						name: 'benefit',
						label: 'Benefit'
					}
				},
				{
					name: 'button',
					label: 'Button',
					widget: 'object',
					fields: [
						{
							name: 'label',
							label: 'Label',
						},
						{
							name: 'link',
							label: 'Link',
						}
					]
				}
			]
		},
	] as const
} satisfies ObjectField;
