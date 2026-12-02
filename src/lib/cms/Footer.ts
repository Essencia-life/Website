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

export const footerCmsConfig: CollectionFile = {
	name: 'footer',
	label: 'Page Footer',
	icon: 'page_footer',
	file: 'src/lib/content/footer.json',
	editor: { preview: false },
	fields: [
		{
			name: 'cta',
			label: 'CTA Button',
			widget: 'object',
			fields: [...labelAndLinkFields]
		},
		{
			name: 'platforms',
			label: 'Social Media Platforms',
			label_singular: 'Platform',
			widget: 'relation',
			collection: '_singletons',
			file: 'social_media',
			value_field: '{{platforms.*.name}}',
			display_fields: ['platforms.*.label'],
			multiple: true
		},
		{
			name: 'links',
			label: 'Footer Links',
			label_singular: 'Group',
			widget: 'list',
			min: 3,
			max: 3,
			field: {
				name: 'group',
				label: 'Link',
				widget: 'list',
				required: false,
				root: true,
				fields: [...labelAndLinkFields]
			}
		}
	]
};
