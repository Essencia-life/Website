// `client:unsupported="<css declaration>"` hydrates only if the browser lacks CSS support for the
// declaration (CSS.supports) and the island is visible, so capable browsers ship zero JS for it.
export default (load, options, el) => {
	if (CSS.supports(options.value)) return;

	const io = new IntersectionObserver((entries) => {
		if (!entries.some((entry) => entry.isIntersecting)) return;
		io.disconnect();
		load().then((hydrate) => hydrate());
	});
	for (const child of el.children) io.observe(child);
};
