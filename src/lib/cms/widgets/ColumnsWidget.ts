import type { ObjectField } from '@sveltia/cms';

export const columnsWidgetField = {
	name: 'columns',
	label: 'Columns',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'columns'
		},
		{
			name: 'columns',
			label: 'Columns',
			label_singular: 'Column',
			widget: 'list',
			collapsed: 'auto',
			min: 2,
			fields: [
				{
					name: 'content',
					label: 'Content',
					widget: 'richtext'
				}
			]
		},
		{
			name: 'settings',
			label: 'Columns Settings',
			widget: 'object',
			required: false,
			fields: [
				{
					name: 'variant',
					label: 'Variant',
					widget: 'select',
					required: false,
					options: [
						{ label: 'Default', value: null },
						{ label: 'Colored top border', value: 'top-border' }
					]
				},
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
