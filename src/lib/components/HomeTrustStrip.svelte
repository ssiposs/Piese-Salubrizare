<script lang="ts">
	import ifatTeamImg from '#lib/assets/company/echipa-ifat-munchen-2026.jpg?enhanced';
	import { COMPANY } from '#lib/data/company';
	import { TESTIMONIALS } from '#lib/data/testimonials';

	const featuredTestimonial = TESTIMONIALS[0];
</script>

<section aria-label="Încredere și parteneri" class="py-14 sm:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
			<div class="overflow-hidden rounded-2xl border border-stone-line bg-white lg:col-span-5">
				<enhanced:img
					src={ifatTeamImg}
					alt="Echipa Madi Auto Clean la IFAT München 2026"
					class="h-60 w-full object-cover object-center sm:h-68"
					loading="lazy"
				/>
				<div class="flex items-center justify-between px-4 py-2.5 text-xs text-muted-ink">
					<span><strong class="text-forest-ink">Echipa Madi Auto Clean</strong> · IFAT München</span>
				</div>
			</div>

			<div class="lg:col-span-7">
				<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Experiență reală · Din {COMPANY.foundedYear}
				</p>
				<h2 class="mt-1.5 font-display text-2xl font-bold tracking-tight text-forest-ink sm:text-3xl">
					Furnizor de încredere pentru flote de salubrizare din toată România
				</h2>
				<p class="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">
					Cu experiență tehnică din Germania și parteneriat direct cu
					<strong class="text-forest-ink">{COMPANY.germanPartner}</strong>, livrăm rapid perii
					verificate pentru flote de salubrizare stradală, parcuri industriale și aeroporturi.
				</p>

				{#if featuredTestimonial}
					<blockquote class="mt-6 rounded-2xl border border-stone-line bg-white p-5">
						<p class="text-sm leading-relaxed text-forest-ink/90">
							„{featuredTestimonial.quote}”
						</p>
						<footer class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-line/70 pt-3">
							<div class="text-xs">
								<strong class="font-display text-forest-ink">{featuredTestimonial.author}</strong>
								<span class="text-muted-ink"> · {featuredTestimonial.role}, {featuredTestimonial.company}</span>
							</div>
							<a
								href="/contact#despre"
								class="font-display text-xs font-bold text-brand-green transition-colors hover:text-safety-orange"
							>
								Mai multe referințe →
							</a>
						</footer>
					</blockquote>
				{/if}
			</div>
		</div>
	</div>
</section>
