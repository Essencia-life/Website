import type { ObjectField } from '@sveltia/cms';

export const contentWidgetField = {
	name: 'content',
	label: 'Content',
	widget: 'object',
	summary: '{{headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'content'
		},
		{
			name: 'supline',
			label: 'Supline',
			hint: 'Is part of the headline but displayed above',
			required: false
		},
		{
			name: 'headline',
			label: 'Headline',
			required: false
		},
		{
			name: 'content',
			label: 'Content',
			widget: 'richtext',
			required: false
		},
		{
			name: 'settings',
			label: 'Settings',
			widget: 'object',
			required: false,
			fields: [
				{
					name: 'textCenter',
					label: 'Center text',
					widget: 'boolean',
					required: false
				},
				{
					name: 'listIcons',
					label: 'List Item Icons',
					required: false
				}
			]
		},
		{
			name: 'buttons',
			label: 'Buttons',
			widget: 'list',
			required: false,
			collapsed: true,
			fields: [
				{
					name: 'label',
					label: 'Label'
				},
				{
					name: 'link',
					label: 'Link'
				},
				{
					name: 'variant',
					label: 'Variant',
					widget: 'select',
					required: false,
					options: [
						{ label: 'Default', value: null },
						{ label: 'Primary', value: 'primary' },
						{ label: 'Whatsapp', value: 'whatsapp' }
					]
				}
			]
		},
	] as const
} satisfies ObjectField;
