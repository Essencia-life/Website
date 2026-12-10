import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { Events } from '#lib/server/Events';
import { renderCard, type Card } from '#lib/og/card';

// share images of all pages and events, rendered at build time: /og/<page id>.png, /og/events/<slug>.png
export const getStaticPaths = (async () => {
	const pages = (await getCollection('pages')).map(({ id, data }) => ({
		params: { key: id },
		props: { card: { title: data.meta.title, description: data.meta.description } satisfies Card }
	}));
	const events = [...(await Events.getAllUpcoming()), ...(await Events.getAllPast())].map(
		(event) => ({
			params: { key: `${event.type}s/${event.slug}` },
			props: {
				card: {
					title: event.title,
					description: event.short_description,
					event: { type: event.type, start: event.start, cover: event.cover_image }
				} satisfies Card
			}
		})
	);
	return [...pages, ...events];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await renderCard(props.card)), {
		headers: { 'Content-Type': 'image/png' }
	});
