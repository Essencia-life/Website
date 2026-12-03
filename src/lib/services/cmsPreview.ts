import { getContext } from 'svelte';

// Set by the Astro preview endpoint (src/middleware.ts); Svelte components rendered by Astro have no context.
export function isCmsPreview(): boolean {
	const store = (
		globalThis as { __cmsPreview?: { getStore(): boolean | undefined } }
	).__cmsPreview?.getStore();
	if (store) return true;
	try {
		return getContext<boolean>('CmsPreview') ?? false;
	} catch {
		return false;
	}
}
