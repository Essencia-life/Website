import { browser } from '$app/environment';
import { setOptions } from '@googlemaps/js-api-loader';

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
			name: 'placeId',
			label: 'Google Maps Place ID',
			widget: 'string',
			required: false
		},
	] as const
} satisfies ObjectField;

if (browser) {
	setOptions({
		key: 'AIzaSyDGHnHScGXo1BsjYXxfvpHOvTij4VKROHY',
		v: 'quarterly',
		language: 'en'
	});
}
