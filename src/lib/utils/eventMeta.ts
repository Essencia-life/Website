import type { Event } from '#lib/server/Events';
import { Media } from '#lib/services/Media';
import { place, siteName } from '#lib/config';

// fixed locale and zone, so the title does not depend on the build machine
const dateFormat = new Intl.DateTimeFormat('en-GB', {
	day: 'numeric',
	month: 'short',
	year: 'numeric',
	timeZone: 'Europe/Lisbon'
});

/** props of the layout for the detail page of an event or retreat */
export function eventMeta(event: Event) {
	const section = event.type === 'retreat' ? 'Retreats' : 'Events';
	const image = Media.getFile(event.cover_image).img.src;

	return {
		title: `${event.title} · ${dateFormat.format(event.start)}`,
		description: event.short_description,
		image,
		type: 'Event' as const,
		breadcrumbs: [
			{ name: 'Home', path: '/' },
			{ name: section, path: `/${section.toLowerCase()}` },
			{ name: event.title, path: `/${section.toLowerCase()}/${event.slug}` }
		],
		extra: {
			startDate: event.start.toISOString(),
			endDate: event.end.toISOString(),
			eventStatus: 'https://schema.org/EventScheduled',
			eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
			location: place,
			organizer: { '@type': 'Organization', name: siteName, url: 'https://essencia.life' },
			// prices are free text in the description, so only the booking link is structured
			...(event.booking_link && { offers: { '@type': 'Offer', url: event.booking_link } })
		}
	};
}
