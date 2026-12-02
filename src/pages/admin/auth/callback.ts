import type { APIRoute } from 'astro';
import { GET as handler } from '../../../routes/admin/auth/callback/+server';

export const prerender = false;
export const GET: APIRoute = (context) => handler(context as never);
