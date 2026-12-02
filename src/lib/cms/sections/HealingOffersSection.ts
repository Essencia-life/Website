import type { ObjectField } from '@sveltia/cms';

export const healingOffersSectionField = {
	name: 'healing-offers',
	label: 'Healing Offers Section',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'healing-offers'
		},
		{
			name: 'offers',
			label: 'Offers',
			label_singular: 'Offer',
			widget: 'list',
			collapsed: 'auto',
			fields: [
				{
					name: 'title',
					label: 'Title'
				},
				{
					name: 'photo',
					label: 'Photo',
					widget: 'image',
					choose_url: false,
				},
				{
					name: 'description',
					label: 'Description',
					widget: 'text',
				},
				{
					name: 'categoryId',
					label: 'Category',
					widget: 'relation',
					collection: '_singletons',
					file: 'healing-categories',
					value_field: '{{categories.*.id}}',
					display_fields: ['categories.*.label']
				},
				{
					name: 'priceMin',
					label: 'Price (min)',
					widget: 'number',
					value_type: 'int'
				},
				{
					name: 'priceMax',
					label: 'Price (max)',
					widget: 'number',
					value_type: 'int',
					required: false
				},
				{
					name: 'duration',
					label: 'Duration',
					maxlength: 20
				},
				{
					name: 'personIds',
					label: 'Person',
					label_singular: 'Person',
					widget: 'list',
					root: true,
					min: 1,
					field: {
						name: 'personId',
						label: 'Person',
						widget: 'relation',
						collection: '_singletons',
						file: 'people',
						value_field: '{{people.*.id}}',
						display_fields: ['{{people.*.name}}'],
						search_fields: ['{{people.*.name}}'],
						dropdown_threshold: 0,
					}
				},

			]
		}
	] as const
} satisfies ObjectField;
