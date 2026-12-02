import type { CollectionFile } from '@sveltia/cms';

export const peopleCmsConfig: CollectionFile = {
	name: 'people',
	label: 'People of Essência',
	icon: 'location_home',
	file: 'src/lib/content/people.json',
	editor: { preview: false },
	fields: [
		{
			name: 'people',
			label: 'People',
			label_singular: 'Person',
			widget: 'list',
			collapsed: 'auto',
			fields: [
				{
					name: 'id',
					widget: 'compute',
					value: '{{uuid_short}}',
				},
				{
					name: 'name',
					label: 'Name'
				},
				{
					name: 'role',
					label: 'Main Role'
				},
				{
					name: 'status',
					label: 'Status',
					widget: 'select',
					options: ['Resident', 'Long-term volunteer']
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
					name: 'talents',
					label: 'Talents & Gifts',
					label_singular: 'Talent or Gift',
					widget: 'list',
					min: 1,
					max: 3,
					field: {
						name: 'talent',
						label: 'Talent or Gift'
					}
				},
				{
					name: 'video',
					label: 'Video',
					widget: 'file',
					// TODO cloudinary media library?
					accept: 'video/webm',
					required: false,
					choose_url: false,
				},
				{
					name: 'showHealingOffers',
					label: 'Show healing offers (if available)',
					widget: 'boolean',
					required: false,
					default: false,
				},
			]
		}
	]
};
