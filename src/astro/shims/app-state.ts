// Static stand-in for SvelteKit's `page`; components rendered by Astro have no router state.
export const page = {
	get url() {
		return new URL(typeof location === 'undefined' ? 'http://localhost/' : location.href);
	},
	params: {},
	data: {} as Record<string, any>,
	state: {} as Record<string, any>,
	status: 200,
	error: null,
	form: null
};
