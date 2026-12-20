<script lang="ts">
	import { page } from '$app/state';
	import logoPrimary from '#lib/assets/brand/kit/v5/v5-primary-lightbg.svg';
	import { COMPANY, buildWhatsAppUrl } from '#lib/data/company';
	import { NAV_LINKS } from '#lib/content/ro';

	let mobileOpen = $state(false);

	const quickWhatsappHref = buildWhatsAppUrl(
		'Bună ziua! Doresc o ofertă pentru perii de automăturătoare.'
	);

	function isActive(href: string): boolean {
		const current = page.url.pathname;
		if (href === '/') return current === '/';
		return current === href || current.startsWith(`${href}/`);
	}

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header class="sticky top-0 z-40 border-b border-stone-line bg-stone-bg/92 backdrop-blur-md">
	<div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
		<!-- Brand -->
		<a
			href="/"
			class="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-safety-orange"
			aria-label="{COMPANY.name} — Acasă"
		>
			<img
				src={logoPrimary}
				alt="Logo {COMPANY.name}"
				class="h-11 w-auto object-contain sm:h-12"
				loading="eager"
				fetchpriority="high"
			/>
		</a>

		<!-- Clean 4-Route Desktop Navigation -->
		<nav aria-label="Navigație principală" class="hidden items-center gap-1.5 lg:flex">
			{#each NAV_LINKS as item}
				{@const active = isActive(item.href)}
				<a
					href={item.href}
					aria-current={active ? 'page' : undefined}
					class="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-sm font-semibold transition-all {active
						? 'bg-forest-ink text-white shadow-2xs'
						: item.primary
							? 'text-forest-ink hover:bg-brand-green-soft hover:text-brand-green'
							: 'text-forest-ink/75 hover:bg-white hover:text-forest-ink'}"
				>
					{#if item.primary && !active}
						<span class="h-1.5 w-1.5 rounded-full bg-brand-green"></span>
					{/if}
					<span>{item.label}</span>
				</a>
			{/each}
		</nav>

		<!-- Quick Actions -->
		<div class="flex items-center gap-2 sm:gap-2.5">
			<a
				href={quickWhatsappHref}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 rounded-lg border border-brand-green/25 bg-brand-green-soft px-3 py-2 text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white sm:text-sm"
				aria-label="Trimite mesaj pe WhatsApp"
			>
				<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path
						d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4"
					/>
				</svg>
				<span class="hidden sm:inline">WhatsApp</span>
			</a>

			<a
				href={COMPANY.phoneHref}
				class="inline-flex items-center gap-2 rounded-lg bg-forest-ink px-3.5 py-2 font-display text-xs font-semibold tracking-tight text-white transition-colors hover:bg-safety-orange sm:text-sm"
			>
				<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
					/>
				</svg>
				<span>{COMPANY.phoneDisplay}</span>
			</a>

			<!-- Mobile Menu Toggle -->
			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-line bg-white text-forest-ink transition-colors hover:border-forest-ink lg:hidden"
				aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
				aria-expanded={mobileOpen}
			>
				{#if mobileOpen}
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
					</svg>
				{:else}
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
					</svg>
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Navigation Drawer -->
	{#if mobileOpen}
		<nav aria-label="Navigație mobilă" class="border-t border-stone-line bg-white px-4 py-4 lg:hidden">
			<div class="flex flex-col gap-1">
				{#each NAV_LINKS as item}
					{@const active = isActive(item.href)}
					<a
						href={item.href}
						onclick={closeMobile}
						aria-current={active ? 'page' : undefined}
						class="rounded-xl px-3.5 py-2.5 font-display text-sm font-semibold {active
							? 'bg-forest-ink text-white'
							: 'text-forest-ink hover:bg-stone-bg'}"
					>
						{item.label}
					</a>
				{/each}
				<a
					href="/contact#oferta"
					onclick={closeMobile}
					class="mt-2 inline-flex items-center justify-center rounded-xl bg-safety-orange px-4 py-2.5 font-display text-sm font-bold text-white"
				>
					Cere ofertă rapidă
				</a>
			</div>
		</nav>
	{/if}
</header>
