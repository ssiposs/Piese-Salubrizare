<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import perieLateralaMixtaHako from '#lib/assets/brushes/perie-laterala-mixta-hako.jpg?enhanced';
	import periiCentraleGama from '#lib/assets/brushes/perii-centrale-gama.png?enhanced';
	import ineleOndulatePplVerde from '#lib/assets/brushes/inele-ondulate-ppl-verde.jpg?enhanced';
	import perieBuruieniOtel from '#lib/assets/brushes/perie-buruieni-otel.jpg?enhanced';

	interface BrushCard {
		title: string;
		spec: string;
		href: string;
		image: Picture;
		alt: string;
		fit: 'contain' | 'cover';
	}

	const MAIN_BRUSHES: BrushCard[] = [
		{
			title: 'Perii laterale',
			spec: 'Disc & segmente · Ø 350–1200 mm',
			href: '/perii',
			image: perieLateralaMixtaHako,
			alt: 'Perie laterală mixtă PPL și oțel plat pentru automăturătoare',
			fit: 'contain'
		},
		{
			title: 'Perii centrale rulou',
			spec: 'PP, PA & Mixt · cote OEM',
			href: '/perii',
			image: periiCentraleGama,
			alt: 'Perii centrale cilindrice rulou pentru automăturătoare',
			fit: 'contain'
		},
		{
			title: 'Inele zig-zag & plate',
			spec: 'Diametre uzuale · pe cotele axului',
			href: '/perii#tehnica',
			image: ineleOndulatePplVerde,
			alt: 'Inele de perie ondulate zig-zag din polipropilenă',
			fit: 'cover'
		},
		{
			title: 'Perii buruieni',
			spec: 'Oțel & cablu · fără erbicide',
			href: '/perii',
			image: perieBuruieniOtel,
			alt: 'Perie pentru îndepărtarea mecanică a buruienilor cu mănunchiuri de oțel',
			fit: 'contain'
		}
	];
</script>

<section aria-label="Gama principală de perii" class="py-14 sm:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Specializarea noastră
				</p>
				<h2 class="mt-1.5 font-display text-2xl font-bold tracking-tight text-forest-ink sm:text-3xl">
					Principalele tipuri de perii
				</h2>
			</div>
			<a
				href="/perii"
				class="inline-flex items-center gap-1.5 font-display text-sm font-bold text-safety-orange transition-colors hover:text-safety-orange-hover"
			>
				<span>Vezi toate cele 7 categorii</span>
				<span aria-hidden="true">→</span>
			</a>
		</div>

		<!-- 4 Clean Static Product Cards -->
		<div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each MAIN_BRUSHES as item}
				<a
					href={item.href}
					class="group flex flex-col overflow-hidden rounded-2xl border border-stone-line bg-white transition-all hover:-translate-y-0.5 hover:border-safety-orange/60 hover:shadow-md"
				>
					<div
						class="flex h-48 items-center justify-center overflow-hidden border-b border-stone-line/60 bg-stone-bg/50 {item.fit ===
						'contain'
							? 'p-5'
							: ''}"
					>
						<enhanced:img
							src={item.image}
							alt={item.alt}
							class="{item.fit === 'contain'
								? 'max-h-full max-w-full object-contain'
								: 'h-full w-full object-cover'} transition-transform duration-300 group-hover:scale-105"
							loading="lazy"
						/>
					</div>
					<div class="flex flex-1 flex-col justify-between p-4">
						<div>
							<h3
								class="font-display text-base font-bold text-forest-ink transition-colors group-hover:text-safety-orange"
							>
								{item.title}
							</h3>
							<p class="mt-1 text-xs text-muted-ink">
								{item.spec}
							</p>
						</div>
					</div>
				</a>
			{/each}
		</div>

		<!-- Compact 1-Row Complementary Spare Parts Strip -->
		<div
			class="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-forest-ink px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6"
		>
			<div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
				<span
					class="rounded-md bg-safety-orange/15 px-2 py-0.5 font-display text-[11px] font-bold tracking-wider text-safety-orange uppercase"
				>
					Pe lângă perii
				</span>
				<span class="text-white/85">
					Furtunuri de aspirație, protecții In-liner, pompe, hidromotoare și garnituri — identificate după marcă sau cod OEM.
				</span>
			</div>
			<a
				href="/piese"
				class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 font-display text-xs font-bold text-forest-ink transition-colors hover:bg-stone-bg sm:text-sm"
			>
				<span>Vezi piese de schimb</span>
				<span aria-hidden="true">→</span>
			</a>
		</div>
	</div>
</section>
