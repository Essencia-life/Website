import { defineMiddleware } from 'astro:middleware';
import { AsyncLocalStorage } from 'node:async_hooks';

// Lets Media.getFile pass through unknown files (blob: URLs of unsaved uploads) while the CMS preview renders.
const cmsPreview = new AsyncLocalStorage<boolean>();
(globalThis as { __cmsPreview?: AsyncLocalStorage<boolean> }).__cmsPreview = cmsPreview;

export const onRequest = defineMiddleware((context, next) =>
	cmsPreview.run(context.url.pathname.startsWith('/admin/preview/'), next)
);
