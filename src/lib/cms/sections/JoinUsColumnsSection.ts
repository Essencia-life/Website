import type { ObjectField } from '@sveltia/cms';

export const joinUsColumnsSectionField = {
	name: 'join-us-columns',
	label: 'Join Us Columns Section',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'join-us-columns'
		},
		{
			name: 'columns',
			label: 'Columns',
			label_singular: 'Column',
			widget: 'list',
			min: 3,
			max: 3,
			fields: [
				{
					name: 'image',
					label: 'Image',
					widget: 'image'
				},
				{
					name: 'supline',
					label: 'Supline'
				},
				{
					name: 'headline',
					label: 'Headline'
				},
				{
					name: 'description',
					label: 'Description'
				},
				{
					name: 'tags',
					label: 'tags'
				},
				{
					name: 'button',
					label: 'CTA Button',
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
			]
		}
	] as const
} satisfies ObjectField;
