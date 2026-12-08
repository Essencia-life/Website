import type { APIRoute } from 'astro';
import { createAltchaChallenge } from '#lib/server/altcha';

export const prerender = false;

export const GET: APIRoute = async () =>
	Response.json(await createAltchaChallenge(), { headers: { 'Cache-Control': 'no-store' } });
