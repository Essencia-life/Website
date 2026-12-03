const key = 'AIzaSyDGHnHScGXo1BsjYXxfvpHOvTij4VKROHY';

let loading: Promise<void> | undefined;

/** Loads the Maps JS API once; call it when the map comes into view. */
export function loadGoogleMaps(): Promise<void> {
	return (loading ||= new Promise((resolve, reject) => {
		const script = document.createElement('script');
		script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&v=quarterly&language=en&loading=async&libraries=maps,marker,places`;
		script.async = true;
		script.onload = () => resolve();
		script.onerror = reject;
		document.head.append(script);
	}));
}

/** Runs `init` with the `<gmp-map>` once it is scrolled into view and the API is loaded. */
export function lazyMap(map: HTMLElement, init?: (map: HTMLElement) => void) {
	const observer = new IntersectionObserver(async ([entry]) => {
		if (!entry.isIntersecting) return;
		observer.disconnect();
		await loadGoogleMaps();
		await google.maps.importLibrary('maps');
		await google.maps.importLibrary('marker');
		await google.maps.importLibrary('places');
		await customElements.whenDefined('gmp-map');
		(map as google.maps.MapElement).innerMap.setOptions({ backgroundColor: 'var(--color-stone-100)', disableDefaultUI: true });
		init?.(map);
		map.querySelector('.loading')?.remove();
	});
	observer.observe(map);
}
