import type { CollectionFile, Field } from '@sveltia/cms';

const labelAndLinkFields: Field[] = [
	{ name: 'label', label: 'Label' },
	{
		name: 'link',
		label: 'Link',
		widget: 'relation',
		collection: 'pages',
		value_field: '/{{slug}}',
	}
];

export const headerCmsConfig: CollectionFile = {
	name: 'header',
	label: 'Page Header',
	icon: 'page_header',
	file: 'src/lib/content/header.json',
	editor: { preview: false },
	fields: [
		{
			name: 'navigation',
			label: 'Navigation Items',
			label_singular: 'Item',
			widget: 'list',
			fields: [
				...labelAndLinkFields,
				{
					name: 'children',
					label: 'Submenu Items',
					label_singular: 'Item',
					widget: 'list',
					required: false,
					fields: [...labelAndLinkFields]
				}
			]
		}
	]
};
