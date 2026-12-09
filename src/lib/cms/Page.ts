import type { Collection } from '@sveltia/cms';
import { heroSectionField } from './sections/HeroSection';
import { defaultSectionField } from './sections/DefaultSection';
import { peopleSectionField } from './sections/PeopleSection';
import { factsSectionField } from './sections/FactsSection';
import { joinUsColumnsSectionField } from './sections/JoinUsColumnsSection';
import { heroVideoSectionField } from './sections/HeroVideoSection';
import { communityDaySectionField } from './sections/CommunityDaySection';
import { healingOffersSectionField } from './sections/HealingOffersSection';
import { eventsListSectionField } from './sections/EventsListSection';
import { pastEventsSectionField } from './sections/PastEventsSection';
import { hostingSectionField } from './sections/HostingSection';

export const pageCollection = {
	name: 'pages',
	label: 'Pages',
	label_singular: 'Page',
	format: 'json',
	icon: 'description',
	identifier_field: 'meta.title',
	slug: '{{fields._slug}}',
	create: true,
	folder: 'src/lib/content/pages',
	nested: {
		depth: 2,
		summary: '{{meta.title}}',
		subfolders: false
	},
	meta: {
		path: {}
	},
	fields: [
		{
			name: 'meta',
			label: 'Meta data',
			widget: 'object',
			collapsed: 'auto',
			fields: [
				{ name: 'title', label: 'Page Title' },
				{
					name: 'description',
					label: 'Page description',
					hint: 'Relevant for SEO & social media sharing'
				},
				{
					name: 'cover',
					label: 'Page cover',
					widget: 'image',
					hint: 'Relevant for social media sharing',
					required: false,
					choose_url: false
				},
				{
					name: 'noindex',
					label: 'No index',
					widget: 'boolean',
					hint: 'This page should not be indexed by search engine crawlers/robots',
					required: false,
					default: false
				}
			] as const
		},
		{
			name: 'sections',
			label: 'Page Sections',
			label_singular: 'Section',
			widget: 'list',
			collapsed: true,
			required: false,
			types: [
				heroSectionField,
				defaultSectionField,
				peopleSectionField,
				factsSectionField,
				joinUsColumnsSectionField,
				healingOffersSectionField,
				heroVideoSectionField,
				communityDaySectionField,
				eventsListSectionField,
				pastEventsSectionField,
				hostingSectionField
			] as const
		}
	] as const
} satisfies Collection;
