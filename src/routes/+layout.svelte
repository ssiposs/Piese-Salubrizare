<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const cfAnalyticsToken =
		(import.meta.env.VITE_CF_WEB_ANALYTICS_TOKEN as string | undefined)?.trim() ?? '';
</script>

<svelte:head>
	{#if import.meta.env.PROD && cfAnalyticsToken}
		<script
			type="module"
			src="https://static.cloudflareinsights.com/beacon.min.js"
			data-cf-beacon={JSON.stringify({ token: cfAnalyticsToken })}
		></script>
	{/if}
</svelte:head>

<div class="flex min-h-screen flex-col bg-stone-bg text-forest-ink">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
