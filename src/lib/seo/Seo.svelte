<script lang="ts">
	import { page } from '$app/stores';
	import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, OG_IMAGE, jsonLdScript } from './site';

	let {
		title,
		description = DEFAULT_DESCRIPTION,
		image = OG_IMAGE,
		type = 'website',
		jsonLd = undefined
	}: {
		title: string;
		description?: string;
		image?: string;
		type?: string;
		jsonLd?: unknown;
	} = $props();

	const canonical = $derived(SITE_URL + ($page.url.pathname === '/' ? '/' : $page.url.pathname.replace(/\/$/, '')));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_IE" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="NeuroCortex Ltd logo" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	{#if jsonLd}
		{@html jsonLdScript(jsonLd)}
	{/if}
</svelte:head>
