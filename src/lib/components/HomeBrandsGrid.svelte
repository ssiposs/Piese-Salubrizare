<script lang="ts">
	import { SWEEPER_BRANDS } from '#lib/data/brands';
</script>

<section aria-label="Mărci de utilaje compatibile" class="border-y border-stone-line bg-white py-12 sm:py-14">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<p class="font-display text-xs font-bold tracking-[0.16em] text-muted-ink uppercase">
					Compatibilitate utilaje
				</p>
				<h2 class="mt-1 font-display text-xl font-bold tracking-tight text-forest-ink sm:text-2xl">
					Perii pentru toate mărcile majore de automăturătoare
				</h2>
			</div>
			<a
				href="/perii#tehnica"
				class="inline-flex items-center gap-1.5 font-display text-xs font-bold text-brand-green transition-colors hover:text-safety-orange sm:text-sm"
			>
				<span>Caută perii după marcă</span>
				<span aria-hidden="true">→</span>
			</a>
		</div>

		<!-- Calm Static OEM Brand Logo Grid (all 14 brands with logos) -->
		<div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
			{#each SWEEPER_BRANDS as brand}
				<a
					href="/perii#tehnica"
					class="group flex h-16 items-center justify-center rounded-xl border border-stone-line bg-stone-bg/45 px-3 transition-colors hover:border-safety-orange hover:bg-white"
					title="Perii compatibile {brand.name}"
				>
					{#if brand.logo}
						<img
							src={brand.logo}
							alt="Logo {brand.name}"
							class="max-h-7 max-w-full object-contain opacity-85 transition-opacity group-hover:opacity-100"
							loading="lazy"
						/>
					{:else}
						<span class="font-display text-xs font-bold text-forest-ink">{brand.name}</span>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</section>
