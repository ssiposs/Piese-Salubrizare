<script lang="ts">
	import periiLateraleGama from '#lib/assets/brushes/perii-laterale-gama.png?enhanced';
	import { COMPANY, buildWhatsAppUrl } from '#lib/data/company';

	const quickPhotoWhatsapp = buildWhatsAppUrl(
		'Bună ziua! Vă trimit o fotografie cu peria / utilajul nostru pentru ofertă.'
	);
</script>

<section class="bg-tech-grid relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-18 lg:pb-22">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
			<!-- Left Editorial Hook -->
			<div class="lg:col-span-6">
				<div
					class="inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-white px-3.5 py-1.5 shadow-2xs"
				>
					<span class="h-2 w-2 rounded-full bg-brand-green"></span>
					<span class="font-display text-[11px] font-bold tracking-[0.14em] text-forest-ink uppercase">
						Specialist perii salubrizare · Din {COMPANY.foundedYear}
					</span>
				</div>

				<h1
					class="mt-6 font-display text-4xl leading-[1.04] font-bold tracking-[-0.03em] text-forest-ink sm:text-5xl xl:text-[3.75rem]"
				>
					Perii industriale pentru
					<span class="text-safety-orange">orice automăturătoare.</span>
				</h1>

				<p class="mt-5 max-w-lg text-base leading-relaxed text-muted-ink sm:text-lg">
					Perii profesionale, calitate verificată. Identificare tehnică precisă & livrare rapidă în
					România — după modelul utilajului, dimensiuni sau o fotografie pe WhatsApp.
				</p>

				<!-- 2 Clean Primary Actions -->
				<div class="mt-8 flex flex-wrap items-center gap-3">
					<a
						href="/perii"
						class="inline-flex items-center gap-2 rounded-xl bg-safety-orange px-6 py-3.5 font-display text-sm font-bold text-white shadow-sm transition-colors hover:bg-safety-orange-hover"
					>
						<span>Explorează periile</span>
						<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
							<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
						</svg>
					</a>
					<a
						href={quickPhotoWhatsapp}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-xl bg-forest-ink px-5 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-green"
					>
						<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path
								d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4"
							/>
						</svg>
						<span>Trimite poză pe WhatsApp</span>
					</a>
				</div>

				<p class="mt-5 text-sm text-muted-ink">
					Sau completează direct
					<a
						href="/contact#oferta"
						class="font-display font-semibold text-forest-ink underline decoration-stone-line underline-offset-4 transition-colors hover:text-safety-orange"
					>
						formularul de ofertă →
					</a>
				</p>
			</div>

			<!-- Right Single Clean Studio Visual -->
			<div class="lg:col-span-6">
				<div class="overflow-hidden rounded-3xl border border-stone-line bg-white p-6 shadow-lg sm:p-8">
					<div class="flex items-center justify-between gap-3 border-b border-stone-line/70 pb-4">
						<span class="font-display text-xs font-bold tracking-[0.14em] text-brand-green uppercase">
							PPL · PET · Oțel · Silent Sweeping
						</span>
						<span class="rounded-full bg-stone-bg px-3 py-1 font-display text-xs font-bold text-forest-ink">
							15+ mărci UE
						</span>
					</div>

					<div class="flex h-64 items-center justify-center py-5 sm:h-80">
						<enhanced:img
							src={periiLateraleGama}
							alt="Perii laterale profesionale pentru automăturătoare stradale — Madi Auto Clean"
							class="max-h-full max-w-full object-contain"
							loading="eager"
							fetchpriority="high"
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
