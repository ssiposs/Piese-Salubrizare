<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="flex min-h-screen flex-col bg-stone-bg text-forest-ink">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
