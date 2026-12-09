/** astro check does not understand the `Component` type of Svelte 5 icon packages; this gives them the props they take. */
export const icon = (component: unknown) =>
	component as (props: { size?: number; class?: string }) => any;
