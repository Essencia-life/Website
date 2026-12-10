<script lang="ts">
	import Markdown from '#lib/components/molecules/Markdown.svelte';
	import { fromMarkdown } from 'mdast-util-from-markdown';

	// https://github.com/syntax-tree/mdast#nodes
	import type {
		Blockquote,
		Emphasis,
		Heading,
		Image as ImageType,
		Link,
		List,
		ListItem,
		Paragraph,
		Parent,
		Strong
	} from 'mdast';
	import type { Snippet } from 'svelte';
	import { Media } from '#lib/services/Media';
	import Image from '#lib/components/atoms/Image.svelte';

	interface SharedProps {
		headlineNode?: Snippet<[Heading, SharedProps]>;
		listNode?: Snippet<[List, SharedProps]>;
		listItemNode?: Snippet<[ListItem, SharedProps]>;
		paragraphNode?: Snippet<[Paragraph, SharedProps]>;
		imageNode?: Snippet<[ImageType, SharedProps]>;
		linkNode?: Snippet<[Link, SharedProps]>;
		blockquoteNode?: Snippet<[Blockquote, SharedProps]>;
		strongNode?: Snippet<[Strong, SharedProps]>;
		emphasisNode?: Snippet<[Emphasis, SharedProps]>;
	}

	interface Props {
		content: string | Parent;
		headlineNode?: Snippet<[Heading, SharedProps]>;
		listNode?: Snippet<[List, SharedProps]>;
		listItemNode?: Snippet<[ListItem, SharedProps]>;
		paragraphNode?: Snippet<[Paragraph, SharedProps]>;
		imageNode?: Snippet<[ImageType, SharedProps]>;
		linkNode?: Snippet<[Link, SharedProps]>;
		blockquoteNode?: Snippet<[Blockquote, SharedProps]>;
		strongNode?: Snippet<[Strong, SharedProps]>;
		emphasisNode?: Snippet<[Emphasis, SharedProps]>;
	}

	const {
		content,
		headlineNode = defaultHeadlineNode,
		listNode = defaultListNode,
		listItemNode = defaultListItemNode,
		paragraphNode = defaultParagraphNode,
		imageNode = defaultImageNode,
		linkNode = defaultLinkNode,
		blockquoteNode = defaultBlockquoteNode,
		strongNode = defaultStrongNode,
		emphasisNode = defaultEmphasisNode
	}: Props = $props();

	const sharedProps: SharedProps = $derived({
		headlineNode,
		listNode,
		listItemNode,
		paragraphNode,
		imageNode,
		linkNode,
		blockquoteNode,
		strongNode,
		emphasisNode
	});

	const contentModel = $derived(typeof content !== 'string' ? content : fromMarkdown(content));
</script>

{#snippet childMarkdown(node: Parent)}
	<Markdown content={node} {...sharedProps} />
{/snippet}

{#snippet defaultHeadlineNode(node: Heading)}
	<svelte:element this={'h' + node.depth}>{@render childMarkdown(node)}</svelte:element>
{/snippet}

{#snippet defaultListNode(node: List)}
	<svelte:element this={node.ordered ? 'ol' : 'ul'}>{@render childMarkdown(node)}</svelte:element>
{/snippet}

{#snippet defaultListItemNode(node: ListItem)}
	<li>{@render childMarkdown(node)}</li>
{/snippet}

{#snippet defaultParagraphNode(node: Paragraph)}
	<p>{@render childMarkdown(node)}</p>
{/snippet}

{#snippet defaultImageNode(node: ImageType)}
	<figure>
		<Image src={Media.getFile(node.url)} alt={node.alt} loading="lazy" />
		{#if node.title}
			<figcaption>{node.title}</figcaption>
		{/if}
	</figure>
{/snippet}

{#snippet defaultLinkNode(node: Link)}
	<a href={node.url} title={node.title}>{@render childMarkdown(node)}</a>
{/snippet}

{#snippet defaultBlockquoteNode(node: Blockquote)}
	<blockquote>{@render childMarkdown(node)}</blockquote>
{/snippet}

{#snippet defaultStrongNode(node: Strong)}
	<strong>{@render childMarkdown(node)}</strong>
{/snippet}

{#snippet defaultEmphasisNode(node: Emphasis)}
	<em>{@render childMarkdown(node)}</em>
{/snippet}

{#each contentModel.children as node (node)}
	{#if node.type === 'text'}
		{node.value}
	{:else if node.type === 'break'}
		<br />
	{:else if node.type === 'heading'}
		{@render headlineNode(node, sharedProps)}
	{:else if node.type === 'paragraph'}
		{@render paragraphNode(node, sharedProps)}
	{:else if node.type === 'thematicBreak'}
		<hr />
	{:else if node.type === 'strong'}
		{@render strongNode(node, sharedProps)}
	{:else if node.type === 'emphasis'}
		{@render emphasisNode(node, sharedProps)}
	{:else if node.type === 'blockquote'}
		{@render blockquoteNode(node, sharedProps)}
	{:else if node.type === 'link'}
		{@render linkNode(node, sharedProps)}
	{:else if node.type === 'list'}
		{@render listNode(node, sharedProps)}
	{:else if node.type === 'listItem'}
		{@render listItemNode(node, sharedProps)}
	{:else if node.type === 'inlineCode'}
		<code>{node.value}</code>
	{:else if node.type === 'code'}
		<pre>{node.value}</pre>
	{:else if node.type === 'image'}
		{@render imageNode(node, sharedProps)}
	{:else}
		<pre>{JSON.stringify(node, null, 2)}</pre>
	{/if}
{/each}

<style>
	:global(*:not(li)) > p {
		margin-block: 1rem;
	}

	:global(:is(h1, h2, h3, h4, h5, h6) + :is(ul, ol)) {
		margin-top: 1rem;
	}
</style>
