import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { collectionToZod } from '#lib/cms/to-zod';
import { pageCollection } from '#lib/cms/Page';
import { eventCollection } from '#lib/cms/Event';

// Folder and schema come from the Sveltia config, so a content file the CMS can write is one the build accepts.
const collection = <const C extends { folder: string; fields: readonly Record<string, any>[] }>(
	config: C,
	pattern: string
) =>
	defineCollection({
		loader: glob({ base: config.folder, pattern }),
		schema: collectionToZod(config)
	});

export const collections = {
	pages: collection(pageCollection, '**/*.json'),
	events: collection(eventCollection, '*.json')
};
