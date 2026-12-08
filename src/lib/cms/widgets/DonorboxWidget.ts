import type { ObjectField } from '@sveltia/cms';

export const donorboxWidgetField = {
	name: 'donorbox',
	label: 'Donorbox',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'donorbox'
		},
		{
			name: 'campaign',
			label: 'Campaign',
			default: 'support-essencia'
		}
	] as const
} satisfies ObjectField;
