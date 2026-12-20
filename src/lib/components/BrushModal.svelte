<script lang="ts">
	import type { BrushCategory } from '#lib/data/brushes';
	import { COMPANY, buildWhatsAppUrl } from '#lib/data/company';
	import { quoteState } from '#lib/state/quote.svelte';

	interface Props {
		category: BrushCategory | null;
		onclose: () => void;
	}

	let { category, onclose }: Props = $props();
	let activeIndex = $state(0);

	$effect(() => {
		if (category) {
			activeIndex = 0;
		}
	});

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && category) {
			onclose();
		}
	}

	function requestOffer() {
		if (!category) return;
		const type = category.quoteType;
		const filament = category.suggestedFilament;
		onclose();
		quoteState.prefillFromCatalog(type, filament);
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if category}
	{@const currentImage = category.gallery[activeIndex] ?? category.primaryImage}
	{@const whatsappHref = buildWhatsAppUrl(
		`Bună ziua! Doresc o ofertă pentru: ${category.title}.`
	)}

	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 p-4 backdrop-blur-sm sm:p-6"
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-brush-title"
	>
		<!-- Backdrop click target -->
		<button
			type="button"
			class="fixed inset-0 cursor-default"
			onclick={onclose}
			aria-label="Închide fereastra"
			tabindex="-1"
		></button>

		<div
			class="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-stone-line bg-white shadow-2xl"
		>
			<!-- Top bar -->
			<div
				class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-stone-line bg-white/95 px-5 py-4 backdrop-blur sm:px-7"
			>
				<div class="flex items-center gap-3">
					<span
						class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-forest-ink font-display text-xs font-bold text-white"
					>
						{category.code}
					</span>
					<div>
						<span class="block text-[11px] font-semibold tracking-wider text-brand-green uppercase">
							{category.groupLabel}
						</span>
						<h3
							id="modal-brush-title"
							class="font-display text-lg font-bold tracking-tight text-forest-ink sm:text-xl"
						>
							{category.title}
						</h3>
					</div>
				</div>

				<button
					type="button"
					onclick={onclose}
					class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-line text-forest-ink transition-colors hover:bg-stone-bg"
					aria-label="Închide detaliile"
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
					</svg>
				</button>
			</div>

			<!-- Body -->
			<div class="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
				<!-- Left: Gallery -->
				<div class="lg:col-span-6">
					<div
						class="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-stone-line bg-white p-4"
					>
						<enhanced:img
							src={currentImage.src}
							alt={currentImage.alt}
							class="max-h-full max-w-full object-contain"
						/>
						{#if currentImage.isSchematic}
							<span
								class="absolute top-3 left-3 rounded-md bg-forest-ink px-2.5 py-1 font-display text-[11px] font-semibold tracking-wider text-white uppercase"
							>
								Schiță tehnică
							</span>
						{/if}
					</div>
					<p class="mt-2 text-xs text-muted-ink">{currentImage.caption}</p>

					{#if category.gallery.length > 1}
						<div class="mt-3 grid grid-cols-4 gap-2">
							{#each category.gallery as img, idx}
								<button
									type="button"
									onclick={() => (activeIndex = idx)}
									class="flex aspect-square items-center justify-center overflow-hidden rounded-lg border bg-white p-1.5 transition-all {activeIndex ===
									idx
										? 'border-safety-orange ring-2 ring-safety-orange/25'
										: 'border-stone-line hover:border-forest-ink/40'}"
									aria-label="Afișează fotografia {idx + 1}: {img.caption}"
								>
									<enhanced:img
										src={img.src}
										alt={img.alt}
										class="max-h-full max-w-full object-contain"
									/>
								</button>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Right: Tech details -->
				<div class="flex flex-col justify-between gap-5 lg:col-span-6">
					<div class="space-y-4">
						<p class="text-sm leading-relaxed text-muted-ink">
							{category.description}
						</p>

						{#if category.technicalHighlight}
							<div class="rounded-xl border border-safety-orange/25 bg-safety-orange/6 px-4 py-3 text-xs leading-relaxed text-forest-ink">
								<span class="font-display font-bold text-safety-orange">Notă tehnică: </span>
								{category.technicalHighlight}
							</div>
						{/if}

						<!-- Technical specs -->
						<div class="rounded-xl border border-stone-line bg-stone-bg p-4">
							<h4 class="font-display text-xs font-bold tracking-wider text-forest-ink uppercase">
								Specificații uzuale
							</h4>
							<dl class="mt-3 space-y-2 text-sm">
								{#each category.specs as spec}
									<div class="flex flex-col justify-between gap-1 border-b border-stone-line/70 pb-2 last:border-b-0 last:pb-0 sm:flex-row">
										<dt class="text-muted-ink">{spec.label}</dt>
										<dd class="font-display font-semibold text-forest-ink sm:text-right">{spec.value}</dd>
									</div>
								{/each}
							</dl>
						</div>

						<!-- Applications -->
						<div>
							<h4 class="font-display text-xs font-bold tracking-wider text-forest-ink uppercase">
								Aplicații recomandate
							</h4>
							<ul class="mt-2 space-y-1.5 text-sm text-muted-ink">
								{#each category.applications as app}
									<li class="flex items-start gap-2">
										<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green"></span>
										<span>{app}</span>
									</li>
								{/each}
							</ul>
						</div>

						<!-- Compatible machines -->
						<div class="rounded-xl border border-brand-green/20 bg-brand-green-soft/60 px-4 py-3">
							<span class="block font-display text-[11px] font-bold tracking-wider text-brand-green uppercase">
								Exemple de compatibilitate
							</span>
							<p class="mt-1 text-xs leading-relaxed text-forest-ink/85">
								{category.compatibleExamples}
							</p>
						</div>
					</div>

					<!-- Actions -->
					<div class="flex flex-col gap-2.5 border-t border-stone-line pt-4 sm:flex-row">
						<button
							type="button"
							onclick={requestOffer}
							class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-safety-orange px-4 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-safety-orange-hover"
						>
							<span>Solicită ofertă pentru acest tip</span>
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
							</svg>
						</button>
						<a
							href={whatsappHref}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-line bg-stone-bg px-4 py-3 font-display text-sm font-semibold text-forest-ink transition-colors hover:border-brand-green hover:text-brand-green"
						>
							<span>WhatsApp {COMPANY.phoneDisplay}</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}
