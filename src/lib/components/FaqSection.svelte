<script lang="ts">
	import { FAQ_ITEMS } from '#lib/content/ro';

	let openIndex = $state<number | null>(0);

	function toggle(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section id="intrebari" class="border-t border-stone-line bg-white py-16 sm:py-20">
	<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
		<div class="text-center">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
				Întrebări frecvente
			</p>
			<h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-forest-ink sm:text-3xl">
				Răspunsuri rapide despre identificare, materiale și livrare
			</h2>
		</div>

		<div class="mt-9 divide-y divide-stone-line rounded-2xl border border-stone-line bg-stone-bg/50">
			{#each FAQ_ITEMS as item, index}
				<div>
					<button
						type="button"
						onclick={() => toggle(index)}
						aria-expanded={openIndex === index}
						class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
					>
						<span class="font-display text-sm font-bold text-forest-ink sm:text-base">
							{item.question}
						</span>
						<span
							class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-line bg-white text-forest-ink transition-transform duration-200 {openIndex ===
							index
								? 'rotate-45 border-safety-orange text-safety-orange'
								: ''}"
							aria-hidden="true"
						>
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
							</svg>
						</span>
					</button>

					{#if openIndex === index}
						<div class="px-5 pb-5 text-sm leading-relaxed text-muted-ink sm:px-6">
							{item.answer}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>
