import type { APIRoute } from 'astro';
// The SvelteKit handlers only read `request`, so they run unchanged as Astro endpoints.
import { GET as handler } from '../../../routes/admin/auth/+server';

export const prerender = false;
export const GET: APIRoute = (context) => handler(context as never);
