import { Component, type ComponentType } from 'react';
import type { CustomPreviewTemplateProps } from '@sveltia/cms';

/** Plain entry data out of the CMS's immutable entry object. */
export function extractEntryData(
	entry: CustomPreviewTemplateProps['entry']
): unknown {
	if (!entry) return entry;
	try {
		if (typeof entry.getIn === 'function') {
			const maybe = entry.getIn(['data']);
			if (maybe && typeof maybe.toJS === 'function') return maybe.toJS();
			if (entry.toJS) return entry.toJS().data ?? entry.toJS();
		}
		if (typeof entry.toJS === 'function') {
			const js = entry.toJS();
			return js.data ?? js;
		}
	} catch {
		// ignore
	}
	return entry;
}

const MARKER = 'data-astro-preview';

/**
 * Renders entry data with the real Astro template on the server and puts the HTML into the
 * preview document. blob: URLs of unsaved uploads stay as they are; the iframe resolves them.
 */
export async function renderPreview(
	target: Document,
	collection: string,
	data: unknown,
	signal?: AbortSignal
) {
	const response = await fetch(`/admin/preview/${collection}`, {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify(data),
		signal
	});
	if (!response.ok) throw new Error(`Preview failed: ${response.status}`);

	const html = new DOMParser().parseFromString(await response.text(), 'text/html');

	target.head.querySelectorAll(`[${MARKER}]`).forEach((element) => element.remove());
	html.head.querySelectorAll('link[rel="stylesheet"], style').forEach((element) => {
		const copy = target.importNode(element, true) as Element;
		copy.setAttribute(MARKER, '');
		target.head.append(copy);
	});

	let container = target.body.querySelector<HTMLElement>(`[${MARKER}]`);
	if (!container) {
		container = target.createElement('div');
		container.setAttribute(MARKER, '');
		target.body.append(container);
	}
	container.innerHTML = html.body.innerHTML;
}

export function astroPreview(
	collection: string,
	debounceMs = 300
): ComponentType<CustomPreviewTemplateProps> {
	return class AstroPreview extends Component<CustomPreviewTemplateProps> {
		timer?: ReturnType<typeof setTimeout>;
		controller?: AbortController;

		schedule() {
			clearTimeout(this.timer);
			this.timer = setTimeout(() => {
				this.controller?.abort();
				this.controller = new AbortController();
				renderPreview(
					this.props.document,
					collection,
					extractEntryData(this.props.entry),
					this.controller.signal
				).catch((error) => error.name !== 'AbortError' && console.error(error));
			}, debounceMs);
		}

		componentDidMount() {
			this.schedule();
		}

		componentDidUpdate() {
			this.schedule();
		}

		componentWillUnmount() {
			clearTimeout(this.timer);
			this.controller?.abort();
		}

		render() {
			return null;
		}
	};
}
