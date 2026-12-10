import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';

// colours of the site palette (src/styles/global.css) as hex, satori has no oklch
const color = {
	page: '#e9e4d3', // parchment
	glow: '#ddd5c7',
	text: '#312713', // earthbrown
	title: '#60482f', // earthterracotta
	forest: '#3a4b39',
	event: '#677652', // mossgreen
	retreat: '#4a7b8a' // oceanteal
};

const assets = 'src/lib/assets/';
const font = readFile(assets + 'fonts/Alegreya.woff');
const dataUri = (mime: string, data: Buffer) => `data:${mime};base64,${data.toString('base64')}`;
// the original raster logo (the SVG variant is for the dark theme); satori cannot read avif
const logo = sharp(assets + 'logo.avif')
	.resize(380, 380, { fit: 'inside' })
	.png()
	.toBuffer()
	.then((png) => dataUri('image/png', png));
const tree = readFile(assets + 'logo_tree.svg').then((svg) => dataUri('image/svg+xml', svg));

export interface Card {
	title: string;
	description?: string;
	/** event or retreat card: cover (path in the media folder), type and start date badges */
	event?: { type: 'event' | 'retreat'; start: Date; cover?: string };
}

type Node = { type: string; props: Record<string, unknown> };
const h = (
	type: string,
	style: Record<string, unknown>,
	children?: unknown,
	props: Record<string, unknown> = {}
): Node => ({ type, props: { style: { display: 'flex', ...style }, children, ...props } });

/** first paragraph, cut at a word boundary: the share preview shows only a few lines anyway */
const shorten = (text = '', max = 160) => {
	const first = text.split('\n')[0].trim();
	if (first.length <= max) return first;
	return first.slice(0, max).replace(/\s+\S*$/, '') + '…';
};

const cover = async (file: string) =>
	dataUri(
		'image/jpeg',
		await sharp(await readFile(assets + file.replace(/^\//, '')))
			// portrait 4:5 like on the events overview
			.resize(424, 530, { fit: 'cover', position: 'top' })
			.jpeg({ quality: 85 })
			.toBuffer()
	);

const dayMonth = (date: Date, options: Intl.DateTimeFormatOptions) =>
	date.toLocaleDateString('en', { timeZone: 'Europe/Lisbon', ...options });

export async function renderCard({ title, description, event }: Card) {
	const text = shorten(description);
	let body: Node;

	if (event) {
		const bg = event.type === 'event' ? color.event : color.retreat;
		const coverSrc = event.cover ? await cover(event.cover).catch(() => undefined) : undefined;
		body = h(
			'div',
			{
				flexDirection: 'row-reverse',
				alignItems: 'center',
				justifyContent: 'space-between',
				padding: '0 80px 0 0',
				flex: 1
			},
			[
				h('div', { flexDirection: 'column', width: 560 }, [
					h('img', { height: 70, width: 70, marginBottom: 34 }, undefined, { src: await tree }),
					h(
						'div',
						{
							alignSelf: 'flex-start',
							background: bg,
							color: '#fff',
							padding: '5px 12px',
							borderRadius: 4,
							fontSize: 22,
							textTransform: 'uppercase',
							letterSpacing: '0.03em'
						},
						event.type
					),
					h(
						'div',
						{ fontSize: 68, lineHeight: 1.05, color: color.title, margin: '16px 0 20px' },
						title
					),
					h('div', { fontSize: 30, lineHeight: 1.3 }, text)
				]),
				h('div', { position: 'relative', width: 424, height: 530, marginLeft: 80 }, [
					coverSrc
						? h(
								'img',
								{
									width: 424,
									height: 530,
									borderRadius: 24,
									boxShadow: '0 20px 40px rgba(0,0,0,.3)'
								},
								undefined,
								{ src: coverSrc }
							)
						: h('div', { width: 424, height: 530, borderRadius: 24, background: color.glow }),
					h(
						'div',
						{
							position: 'absolute',
							left: -12,
							bottom: -12,
							width: 84,
							paddingBottom: 8,
							borderRadius: 12,
							flexDirection: 'column',
							alignItems: 'center',
							color: '#fff',
							background: bg,
							boxShadow: '0 8px 20px rgba(0,0,0,.3)'
						},
						[
							h(
								'div',
								{ fontSize: 48, fontWeight: 700 },
								dayMonth(event.start, { day: '2-digit' })
							),
							h(
								'div',
								{ fontSize: 24, textTransform: 'uppercase', opacity: 0.8, marginTop: -8 },
								dayMonth(event.start, { month: 'short' })
							)
						]
					)
				])
			]
		);
	} else {
		body = h('div', { alignItems: 'center', gap: 70, padding: '0 90px', flex: 1 }, [
			h('img', { width: 380, height: 380, objectFit: 'contain' }, undefined, { src: await logo }),
			h('div', { flexDirection: 'column', flex: 1 }, [
				h('div', { fontSize: 70, lineHeight: 1.05, color: color.title, marginBottom: 24 }, title),
				h('div', { fontSize: 32, lineHeight: 1.3 }, text)
			])
		]);
	}

	const svg = await satori(
		h(
			'div',
			{
				flexDirection: 'column',
				width: 1200,
				height: 630,
				fontFamily: 'Alegreya',
				color: color.text,
				background: `radial-gradient(circle at 0% 100%, ${color.glow}, ${color.page} 70%)`
			},
			[body, h('div', { height: 14, background: color.forest })]
		) as never,
		{
			width: 1200,
			height: 630,
			fonts: [{ name: 'Alegreya', data: await font, weight: 400, style: 'normal' }]
		}
	);
	return sharp(Buffer.from(svg)).png().toBuffer();
}
