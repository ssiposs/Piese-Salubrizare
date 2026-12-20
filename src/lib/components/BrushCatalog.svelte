<script lang="ts">
	import {
		BRUSH_CATEGORIES,
		BRUSH_FILTERS,
		type BrushCategory,
		type BrushFilterGroup
	} from '#lib/data/brushes';
	import { quoteState } from '#lib/state/quote.svelte';
	import BrushModal from './BrushModal.svelte';

	let activeFilter = $state<BrushFilterGroup>('toate');
	let selectedCategory = $state<BrushCategory | null>(null);

	let filteredCategories = $derived(
		activeFilter === 'toate'
			? BRUSH_CATEGORIES
			: BRUSH_CATEGORIES.filter((item) => item.group === activeFilter)
	);

	function cardSpanClass(index: number, total: number): string {
		if (activeFilter !== 'toate') {
			return total === 2 ? 'lg:col-span-6' : 'lg:col-span-4';
		}
		// Balanced 12-col editorial grid for all 7 categories: 6+6, 4+4+4, 6+6 (zero orphans)
		if (index === 0 || index === 1 || index === 5 || index === 6) {
			return 'lg:col-span-6';
		}
		return 'lg:col-span-4';
	}

	function isWideCard(index: number): boolean {
		return activeFilter === 'toate' && (index === 0 || index === 1 || index === 5 || index === 6);
	}
</script>

<section id="gama-perii" class="py-16 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-2xl">
				<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Gama noastră de perii
				</p>
				<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-4xl">
					Toate tipurile de perii pentru salubrizare, deszăpezire și aeroporturi
				</h2>
				<p class="mt-3 text-base leading-relaxed text-muted-ink">
					Fiecare categorie este livrată exact pe cotele utilajului dumneavoastră, în configurația de
					fir potrivită suprafeței de lucru.
				</p>
			</div>

			<!-- Filter Pills -->
			<div
				class="flex flex-wrap gap-2"
				role="tablist"
				aria-label="Filtrare categorii de perii"
			>
				{#each BRUSH_FILTERS as filter}
					<button
						type="button"
						role="tab"
						aria-selected={activeFilter === filter.id}
						onclick={() => (activeFilter = filter.id)}
						class="rounded-full px-4 py-2 font-display text-xs font-semibold tracking-wide transition-all sm:text-sm {activeFilter ===
						filter.id
							? 'bg-forest-ink text-white shadow-sm'
							: 'border border-stone-line bg-white text-forest-ink/80 hover:border-forest-ink/40 hover:text-forest-ink'}"
					>
						{filter.label}
					</button>
				{/each}
			</div>
		</div>

		<!-- Brush Grid -->
		<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
			{#each filteredCategories as category, index (category.id)}
				<article
					class="group flex flex-col overflow-hidden rounded-2xl border border-stone-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-forest-ink/30 hover:shadow-lg {cardSpanClass(
						index,
						filteredCategories.length
					)}"
				>
					<!-- Visual Stage -->
					<button
						type="button"
						onclick={() => (selectedCategory = category)}
						class="relative flex w-full items-center justify-center overflow-hidden border-b border-stone-line/80 bg-white p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-safety-orange {isWideCard(
							index
						)
							? 'h-60 sm:h-64'
							: 'h-56'}"
						aria-label="Deschide galeria și detaliile pentru {category.title}"
					>
						<enhanced:img
							src={category.primaryImage.src}
							alt={category.primaryImage.alt}
							class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
						/>

						<!-- Top overlays -->
						<div class="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2">
							<span
								class="inline-flex h-7 w-7 items-center justify-center rounded-md bg-forest-ink font-mono text-xs font-semibold text-white"
							>
								{category.code}
							</span>
							<span
								class="rounded-md border border-stone-line bg-stone-bg/95 px-2.5 py-1 text-[11px] font-semibold text-forest-ink"
							>
								{category.groupLabel}
							</span>
						</div>

						{#if category.gallery.length > 1}
							<span
								class="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full bg-forest-ink/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs"
							>
								<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
									/>
								</svg>
								{category.gallery.length} foto
							</span>
						{/if}
					</button>

					<!-- Card Content -->
					<div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
						<div>
							<h3 class="font-display text-xl font-bold tracking-tight text-forest-ink">
								{category.title}
							</h3>
							<p class="mt-1.5 text-sm font-medium text-brand-green">
								{category.tagline}
							</p>
							<p class="mt-2.5 text-sm leading-relaxed text-muted-ink">
								{category.description}
							</p>

							<!-- Compact Tech Specs -->
							<dl class="mt-4 space-y-1.5 rounded-xl bg-stone-bg/85 p-3.5 text-xs">
								{#each category.specs as spec}
									<div class="flex items-baseline justify-between gap-3">
										<dt class="text-muted-ink">{spec.label}</dt>
										<dd class="text-right font-mono text-[11.5px] font-medium text-forest-ink">
											{spec.value}
										</dd>
									</div>
								{/each}
							</dl>

							<!-- Material tags -->
							<div class="mt-4 flex flex-wrap gap-1.5">
								{#each category.materials as mat}
									<span
										class="rounded-md border border-stone-line bg-white px-2.5 py-1 text-[11px] font-medium text-forest-ink/80"
									>
										{mat}
									</span>
								{/each}
							</div>
						</div>

						<!-- Actions -->
						<div class="mt-5 flex items-center gap-2.5 border-t border-stone-line pt-4">
							<button
								type="button"
								onclick={() =>
									quoteState.prefillFromCatalog(category.quoteType, category.suggestedFilament)}
								class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest-ink px-4 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-safety-orange sm:text-sm"
							>
								<span>Solicită ofertă</span>
								<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
								</svg>
							</button>
							<button
								type="button"
								onclick={() => (selectedCategory = category)}
								class="inline-flex items-center justify-center rounded-xl border border-stone-line bg-stone-bg px-3.5 py-2.5 font-display text-xs font-semibold text-forest-ink transition-colors hover:border-forest-ink sm:text-sm"
							>
								Detalii & poze
							</button>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<BrushModal category={selectedCategory} onclose={() => (selectedCategory = null)} />
