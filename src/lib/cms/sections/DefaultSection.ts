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
import { imageWidgetField } from '../widgets/ImageWidget';
import { eventsCarouselWidgetField } from '../widgets/EventsCarouselWidget';
import { socialMediaWidgetField } from '../widgets/SocialMediaWidget';
import { testimonialsWidgetField } from '../widgets/TestimonialsWidget';
import { roundCardsWidgetField } from '../widgets/RoundCardsWidget';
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
				mapWidgetField,
				imageWidgetField,
				eventsCarouselWidgetField,
				socialMediaWidgetField,
				testimonialsWidgetField,
				roundCardsWidgetField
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
						{ label: 'Column', value: 'column' },
						{ label: 'Split: first widget beside the second (full width)', value: 'split' },
						{ label: 'Split, reversed on desktop', value: 'split-reverse' },
						{ label: 'Banner: a picture of limited height', value: 'banner' },
						{ label: 'Full width: no content container', value: 'full' }
					]
				},
				{
					name: 'splitRatio',
					label: 'Split ratio',
					hint: 'Only for the split layouts: how the width is shared between image and text',
					widget: 'select',
					required: false,
					options: [
						{ label: 'Equal (50/50)', value: null },
						{ label: 'Wider image (60/40)', value: 'image-wide' },
						{ label: 'Wider text (40/60)', value: 'text-wide' }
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
						{ label: 'Bottom only', value: 'bottom' },
						{ label: 'None', value: 'none' }
					]
				},
				{
					name: 'fullHeight',
					label: 'Full height',
					hint: 'At least 90% of the screen height, content centered',
					widget: 'boolean',
					required: false,
					default: false
				}
			]
		}
	] as const
} satisfies ObjectField;
