import type { ObjectField } from '@sveltia/cms';

export const mapWidgetField = {
	name: 'map',
	label: 'Map',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'map'
		},
		{
			name: 'marker',
			label: 'Marker',
			widget: 'map',
			type: 'Point'
		},
		{
			name: 'center',
			label: 'Map center',
			hint: 'Defaults to the marker',
			widget: 'map',
			type: 'Point',
			required: false
		},
		{
			name: 'fullscreen',
			label: 'Fullscreen',
			hint: 'Fills the screen with a terrain map and a large place panel. Use with the section layout "Full width".',
			widget: 'boolean',
			required: false,
			default: false
		},
		{
			name: 'placeId',
			label: 'Google Maps Place ID',
			widget: 'string',
			required: false
		}
	] as const
} satisfies ObjectField;
