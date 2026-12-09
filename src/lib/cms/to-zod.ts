import { z } from 'astro/zod';

/**
 * Derives the Zod schema of a collection from its Sveltia CMS config, so the config stays the
 * single source of truth for what a content file may contain. The static types below mirror the
 * runtime builders, so `z.output<...>` of a schema is the exact shape of the parsed content.
 *
 * The builders themselves work on loosely typed fields and are cast to those types once, at the
 * public entry points.
 */
type CmsField = Record<string, any>;

type StringWidget =
	| 'string'
	| 'text'
	| 'markdown'
	| 'richtext'
	| 'code'
	| 'color'
	| 'uuid'
	| 'file'
	| 'image'
	| 'map'
	| 'hidden'
	| 'compute'
	| 'datetime';

type Shape<Fields extends readonly CmsField[]> = {
	-readonly [F in Fields[number] as F['name']]: FieldZod<F>;
};

type OptionValue<O> = O extends { value: infer V } ? V : O;

type SelectZod<F> = F extends { options: infer O extends readonly unknown[] }
	? F extends { multiple: true }
		? z.ZodArray<z.ZodType<Exclude<OptionValue<O[number]>, null>>>
		: null extends OptionValue<O[number]>
			? // the "empty" option (value null) is stored by Sveltia as an empty string
				z.ZodOptional<z.ZodNullable<z.ZodType<Exclude<OptionValue<O[number]>, null> | ''>>>
			: z.ZodType<OptionValue<O[number]>>
	: z.ZodString;

type ListZod<F> = F extends { types: infer T extends readonly CmsField[] }
	? z.ZodArray<
			z.ZodType<ListVariant<T[number], F extends { typeKey: infer K extends string } ? K : 'type'>>
		>
	: F extends { fields: infer Fs extends readonly CmsField[] }
		? z.ZodArray<FieldsZod<Fs>>
		: F extends { field: infer Item }
			? z.ZodArray<FieldZod<Item>>
			: z.ZodArray<z.ZodString>;

// `name` is widened to string in the section configs, so the discriminator is read from the hidden type field's default
type VariantName<Fs extends readonly CmsField[], K extends string> = Fs[number] extends infer F
	? F extends { name: K; widget: 'hidden'; default: infer D extends string }
		? D
		: never
	: never;

type ListVariant<T, K extends string> = T extends { fields: infer Fs extends readonly CmsField[] }
	? Omit<z.output<FieldsZod<Fs>>, K> & Record<K, VariantName<Fs, K>>
	: never;

type WidgetZod<F> = F extends { widget: infer W }
	? W extends StringWidget
		? z.ZodString
		: W extends 'number'
			? z.ZodNumber
			: W extends 'boolean'
				? z.ZodBoolean
				: W extends 'select'
					? SelectZod<F>
					: W extends 'relation'
						? F extends { multiple: true }
							? z.ZodArray<z.ZodString>
							: z.ZodString
						: W extends 'object'
							? FieldsZod<F extends { fields: infer Fs extends readonly CmsField[] } ? Fs : []>
							: W extends 'list'
								? ListZod<F>
								: never
	: z.ZodString;

// Sveltia writes empty optional fields as missing or null, depending on the widget; both read as undefined.
type OptionalZod<S extends z.ZodType> = z.ZodOptional<
	z.ZodPipe<z.ZodNullable<S>, z.ZodTransform<z.output<S> | undefined, z.output<S> | null>>
>;

export type FieldZod<F> =
	WidgetZod<F> extends infer S extends z.ZodType
		? F extends { required: false } | { widget: 'compute' }
			? OptionalZod<S>
			: S
		: never;

export type FieldsZod<Fields extends readonly CmsField[]> = z.ZodObject<
	Shape<Fields> extends infer S extends z.core.$ZodShape ? S : never
>;

export type FieldsOutput<Fields extends readonly CmsField[]> = z.output<FieldsZod<Fields>>;

export type CollectionOutput<C extends { fields: readonly CmsField[] }> = FieldsOutput<C['fields']>;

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
				return z
					.union([one, z.literal('')])
					.nullable()
					.transform((v) => v ?? undefined)
					.optional();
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

export function fieldToZod<const F extends CmsField>(field: F): FieldZod<F> {
	const schema = widgetToZod(field);
	return (
		field.required === false || field.widget === 'compute'
			? schema
					.nullable()
					.transform((value) => value ?? undefined)
					.optional()
			: schema
	) as FieldZod<F>;
}

export function fieldsToZod<const Fields extends readonly CmsField[]>(
	fields: Fields
): FieldsZod<Fields> {
	return z.object(
		Object.fromEntries(fields.map((field) => [field.name, fieldToZod(field)]))
	) as unknown as FieldsZod<Fields>;
}

export function collectionToZod<const C extends { fields: readonly CmsField[] }>(
	collection: C
): FieldsZod<C['fields']> {
	return fieldsToZod<C['fields']>(collection.fields);
}
