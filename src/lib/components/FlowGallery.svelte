<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';

	import ineleOndulatePplVerde from '#lib/assets/brushes/inele-ondulate-ppl-verde.jpg?enhanced';
	import perieBuruieniOtel from '#lib/assets/brushes/perie-buruieni-otel.jpg?enhanced';
	import perieLateralaMixtaHako from '#lib/assets/brushes/perie-laterala-mixta-hako.jpg?enhanced';
	import perieCentralaGalbenaPpl from '#lib/assets/brushes/perie-centrala-galbena-ppl.jpg?enhanced';
	import perieLateralaOtelTuchel from '#lib/assets/brushes/perie-laterala-otel-tuchel.jpg?enhanced';
	import inelePerieSet from '#lib/assets/brushes/inele-perie-set.jpg?enhanced';

	import tamburCasetePpl from '#lib/assets/brushes/tambur-casete-ppl.jpg?enhanced';
	import silentBristleImg from '#lib/assets/company/fire-silent-sweeping-detaliu.jpg?enhanced';
	import perieLateralaAlbastraNilfisk from '#lib/assets/brushes/perie-laterala-albastra-nilfisk.jpg?enhanced';
	import consultantaPeriiIfat from '#lib/assets/company/consultanta-perii-ifat.jpg?enhanced';
	import echipaBucherIfat from '#lib/assets/company/echipa-bucher-ifat.jpg?enhanced';
	import ansambluPerie from '#lib/assets/company/ansamblu-perie-automaturatoare.jpg?enhanced';

	interface GalleryPhoto {
		id: string;
		src: Picture;
		alt: string;
		title: string;
		tag: string;
		fit: 'contain' | 'cover';
	}

	const ROW_ONE: GalleryPhoto[] = [
		{
			id: 'inele-verde',
			src: ineleOndulatePplVerde,
			alt: 'Inele de perie ondulate zig-zag din PPL verde',
			title: 'Inele ondulate zig-zag PPL',
			tag: 'Inele & Tamburi',
			fit: 'cover'
		},
		{
			id: 'buruieni-otel',
			src: perieBuruieniOtel,
			alt: 'Perie pentru buruieni cu mănunchiuri de oțel și manșoane',
			title: 'Perie buruieni cu mănunchiuri armate',
			tag: 'Buruieni & Vegetație',
			fit: 'contain'
		},
		{
			id: 'laterala-hako',
			src: perieLateralaMixtaHako,
			alt: 'Perie laterală mixtă PPL galben și oțel plat Hako CM650',
			title: 'Perie laterală mixtă PPL + oțel',
			tag: 'Perii laterale',
			fit: 'contain'
		},
		{
			id: 'centrala-galbena',
			src: perieCentralaGalbenaPpl,
			alt: 'Perie centrală cilindrică rulou PPL galben',
			title: 'Perie centrală rulou PPL',
			tag: 'Perii centrale',
			fit: 'contain'
		},
		{
			id: 'laterala-tuchel',
			src: perieLateralaOtelTuchel,
			alt: 'Perie laterală 100% oțel plat Tuchel D350',
			title: 'Perie laterală 100% oțel plat',
			tag: 'Heavy-Duty',
			fit: 'contain'
		},
		{
			id: 'inele-set',
			src: inelePerieSet,
			alt: 'Set inele de perie PPL cu pinteni de antrenare',
			title: 'Set inele PPL cu miez metalic',
			tag: 'Inele & Distanțiere',
			fit: 'contain'
		}
	];

	const ROW_TWO: GalleryPhoto[] = [
		{
			id: 'tambur-casete',
			src: tamburCasetePpl,
			alt: 'Tambur cu casete de perie PPL pentru piste aeroportuare',
			title: 'Sistem casete PPL pe tambur',
			tag: 'Aeroport & Iarnă',
			fit: 'cover'
		},
		{
			id: 'silent-detaliu',
			src: silentBristleImg,
			alt: 'Verificare detaliată fire Silent Sweeping din oțel dublu îmbrăcat',
			title: 'Fire Silent Sweeping — verificare la sursă',
			tag: 'Calitate UE',
			fit: 'cover'
		},
		{
			id: 'laterala-nilfisk',
			src: perieLateralaAlbastraNilfisk,
			alt: 'Perie laterală cu fire PPL albastre și suport lemn stratificat',
			title: 'Perie laterală suport lemn stratificat',
			tag: 'Perii laterale',
			fit: 'contain'
		},
		{
			id: 'ifat-perii',
			src: consultantaPeriiIfat,
			alt: 'Consultanță și selecție de perii la IFAT München 2026',
			title: 'Selecție directă de perii · IFAT München',
			tag: 'IFAT 2026',
			fit: 'cover'
		},
		{
			id: 'ifat-bucher',
			src: echipaBucherIfat,
			alt: 'Echipa Madi Auto Clean lângă utilaj Bucher MaxPowa la IFAT',
			title: 'Parteneriate tehnice pentru flote moderne',
			tag: 'IFAT 2026',
			fit: 'cover'
		},
		{
			id: 'ansamblu-faun',
			src: ansambluPerie,
			alt: 'Ansamblu perie laterală, hidromotor și furtun aspirație automăturătoare',
			title: 'Ansamblu perie, hidraulică & aspirație',
			tag: 'Piese & Sisteme',
			fit: 'cover'
		}
	];

	const ALL_PHOTOS: GalleryPhoto[] = [...ROW_ONE, ...ROW_TWO];

	let lightboxIndex = $state<number | null>(null);

	let activePhoto = $derived(lightboxIndex !== null ? ALL_PHOTOS[lightboxIndex] : null);

	function openPhoto(photoId: string) {
		const idx = ALL_PHOTOS.findIndex((p) => p.id === photoId);
		if (idx !== -1) lightboxIndex = idx;
	}

	function closeLightbox() {
		lightboxIndex = null;
	}

	function stepLightbox(delta: number) {
		if (lightboxIndex === null) return;
		lightboxIndex = (lightboxIndex + delta + ALL_PHOTOS.length) % ALL_PHOTOS.length;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (lightboxIndex === null) return;
		if (event.key === 'Escape') closeLightbox();
		else if (event.key === 'ArrowRight') stepLightbox(1);
		else if (event.key === 'ArrowLeft') stepLightbox(-1);
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<section aria-label="Galerie foto perii și activitate" class="overflow-hidden bg-forest-ink py-16 text-white sm:py-22">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<p class="font-mono text-xs font-semibold tracking-[0.16em] text-safety-orange uppercase">
					Galerie reală · Produse & IFAT München
				</p>
				<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
					Calitatea firelor, văzută de aproape
				</h2>
			</div>
			<p class="max-w-sm text-xs leading-relaxed text-white/65 sm:text-right">
				Fotografii reale din portofoliul nostru de perii și de la târgul IFAT München. Faceți click
				pe orice imagine pentru mărire.
			</p>
		</div>
	</div>

	<!-- Row 1: Continuous Glide Left -->
	<div class="mt-10 overflow-hidden">
		<div class="animate-marquee-slow gap-4 px-4">
			{#each [...ROW_ONE, ...ROW_ONE] as photo, i (photo.id + '-r1-' + i)}
				<button
					type="button"
					onclick={() => openPhoto(photo.id)}
					class="group relative h-56 w-72 shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-white text-left transition-transform duration-300 hover:-translate-y-1 sm:h-64 sm:w-84"
					aria-label="Mărește fotografia: {photo.title}"
				>
					<div class="flex h-full w-full items-center justify-center {photo.fit === 'contain' ? 'p-5' : ''}">
						<enhanced:img
							src={photo.src}
							alt={photo.alt}
							class={photo.fit === 'contain'
								? 'max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105'
								: 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'}
							loading="lazy"
						/>
					</div>

					<div
						class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/55 to-transparent p-4 pt-10 opacity-95 transition-opacity"
					>
						<span class="block font-mono text-[10px] font-semibold tracking-wider text-safety-orange uppercase">
							{photo.tag}
						</span>
						<span class="mt-0.5 block font-display text-sm font-bold text-white">
							{photo.title}
						</span>
					</div>
				</button>
			{/each}
		</div>
	</div>

	<!-- Row 2: Continuous Glide Right (Opposite Flow) -->
	<div class="mt-4 overflow-hidden">
		<div class="animate-marquee-reverse gap-4 px-4">
			{#each [...ROW_TWO, ...ROW_TWO] as photo, i (photo.id + '-r2-' + i)}
				<button
					type="button"
					onclick={() => openPhoto(photo.id)}
					class="group relative h-56 w-72 shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-white text-left transition-transform duration-300 hover:-translate-y-1 sm:h-64 sm:w-84"
					aria-label="Mărește fotografia: {photo.title}"
				>
					<div class="flex h-full w-full items-center justify-center {photo.fit === 'contain' ? 'p-5' : ''}">
						<enhanced:img
							src={photo.src}
							alt={photo.alt}
							class={photo.fit === 'contain'
								? 'max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105'
								: 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'}
							loading="lazy"
						/>
					</div>

					<div
						class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/55 to-transparent p-4 pt-10 opacity-95 transition-opacity"
					>
						<span class="block font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
							{photo.tag}
						</span>
						<span class="mt-0.5 block font-display text-sm font-bold text-white">
							{photo.title}
						</span>
					</div>
				</button>
			{/each}
		</div>
	</div>
</section>

<!-- Full-Resolution Lightbox Modal -->
{#if activePhoto && lightboxIndex !== null}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/90 p-4 backdrop-blur-md sm:p-8"
		role="dialog"
		aria-modal="true"
		aria-label={activePhoto.title}
	>
		<button
			type="button"
			onclick={closeLightbox}
			class="fixed inset-0 cursor-default"
			aria-label="Închide galeria"
			tabindex="-1"
		></button>

		<div class="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-forest-ink shadow-2xl">
			<div class="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-3.5 text-white">
				<div class="flex items-center gap-3">
					<span class="font-mono text-xs text-safety-orange">
						{String(lightboxIndex + 1).padStart(2, '0')} / {String(ALL_PHOTOS.length).padStart(2, '0')}
					</span>
					<span class="font-display text-sm font-bold sm:text-base">{activePhoto.title}</span>
				</div>

				<button
					type="button"
					onclick={closeLightbox}
					class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
					aria-label="Închide imaginea"
				>
					<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
					</svg>
				</button>
			</div>

			<div class="relative flex max-h-[70vh] min-h-[320px] items-center justify-center bg-white p-4 sm:p-6">
				<enhanced:img
					src={activePhoto.src}
					alt={activePhoto.alt}
					class="max-h-[64vh] max-w-full object-contain"
				/>

				<button
					type="button"
					onclick={() => stepLightbox(-1)}
					class="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-ink/85 text-white shadow-md hover:bg-safety-orange"
					aria-label="Fotografia anterioară"
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
					</svg>
				</button>

				<button
					type="button"
					onclick={() => stepLightbox(1)}
					class="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-ink/85 text-white shadow-md hover:bg-safety-orange"
					aria-label="Fotografia următoare"
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
						<path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
					</svg>
				</button>
			</div>

			<div class="flex items-center justify-between gap-4 border-t border-white/12 px-5 py-3 text-xs text-white/75">
				<span>{activePhoto.alt}</span>
				<a
					href="/perii"
					onclick={closeLightbox}
					class="shrink-0 font-display font-bold text-safety-orange hover:underline"
				>
					Vezi catalogul de perii →
				</a>
			</div>
		</div>
	</div>
{/if}
