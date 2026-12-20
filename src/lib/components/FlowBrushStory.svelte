<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import periiCentraleGama from '#lib/assets/brushes/perii-centrale-gama.png?enhanced';
	import inelePerieGama from '#lib/assets/brushes/inele-perie-gama.jpg?enhanced';
	import perieBuruieniOtel from '#lib/assets/brushes/perie-buruieni-otel.jpg?enhanced';
	import tamburCasetePpl from '#lib/assets/brushes/tambur-casete-ppl.jpg?enhanced';

	interface StoryChapter {
		id: string;
		step: string;
		eyebrow: string;
		title: string;
		lead: string;
		tags: string[];
		href: string;
		ctaLabel: string;
		image: Picture;
		imageAlt: string;
		imageFit: 'contain' | 'cover';
	}

	const CHAPTERS: StoryChapter[] = [
		{
			id: 'stradale',
			step: '01',
			eyebrow: 'Salubrizare urbană',
			title: 'Perii laterale & centrale pe cotele utilajului tău',
			lead: 'Fire orientate pe sensul de rotație pentru curățare precisă la bordură și rulouri dense PP, PA sau MIX pentru colectare fără dâre.',
			tags: ['Ø 350–1200 mm', 'PP · PA · PET · Mixt', 'Livrare pe model OEM'],
			href: '/perii',
			ctaLabel: 'Vezi periile stradale',
			image: periiCentraleGama,
			imageAlt: 'Perii centrale și laterale pentru automăturătoare stradale',
			imageFit: 'contain'
		},
		{
			id: 'inele',
			step: '02',
			eyebrow: 'Tamburi frontali & iarnă',
			title: 'Inele zig-zag fără distanțiere și inele plate',
			lead: 'Schimbare de două ori mai rapidă pe tambur. Diametre exterioare 310–915 mm, interioare 78–300 mm și distanțiere din plastic sau metal.',
			tags: ['Zig-zag & Plate', 'Grosimi 13–60 mm', '4 scheme de montaj'],
			href: '/perii#tehnica',
			ctaLabel: 'Vezi cotele și distanțierele',
			image: inelePerieGama,
			imageAlt: 'Inele de perie ondulate și plate din PPL și oțel',
			imageFit: 'contain'
		},
		{
			id: 'buruieni',
			step: '03',
			eyebrow: 'Plivire ecologică',
			title: 'Perii pentru buruieni — fără erbicide chimice',
			lead: 'De la oțel ondulat la cabluri împletite de înaltă rezistență și prinderi M12, pentru borduri și pavaje curate mecanic.',
			tags: ['3 trepte agresivitate', 'Cablu oțel armat', 'Discuri suport metalice'],
			href: '/perii',
			ctaLabel: 'Vezi periile de vegetație',
			image: perieBuruieniOtel,
			imageAlt: 'Perie de buruieni cu mănunchiuri din oțel și manșoane de protecție',
			imageFit: 'contain'
		},
		{
			id: 'aeroport',
			step: '04',
			eyebrow: 'Performanță & liniște',
			title: 'Casete aeroportuare & tehnologie Silent Sweeping',
			lead: 'Casete calibrate (Straight / Wave) pentru piste de mare viteză și fire metalice îmbrăcate care reduc zgomotul la măturarea nocturnă.',
			tags: ['Casete L / ZH-ST', 'Oțel dublu îmbrăcat', 'Durată extinsă'],
			href: '/perii',
			ctaLabel: 'Explorează toată gama',
			image: tamburCasetePpl,
			imageAlt: 'Tambur cu casete de perie PPL pentru aeroporturi și deszăpezire',
			imageFit: 'cover'
		}
	];

	let activeIndex = $state(0);
	let stepEls: (HTMLElement | null)[] = [];

	$effect(() => {
		if (typeof IntersectionObserver === 'undefined') return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
						if (!Number.isNaN(idx)) {
							activeIndex = idx;
						}
					}
				}
			},
			{
				rootMargin: '-38% 0px -42% 0px',
				threshold: 0.1
			}
		);

		for (const el of stepEls) {
			if (el) observer.observe(el);
		}

		return () => observer.disconnect();
	});

	function scrollToChapter(idx: number) {
		activeIndex = idx;
		stepEls[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
	}
</script>

<section aria-label="Soluții de perii pe aplicații" class="py-16 sm:py-24 lg:py-28">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Compact Section Intro -->
		<div class="max-w-2xl">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
				Specializarea noastră principală
			</p>
			<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-4xl">
				Patru aplicații. O singură sursă pentru toate periile.
			</h2>
		</div>

		<!-- Desktop Sticky Scrollytelling Flow / Mobile Clean Cards -->
		<div class="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
			<!-- Left Sticky Visual Stage (Desktop) -->
			<div class="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
				<div class="overflow-hidden rounded-3xl border border-stone-line bg-white shadow-lg">
					<!-- Progress Header -->
					<div class="flex items-center justify-between border-b border-stone-line/80 px-6 py-4">
						<span class="font-mono text-xs font-semibold tracking-wider text-forest-ink uppercase">
							{CHAPTERS[activeIndex].step} / 04 · {CHAPTERS[activeIndex].eyebrow}
						</span>
						<div class="flex items-center gap-1.5" role="tablist" aria-label="Capitole perii">
							{#each CHAPTERS as ch, i}
								<button
									type="button"
									role="tab"
									aria-selected={activeIndex === i}
									aria-label="Afișează {ch.title}"
									onclick={() => scrollToChapter(i)}
									class="h-2 rounded-full transition-all duration-300 {activeIndex === i
										? 'w-7 bg-safety-orange'
										: 'w-2 bg-stone-line hover:bg-forest-ink/40'}"
								></button>
							{/each}
						</div>
					</div>

					<!-- Crossfading Studio Visual Stage -->
					<div class="relative h-[430px] w-full overflow-hidden bg-white">
						{#each CHAPTERS as ch, i (ch.id)}
							<div
								class="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out {ch.imageFit ===
								'contain'
									? 'p-8'
									: ''} {activeIndex === i
									? 'scale-100 opacity-100'
									: 'pointer-events-none scale-[0.97] opacity-0'}"
								aria-hidden={activeIndex !== i}
							>
								<enhanced:img
									src={ch.image}
									alt={ch.imageAlt}
									class={ch.imageFit === 'contain'
										? 'max-h-full max-w-full object-contain'
										: 'h-full w-full object-cover'}
								/>
							</div>
						{/each}
					</div>

					<!-- Bottom Subtle Bar -->
					<div class="flex items-center justify-between border-t border-stone-line/80 bg-stone-bg/70 px-6 py-3.5 text-xs">
						<span class="font-medium text-muted-ink">Derulați pentru a vedea fiecare categorie</span>
						<a
							href={CHAPTERS[activeIndex].href}
							class="font-display font-bold text-safety-orange hover:underline"
						>
							{CHAPTERS[activeIndex].ctaLabel} →
						</a>
					</div>
				</div>
			</div>

			<!-- Right Flowing Story Chapters -->
			<div class="space-y-6 lg:col-span-6 lg:space-y-12">
				{#each CHAPTERS as chapter, i (chapter.id)}
					<article
						bind:this={stepEls[i]}
						data-step-index={i}
						class="flex flex-col justify-center rounded-3xl border bg-white p-6 transition-all duration-300 sm:p-8 lg:min-h-[400px] {activeIndex ===
						i
							? 'border-forest-ink/35 shadow-md'
							: 'border-stone-line lg:opacity-65'}"
					>
						<!-- Mobile inline visual -->
						<div class="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-stone-line/70 bg-white lg:hidden {chapter.imageFit === 'contain' ? 'p-4' : ''}">
							<enhanced:img
								src={chapter.image}
								alt={chapter.imageAlt}
								class={chapter.imageFit === 'contain'
									? 'max-h-full max-w-full object-contain'
									: 'h-full w-full object-cover'}
							/>
						</div>

						<div class="flex items-center gap-3">
							<span
								class="inline-flex h-9 w-9 items-center justify-center rounded-xl font-mono text-xs font-semibold transition-colors {activeIndex ===
								i
									? 'bg-safety-orange text-white'
									: 'bg-forest-ink text-white'}"
							>
								{chapter.step}
							</span>
							<span class="font-display text-xs font-bold tracking-[0.14em] text-brand-green uppercase">
								{chapter.eyebrow}
							</span>
						</div>

						<h3 class="mt-4 font-display text-2xl font-bold tracking-tight text-forest-ink sm:text-3xl">
							{chapter.title}
						</h3>

						<p class="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">
							{chapter.lead}
						</p>

						<div class="mt-5 flex flex-wrap gap-2">
							{#each chapter.tags as tag}
								<span
									class="rounded-full border border-stone-line bg-stone-bg px-3 py-1 font-display text-xs font-semibold text-forest-ink"
								>
									{tag}
								</span>
							{/each}
						</div>

						<div class="mt-7">
							<a
								href={chapter.href}
								class="inline-flex items-center gap-2 font-display text-sm font-bold text-forest-ink transition-colors hover:text-safety-orange"
							>
								<span>{chapter.ctaLabel}</span>
								<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
									<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
								</svg>
							</a>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
