import type { Event } from '#lib/server/Events';
import { RRule, type Options } from 'rrule';
import type { CollectionOutput } from '#lib/cms/to-zod';
import { eventCollection } from '#lib/cms/Event';

type EventRaw = CollectionOutput<typeof eventCollection>;

const eventTimeZone = 'Europe/Lisbon';

const partsFormat = new Intl.DateTimeFormat('en-US', {
	timeZone: eventTimeZone,
	hourCycle: 'h23',
	year: 'numeric',
	month: 'numeric',
	day: 'numeric',
	hour: 'numeric',
	minute: 'numeric',
	second: 'numeric'
});

function tzOffset(date: Date): number {
	const p = Object.fromEntries(
		partsFormat.formatToParts(date).map((x) => [x.type, Number(x.value)])
	);
	const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
	return asUTC - (date.getTime() - (date.getTime() % 1000));
}

const toFloating = (d: Date) => new Date(d.getTime() + tzOffset(d));

function fromFloating(f: Date): Date {
	const guess = new Date(f.getTime() - tzOffset(f));
	return new Date(f.getTime() - tzOffset(guess)); // zweiter Durchlauf korrigiert DST-Grenzen
}

export function transformEvent([slug, event]: [string, EventRaw]): Event {
	let start = new Date(event.start);
	let end = new Date(event.end);
	let frequency: string | undefined;

	if (event.recurrence) {
		const recurrenceOptions: Record<string, unknown> = Object.fromEntries(
			Object.entries(event.recurrence).filter(
				([, value]) => value != null && value !== '' && (!Array.isArray(value) || value.length > 0)
			)
		);

		const duration = end.getTime() - start.getTime();

		// exdate is no RRule option; skip those days by hand (the CMS stores date-only values)
		const excluded = new Set(
			((recurrenceOptions.exdate as string[]) ?? []).map((d) => d.slice(0, 10))
		);
		delete recurrenceOptions.exdate;

		if (recurrenceOptions.until) {
			recurrenceOptions.until = new Date(recurrenceOptions.until as string);
		}

		const rrule = new RRule({
			dtstart: toFloating(end),
			...(recurrenceOptions as Partial<Options>)
		});

		const now = toFloating(new Date(Date.now() - duration));
		// a series that has ended shows its last date, not the first one
		const isExcluded = (d: Date) => excluded.has(d.toISOString().slice(0, 10));
		let next = rrule.after(now, true);
		while (next && isExcluded(next)) next = rrule.after(next);
		if (!next) {
			next = rrule.before(now, true);
			while (next && isExcluded(next)) next = rrule.before(next);
		}

		if (next) {
			end = fromFloating(next);
			start = new Date(end.getTime() - duration);
		}
		frequency = rrule.toText();
	}

	return {
		...event,
		slug,
		type: event.type === 'event' || event.type === 'retreat' ? event.type : 'event',
		start,
		end,
		frequency
	};
}
