<script lang="ts">
	import { PROCESS_STEPS } from '#lib/content/ro';
</script>

<section id="proces" class="border-t border-stone-line bg-white py-16 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="max-w-2xl">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
				Cum funcționează
			</p>
			<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-4xl">
				De la modelul utilajului la peria corectă, în 3 pași simpli
			</h2>
			<p class="mt-3 text-base leading-relaxed text-muted-ink">
				Eliminăm comenzile greșite și căutările prin zeci de cataloage. Verificăm tehnic fiecare
				reper înainte de livrare.
			</p>
		</div>

		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each PROCESS_STEPS as item}
				<div
					class="relative flex flex-col justify-between rounded-2xl border border-stone-line bg-stone-bg/75 p-6 sm:p-7"
				>
					<div>
						<span
							class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-ink font-display text-base font-bold text-safety-orange"
						>
							{item.step}
						</span>
						<h3 class="mt-5 font-display text-xl font-bold tracking-tight text-forest-ink">
							{item.title}
						</h3>
						<p class="mt-2.5 text-sm leading-relaxed text-muted-ink">
							{item.description}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
