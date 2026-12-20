<script lang="ts">
	import BrushCatalog from '#lib/components/BrushCatalog.svelte';
	import BrushTechHub from '#lib/components/BrushTechHub.svelte';
	import { COMPANY } from '#lib/data/company';
</script>

<svelte:head>
	<title>Perii automăturătoare — Laterale, Centrale, Inele & Buruieni | {COMPANY.shortName}</title>
	<meta
		name="description"
		content="Catalog complet de perii profesionale pentru automăturătoare stradale și aeroporturi: perii laterale, perii centrale rulou, inele zig-zag și distanțiere, perii buruieni, selector după utilaj și ghid de măsurare."
	/>
</svelte:head>

<!-- Clean Subpage Header -->
<section class="bg-tech-grid border-b border-stone-line pt-10 pb-10 sm:pt-14 sm:pb-12">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs font-medium text-muted-ink">
			<a href="/" class="hover:text-safety-orange">Acasă</a>
			<span aria-hidden="true">/</span>
			<span class="font-semibold text-forest-ink">Perii de salubrizare</span>
		</nav>

		<div class="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-2xl">
				<span class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Specializare principală · {COMPANY.shortName}
				</span>
				<h1 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-5xl">
					Perii profesionale pentru utilaje de salubrizare
				</h1>
				<p class="mt-3 text-base leading-relaxed text-muted-ink">
					Explorați cele 7 categorii de perii sau utilizați centrul tehnic de mai jos pentru
					selecția după marcă de utilaj, tip de fir, cote de inele și ghidul de măsurare.
				</p>
			</div>

			<div class="flex flex-wrap gap-2.5">
				<a
					href="#tehnica"
					class="inline-flex items-center gap-2 rounded-xl border border-stone-line bg-white px-4 py-2.5 font-display text-xs font-bold text-forest-ink hover:border-forest-ink sm:text-sm"
				>
					<span>Selector utilaje & cote inele ↓</span>
				</a>
				<a
					href="/contact#oferta"
					class="inline-flex items-center gap-2 rounded-xl bg-safety-orange px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-safety-orange-hover sm:text-sm"
				>
					<span>Solicită ofertă</span>
				</a>
			</div>
		</div>
	</div>
</section>

<BrushCatalog />
<BrushTechHub />
