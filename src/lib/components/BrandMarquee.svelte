<script lang="ts">
	import { SWEEPER_BRANDS } from '#lib/data/brands';
</script>

<section aria-label="Mărci de utilaje compatibile" class="overflow-hidden border-b border-stone-line bg-stone-muted/60 py-10">
	<div class="mx-auto mb-5 flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
		<span class="font-display text-xs font-bold tracking-[0.16em] text-muted-ink uppercase">
			Compatibile cu toate mărcile majore de automăturătoare
		</span>
		<a
			href="/perii#tehnica"
			class="font-display text-xs font-bold text-brand-green hover:text-safety-orange"
		>
			Deschide selectorul pe mărci →
		</a>
	</div>

	<div class="relative overflow-hidden">
		<div class="animate-marquee items-center gap-4 px-4">
			{#each [...SWEEPER_BRANDS, ...SWEEPER_BRANDS] as brand, idx (brand.id + '-' + idx)}
				<a
					href="/perii#tehnica"
					class="inline-flex h-12 shrink-0 items-center gap-2.5 rounded-xl border border-stone-line bg-white px-5 transition-colors hover:border-safety-orange"
					title="Perii compatibile {brand.name}"
				>
					{#if brand.logo}
						<img
							src={brand.logo}
							alt="Logo {brand.name}"
							class="h-6 w-auto max-w-[110px] object-contain"
							loading="lazy"
						/>
					{:else}
						<span class="h-1.5 w-1.5 rounded-full bg-brand-green"></span>
						<span class="font-display text-sm font-bold text-forest-ink">{brand.name}</span>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</section>
