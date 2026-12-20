<script lang="ts">
	import OtherPartsBanner from '#lib/components/OtherPartsBanner.svelte';
	import ProcessSteps from '#lib/components/ProcessSteps.svelte';
	import { SWEEPER_BRANDS } from '#lib/data/brands';
	import { COMPANY } from '#lib/data/company';
	import { quoteState } from '#lib/state/quote.svelte';
</script>

<svelte:head>
	<title>Piese de schimb automăturătoare — Furtunuri, In-liner, Pompe | {COMPANY.shortName}</title>
	<meta
		name="description"
		content="Piese de uzură complementare pentru automăturătoare stradale: furtunuri de aspirație, protecții In-liner din poliuretan, roți aspirator, pompe de apă, hidromotoare, chedere și kituri de mentenanță."
	/>
</svelte:head>

<!-- Clean Subpage Header -->
<section class="bg-tech-grid border-b border-stone-line pt-10 pb-10 sm:pt-14 sm:pb-12">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs font-medium text-muted-ink">
			<a href="/" class="hover:text-safety-orange">Acasă</a>
			<span aria-hidden="true">/</span>
			<span class="font-semibold text-forest-ink">Piese de schimb</span>
		</nav>

		<div class="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-2xl">
				<span class="font-display text-xs font-bold tracking-[0.16em] text-safety-orange uppercase">
					Serviciu complementar · {COMPANY.tagline}
				</span>
				<h1 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-5xl">
					Piese de schimb pentru automăturătoare
				</h1>
				<p class="mt-3 text-base leading-relaxed text-muted-ink">
					Alături de gama principală de perii, asigurăm și consumabilele de aspirație, etanșare,
					apă și hidraulică — identificate după marcă, serie de șasiu sau cod OEM.
				</p>
			</div>

			<a
				href="/perii"
				class="inline-flex shrink-0 items-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green-soft px-4 py-2.5 font-display text-xs font-bold text-brand-green hover:bg-brand-green hover:text-white sm:text-sm"
			>
				<span>← Înapoi la gama principală de Perii</span>
			</a>
		</div>
	</div>
</section>

<OtherPartsBanner />

<!-- Compatible Brands for Spare Parts -->
<section class="border-t border-stone-line bg-stone-bg py-14">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
			<div>
				<h2 class="font-display text-xl font-bold text-forest-ink">
					Piese disponibile pentru principalele mărci de utilaje
				</h2>
				<p class="mt-1 text-sm text-muted-ink">
					Faceți click pe o marcă pentru a solicita rapid ofertă de piese sau kit de revizie.
				</p>
			</div>
		</div>

		<div class="mt-6 flex flex-wrap gap-2.5">
			{#each SWEEPER_BRANDS as brand}
				<button
					type="button"
					onclick={() =>
						quoteState.prefillFromCatalog(
							'Set complet perii + piese de uzură',
							'Recomandare tehnică',
							{ machine: brand.name }
						)}
					class="inline-flex h-12 items-center gap-2.5 rounded-xl border border-stone-line bg-white px-4 font-display text-sm font-bold text-forest-ink transition-colors hover:border-safety-orange hover:text-safety-orange"
					title="Solicită piese compatibile {brand.name}"
				>
					{#if brand.logo}
						<img
							src={brand.logo}
							alt="Logo {brand.name}"
							class="h-6 w-auto max-w-[100px] object-contain"
							loading="lazy"
						/>
					{:else}
						<span>{brand.name}</span>
					{/if}
					<span class="text-xs font-normal text-muted-ink">→</span>
				</button>
			{/each}
		</div>
	</div>
</section>

<ProcessSteps />
