<script lang="ts">
	import { FACT_STRIP } from '#lib/content/ro';
</script>

<section aria-label="Repere Madi Auto Clean" class="bg-forest-ink bg-tech-grid-dark text-white">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-2 gap-x-6 gap-y-4 py-5 sm:py-6 lg:grid-cols-4 lg:divide-x lg:divide-white/10 lg:gap-0">
			{#each FACT_STRIP as fact}
				<div class="lg:px-6 lg:first:pl-0 lg:last:pr-0">
					<p class="font-display text-xl font-bold tracking-tight text-safety-orange sm:text-2xl">
						{fact.value}
					</p>
					<p class="mt-0.5 text-xs font-medium text-white/80 sm:text-sm">
						{fact.label}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
