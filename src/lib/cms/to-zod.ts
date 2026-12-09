import { z } from 'astro/zod';
import type { InferCollectionType } from '#lib/types/cms-types';

/**
 * Derives the Zod schema of a collection from its Sveltia CMS config, so the config stays the
 * single source of truth for what a content file may contain.
 *
 * Fields are read as loosely typed objects on purpose: the config is an `as const` literal whose
 * exact types are already inferred by `InferCollectionType`; this file only needs the runtime shape.
 */
type CmsField = Record<string, any>;

const strings = new Set([
	'string',
	'text',
	'markdown',
	'richtext',
	'code',
	'color',
	'uuid',
	'file',
	'image',
	'map',
	'hidden',
	'compute',
	'datetime'
]);

const optionValue = (option: unknown) =>
	typeof option === 'object' && option !== null ? (option as { value: unknown }).value : option;

const selectValue = (option: unknown): z.ZodTypeAny =>
	z.literal(optionValue(option) as string | number | boolean | null);

function widgetToZod(field: CmsField): z.ZodTypeAny {
	const widget: string = field.widget ?? 'string';

	if (strings.has(widget)) return z.string();

	switch (widget) {
		case 'number': {
			return z.number();
		}
		case 'boolean':
			return z.boolean();
		case 'select': {
			const options: unknown[] = field.options ?? [];
			const [first, ...rest] = options.map(selectValue);
			const one = first
				? rest.length
					? z.union([first, rest[0], ...rest.slice(1)])
					: first
				: z.string();
			// the "empty" option (value null) is stored by Sveltia as an empty string
			if (options.some((option) => optionValue(option) === null))
				return z.union([one, z.literal('')]).nullish();
			return field.multiple ? z.array(one) : one;
		}
		case 'relation':
			return field.multiple ? z.array(z.string()) : z.string();
		case 'object':
			return fieldsToZod(field.fields ?? []);
		case 'list':
			return listToZod(field);
		default:
			throw new Error(`to-zod: unsupported widget "${widget}" in field "${field.name}"`);
	}
}

function listToZod(field: CmsField): z.ZodTypeAny {
	let item: z.ZodTypeAny;

	if (field.types) {
		const typeKey: string = field.typeKey ?? 'type';
		const variants = (field.types as CmsField[]).map((type) =>
			fieldsToZod(type.fields ?? []).extend({ [typeKey]: z.literal(type.name) })
		);
		item = z.discriminatedUnion(
			typeKey,
			variants as [(typeof variants)[number], ...typeof variants]
		);
	} else if (field.fields) {
		item = fieldsToZod(field.fields);
	} else if (field.field) {
		item = fieldToZod(field.field);
	} else {
		item = z.string();
	}

	// min/max of the CMS are editor-time rules; the build must still accept older content
	return z.array(item);
}

export function fieldToZod(field: CmsField): z.ZodTypeAny {
	const schema = widgetToZod(field);
	// Sveltia writes empty optional fields as missing or null, depending on the widget.
	return field.required === false || field.widget === 'compute' ? schema.nullish() : schema;
}

export function fieldsToZod(fields: readonly CmsField[]) {
	return z.object(Object.fromEntries(fields.map((field) => [field.name, fieldToZod(field)])));
}

// The runtime schema is built loosely; the static type comes from the config via InferCollectionType.
export function collectionToZod<const C extends { fields: readonly CmsField[] }>(
	collection: C
): z.ZodType<InferCollectionType<C>> {
	return fieldsToZod(collection.fields) as unknown as z.ZodType<InferCollectionType<C>>;
}
