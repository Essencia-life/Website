import type { InferCollectionType } from '#lib/types/cms-types';
import { getCollection, getEntry } from 'astro:content';
import { eventCollection } from '#lib/cms/Event';
import { transformEvent } from '#lib/utils/eventTransform';

type EventRaw = InferCollectionType<typeof eventCollection>;

export interface Event extends Omit<EventRaw, 'type' | 'start' | 'end' | 'recurrence'> {
	slug: string;
	type: 'event' | 'retreat';
	start: Date;
	end: Date;
	frequency?: string;
}

const byDateIncrementing = (a: Event, b: Event) => a.start.getTime() - b.start.getTime();
const byDateDescending = (a: Event, b: Event) => b.start.getTime() - a.start.getTime();

// the collection validates the files against the CMS schema; "next occurrence" depends on now, so it is computed per call
const all = async () => (await getCollection('events')).map((entry) => transformEvent([entry.id, entry.data as EventRaw]));

const isUpcoming = (event: Event) => (event.type === 'event' ? event.end : event.start).getTime() > Date.now();

export class Events {
	public static async getUpcomingEvents() {
		return (await Events.getAllUpcoming()).filter((it) => it.type === 'event');
	}

	public static async getUpcomingRetreats() {
		return (await Events.getAllUpcoming()).filter((it) => it.type === 'retreat');
	}

	public static async getAllUpcoming() {
		return (await all()).filter(isUpcoming).sort(byDateIncrementing);
	}

	public static async getPastEvents() {
		return (await Events.getAllPast()).filter((it) => it.type === 'event');
	}

	public static async getPastRetreats() {
		return (await Events.getAllPast()).filter((it) => it.type === 'retreat');
	}

	public static async getAllPast() {
		return (await all()).filter((event) => !isUpcoming(event)).sort(byDateDescending);
	}

	public static async getEvent(slug: string) {
		const entry = await getEntry('events', slug);

		if (!entry) throw new EventNotFound(slug);

		return transformEvent([entry.id, entry.data as EventRaw]);
	}

	public static async getAllEventSlugs() {
		return Events.slugsOfType('event');
	}

	public static async getAllRetreatSlugs() {
		return Events.slugsOfType('retreat');
	}

	private static async slugsOfType(type: string) {
		return (await getCollection('events')).filter((entry) => entry.data.type === type).map((entry) => ({ slug: entry.id }));
	}
}

export class EventNotFound extends Error {
	constructor(slug: string) {
		super(`Event ${slug} not found`);
	}
}
