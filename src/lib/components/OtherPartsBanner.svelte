<script lang="ts">
	import sweeperAssemblyImg from '#lib/assets/company/ansamblu-perie-automaturatoare.jpg?enhanced';
	import { SPARE_PART_GROUPS } from '#lib/content/ro';
	import { COMPANY } from '#lib/data/company';
	import { quoteState } from '#lib/state/quote.svelte';
</script>

<section id="piese" aria-label="Piese de schimb complementare pentru tehnologia de măturare" class="bg-forest-ink py-16 text-white sm:py-22">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Top Header + Mechanical Assembly Feature -->
		<div class="grid items-center gap-8 lg:grid-cols-12">
			<div class="lg:col-span-7">
				<span class="font-display text-xs font-bold tracking-[0.16em] text-safety-orange uppercase">
					{COMPANY.tagline} · ONE-STOP-SHOP SALUBRIZARE
				</span>
				<h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
					Pe lângă perii — furnizăm și piesele de uzură pentru întreaga tehnologie de măturare
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
					Pentru reviziile sezoniere sau intervențiile rapide, puteți comanda de la același
					furnizor atât periile, cât și piesele complementare de aspirație, protecție anti-uzură,
					etanșare și acționare hidraulică — identificate după modelul utilajului sau cod OEM.
				</p>

				<div class="mt-6 flex flex-wrap items-center gap-3">
					<button
						type="button"
						onclick={() =>
							quoteState.prefillFromCatalog(
								'Set complet perii + piese de uzură',
								'Recomandare tehnică'
							)}
						class="inline-flex items-center gap-2 rounded-xl bg-safety-orange px-5 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-safety-orange-hover"
					>
						<span>Cere ofertă perii + piese de schimb</span>
						<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
						</svg>
					</button>
					<span class="text-xs text-white/65">
						Identificare după marcă, serie șasiu sau cod piesă
					</span>
				</div>
			</div>

			<div class="lg:col-span-5">
				<div class="overflow-hidden rounded-2xl border border-white/15 bg-forest-surface">
					<enhanced:img
						src={sweeperAssemblyImg}
						alt="Ansamblu perie laterală, hidromotor, sistem stropire și furtun de aspirație pe automăturătoare stradală"
						class="h-64 w-full object-cover object-center sm:h-72"
					/>
					<div class="flex items-center justify-between gap-3 px-4 py-3 text-xs text-white/75">
						<span>Perie, hidromotor, stropire & tubulatură aspirație</span>
						<span class="font-display font-semibold text-emerald-300">1 livrare · 1 factură</span>
					</div>
				</div>
			</div>
		</div>

		<!-- 6 Structured Sweeping Technology Spare Parts Groups (Spekking-inspired) -->
		<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each SPARE_PART_GROUPS as group}
				<div class="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/5 p-5 transition-colors hover:border-white/25 hover:bg-white/8">
					<div>
						<div class="flex items-center gap-2.5">
							<span class="inline-flex h-7 w-7 items-center justify-center rounded-md bg-safety-orange/20 font-display text-xs font-bold text-safety-orange">
								{group.code}
							</span>
							<span class="text-[11px] font-medium text-emerald-300">{group.subtitle}</span>
						</div>
						<h3 class="mt-3 font-display text-base font-bold text-white">
							{group.title}
						</h3>
						<ul class="mt-3 space-y-1.5 text-xs leading-relaxed text-white/75">
							{#each group.items as item}
								<li class="flex items-start gap-2">
									<span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-safety-orange"></span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
