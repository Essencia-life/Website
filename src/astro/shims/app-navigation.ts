export function goto(url: string | URL) {
	location.href = String(url);
}
export function pushState(url: string | URL) {
	history.pushState({}, '', url);
}
export function replaceState(url: string | URL) {
	history.replaceState({}, '', url);
}
export function onNavigate() {}
export function afterNavigate() {}
export function beforeNavigate() {}
