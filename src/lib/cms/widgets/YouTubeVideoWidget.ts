import type { ObjectField } from '@sveltia/cms';

export const youtubeVideoWidgetField = {
	name: 'youtube-video',
	label: 'YouTube Video',
	widget: 'object',
	fields: [
		{
			name: 'type',
			widget: 'hidden',
			default: 'youtube-video'
		},
		{
			name: 'id',
			label: 'Video ID'
		},
		{
			name: 'title',
			label: 'Title'
		}
	] as const
} satisfies ObjectField;
