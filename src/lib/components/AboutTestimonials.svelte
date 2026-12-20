<script lang="ts">
	import ifatTeamImg from '#lib/assets/company/echipa-ifat-munchen-2026.jpg?enhanced';
	import ifatBucherImg from '#lib/assets/company/echipa-bucher-ifat.jpg?enhanced';
	import ifatBrushesImg from '#lib/assets/company/consultanta-perii-ifat.jpg?enhanced';
	import { COMPANY } from '#lib/data/company';
	import { TESTIMONIALS } from '#lib/data/testimonials';
</script>

<section id="despre" class="py-16 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Top Split: Story + Authentic IFAT Munich 2026 Gallery -->
		<div class="grid items-center gap-10 lg:grid-cols-12">
			<div class="lg:col-span-5">
				<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Despre {COMPANY.shortName}
				</p>
				<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-4xl">
					Experiență tehnică din Germania și calitate verificată, din 2013
				</h2>
				<p class="mt-4 text-base leading-relaxed text-muted-ink">
					<strong>{COMPANY.name}</strong> activează din {COMPANY.foundedYear} în {COMPANY.location},
					punând în practică experiența directă acumulată în Germania în mentenanța și echiparea
					autospecialelor de salubrizare.
				</p>
				<p class="mt-3 text-sm leading-relaxed text-muted-ink">
					Suntem prezenți constant la <strong>IFAT München</strong> — cel mai mare târg european
					dedicat tehnologiilor de mediu și salubrizare — și colaborăm cu partenerul nostru german
					<strong>{COMPANY.germanPartner}</strong> pentru identificare tehnică precisă și livrare
					rapidă în toată România.
				</p>

				<!-- 2 Usage Areas -->
				<div class="mt-6 grid gap-3 sm:grid-cols-2">
					<div class="rounded-xl border border-stone-line bg-white p-4">
						<span class="font-display text-xs font-bold tracking-wide text-brand-green uppercase">
							Domeniu urban
						</span>
						<p class="mt-1 font-display text-sm font-bold text-forest-ink">
							Salubrizare stradală & flote urbane
						</p>
						<p class="mt-1 text-xs leading-relaxed text-muted-ink">
							Perii laterale, centrale și consumabile pentru automăturătoare stradale și flote mixte.
						</p>
					</div>
					<div class="rounded-xl border border-stone-line bg-white p-4">
						<span class="font-display text-xs font-bold tracking-wide text-safety-orange uppercase">
							Domeniu industrial
						</span>
						<p class="mt-1 font-display text-sm font-bold text-forest-ink">
							Parcuri industriale, logistice & aeroporturi
						</p>
						<p class="mt-1 text-xs leading-relaxed text-muted-ink">
							Perii rezistente la uzură, inele pentru tamburi frontali și casete pentru piste și platforme.
						</p>
					</div>
				</div>
			</div>

			<!-- Right: 3-Photo IFAT Munich 2026 Bento Mosaic -->
			<div class="grid grid-cols-12 gap-3.5 lg:col-span-7">
				<figure class="col-span-12 overflow-hidden rounded-2xl border border-stone-line bg-white sm:col-span-7">
					<enhanced:img
						src={ifatTeamImg}
						alt="Echipa Madi Auto Clean la IFAT München 2026"
						class="h-64 w-full object-cover object-center sm:h-72"
					/>
					<figcaption class="px-4 py-2.5 text-xs font-medium text-muted-ink">
						Echipa Madi Auto Clean prezentă la <strong class="text-forest-ink">IFAT München 2026</strong>
					</figcaption>
				</figure>

				<figure class="col-span-12 overflow-hidden rounded-2xl border border-stone-line bg-white sm:col-span-5">
					<enhanced:img
						src={ifatBrushesImg}
						alt="Discuții tehnice direct lângă gama de perii laterale și cilindrice la IFAT München"
						class="h-64 w-full object-cover object-center sm:h-72"
					/>
					<figcaption class="px-4 py-2.5 text-xs font-medium text-muted-ink">
						Verificare tehnică directă a periilor și materialelor de fir
					</figcaption>
				</figure>

				<figure class="col-span-12 overflow-hidden rounded-2xl border border-stone-line bg-white">
					<enhanced:img
						src={ifatBucherImg}
						alt="Consultanță tehnică lângă automăturătoare Bucher MaxPowa la expoziția IFAT"
						class="h-52 w-full object-cover object-[center_35%] sm:h-60"
					/>
					<figcaption class="px-4 py-2.5 text-xs font-medium text-muted-ink">
						La curent cu cele mai noi generații de automăturătoare și sisteme de măturare
					</figcaption>
				</figure>
			</div>
		</div>

		<!-- Real Testimonials -->
		<div class="mt-16 border-t border-stone-line pt-14">
			<div class="max-w-xl">
				<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Parteneri & clienți
				</p>
				<h3 class="mt-2 font-display text-2xl font-bold tracking-tight text-forest-ink sm:text-3xl">
					Ce spun clienții și partenerii noștri
				</h3>
			</div>

			<div class="mt-8 grid gap-6 md:grid-cols-3">
				{#each TESTIMONIALS as item}
					<blockquote
						class="flex flex-col justify-between rounded-2xl border border-stone-line bg-white p-6"
					>
						<div>
							<svg class="h-6 w-6 text-safety-orange/80" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path
									d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"
								/>
							</svg>
							<p class="mt-3 text-sm leading-relaxed text-forest-ink/85">
								„{item.quote}”
							</p>
						</div>

						<footer class="mt-5 border-t border-stone-line/80 pt-4">
							<p class="font-display text-sm font-bold text-forest-ink">{item.author}</p>
							<p class="text-xs text-muted-ink">
								{item.role} · <span class="font-medium text-forest-ink/80">{item.company}</span>
								{#if item.location}
									<span> ({item.location})</span>
								{/if}
							</p>
						</footer>
					</blockquote>
				{/each}
			</div>
		</div>
	</div>
</section>
