import type { Picture } from 'vite-imagetools';
import { getContext } from 'svelte';

const pageRegExp = new RegExp('/src/lib/assets/(?<file>media/.+)');
const mediaFiles = new Map(
	Object.entries(
		import.meta.glob<{ default: Picture }>('$lib/assets/media/**/*', {
			eager: true,
			query: {
				as: 'run',
			}
		})
	).map(([path, module]) => [path.match(pageRegExp)?.groups?.file, module.default])
);

// Set by the Astro preview endpoint (src/middleware.ts); Svelte components rendered by Astro have no context.
function inCmsPreview(): boolean {
	const store = (globalThis as { __cmsPreview?: { getStore(): boolean | undefined } }).__cmsPreview?.getStore();
	if (store) return true;
	try {
		return getContext<boolean>('CmsPreview') ?? false;
	} catch {
		return false;
	}
}

export class Media {
	public static getFile(file: string) {
		const mediaFile = mediaFiles.get(file) ?? mediaFiles.get(file.substring(1));
		const isCmsPreview = inCmsPreview();

		if (mediaFile) {
			return mediaFile;
		} else if (isCmsPreview && typeof Image === 'undefined') {
			// Astro preview endpoint: pass unknown files (e.g. blob: URLs of unsaved uploads) through; the browser resolves them
			return { img: { src: file, w: undefined, h: undefined } };
		} else if (isCmsPreview) {
			const img = new Image();
			img.src = file;
			return {
				img: {
					src: img.src,
					get w() { return img.naturalWidth },
					get h() { return img.naturalHeight }
				}
			};
		} else {
			// console.log(mediaFiles.keys());
			throw new MediaFileNotFound(file);
		}
	}
}

export class MediaFileNotFound extends Error {
	constructor(file: string) {
		super(`Media ${file} not found`);
	}
}
