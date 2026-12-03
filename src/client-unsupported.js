// @ts-check
/** @type {import('astro').ClientDirective} */
export default (load, options, el) => {
	if (CSS.supports(options.value)) return;

	const io = new IntersectionObserver((entries) => {
		if (!entries.some((entry) => entry.isIntersecting)) return;
		io.disconnect();
		load().then((hydrate) => hydrate());
	});
	for (const child of el.children) io.observe(child);
};
