import type { ObjectField } from '@sveltia/cms';
import { contentWidgetField } from '../widgets/ContentWidget';
import { cardGridWidgetField } from '../widgets/CardGridWidget';
import { galleryGridWidgetField } from '../widgets/GalleryGridWidget';
import { youtubeVideoWidgetField } from '../widgets/YouTubeVideoWidget';
import { stepsWidgetField } from '../widgets/StepsWidget';
import { donorboxWidgetField } from '../widgets/DonorboxWidget';
import { gofundmeWidgetField } from '../widgets/GofundmeWidget';
import { tallyFormWidgetField } from '../widgets/TallyFormWidget';
import { columnsWidgetField } from '../widgets/ColumnsWidget';
import { instagramProfileWidgetField } from '../widgets/InstagramProfileWidget';
import { slideshowWidgetField } from '../widgets/SlideshowWidget';
import { priceTableWidgetField } from '../widgets/PriceTableWidget';
import { membershipSubscriptionsWidgetField } from '../widgets/MembershipSubscriptions';
import { contactFormWidgetField } from '../widgets/ContactFormWidget';
import { mapWidgetField } from '../widgets/MapWidget';
export const defaultSectionField = {
	name: 'default-section',
	label: 'Default Section',
	widget: 'object',
	summary: '{{fields.widget.0.headline}}{{fields.widget.1.headline}}',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'default-section'
		},
		{
			name: 'id',
			label: 'Section ID',
			hint: 'Relevant as scroll target',
			required: false
		},
		{
			name: 'widget',
			label: 'Widgets',
			label_singular: 'Widget',
			widget: 'list',
			max: 2,
			required: false,
			collapsed: true,
			types: [
				contentWidgetField,
				cardGridWidgetField,
				galleryGridWidgetField,
				youtubeVideoWidgetField,
				stepsWidgetField,
				tallyFormWidgetField,
				columnsWidgetField,
				instagramProfileWidgetField,
				slideshowWidgetField,
				gofundmeWidgetField,
				priceTableWidgetField,
				donorboxWidgetField,
				membershipSubscriptionsWidgetField,
				contactFormWidgetField,
				mapWidgetField
			]
		},
		{
			name: 'settings',
			label: 'Section Settings',
			widget: 'object',
			required: false,
			collapsed: true,
			fields: [
				{
					name: 'variant',
					label: 'Variant',
					widget: 'select',
					required: false,
					options: [
						{ label: 'Default', value: null },
						{ label: 'Secondary', value: 'secondary' },
						{ label: 'Dark', value: 'dark' }
					]
				},
				{
					name: 'layout',
					label: 'Layout',
					widget: 'select',
					required: false,
					options: [
						{ label: 'Row', value: null },
						{ label: 'Column', value: 'column' }
					]
				},
				{
					name: 'spacing',
					label: 'Spacing',
					widget: 'select',
					required: false,
					options: [
						{ label: 'Default', value: null },
						{ label: 'Top only', value: 'top' },
						{ label: 'Bottom only', value: 'bottom' }
					]
				}
			]
		}
	] as const
} satisfies ObjectField;
