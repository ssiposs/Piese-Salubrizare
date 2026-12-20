<script lang="ts">
	import sweeperAssemblyImg from '#lib/assets/company/ansamblu-perie-automaturatoare.jpg?enhanced';
	import silentBristleImg from '#lib/assets/company/fire-silent-sweeping-detaliu.jpg?enhanced';
</script>

<section aria-label="Cele două direcții de activitate" class="border-y border-stone-line bg-white py-16 sm:py-22">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="max-w-xl">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
				Două secțiuni dedicate
			</p>
			<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-4xl">
				Alegeți exact ce vă interesează
			</h2>
		</div>

		<!-- Asymmetric 70/30 Split: Primary = Perii, Secondary = Piese de schimb -->
		<div class="mt-9 grid gap-6 lg:grid-cols-12">
			<!-- PRIMARY PILLAR: PERII (7 cols) -->
			<div
				class="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-brand-green/30 bg-stone-bg p-6 sm:p-8 lg:col-span-7"
			>
				<div class="grid items-center gap-6 sm:grid-cols-12">
					<div class="sm:col-span-7">
						<span
							class="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 font-display text-[11px] font-bold tracking-wider text-white uppercase"
						>
							Specializare principală
						</span>
						<h3 class="mt-4 font-display text-2xl font-bold tracking-tight text-forest-ink sm:text-3xl">
							Divizia Perii de Salubrizare
						</h3>
						<p class="mt-2.5 text-sm leading-relaxed text-muted-ink">
							Catalog complet cu cele 7 tipuri de perii, selector interactiv după marca
							utilajului, tabel de cote pentru inele & distanțiere și ghid de măsurare.
						</p>

						<div class="mt-6 flex flex-wrap gap-2.5">
							<a
								href="/perii"
								class="inline-flex items-center gap-2 rounded-xl bg-safety-orange px-5 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-safety-orange-hover"
							>
								<span>Deschide secțiunea Perii</span>
								<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
									<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
								</svg>
							</a>
							<a
								href="/perii#tehnica"
								class="inline-flex items-center gap-2 rounded-xl border border-stone-line bg-white px-4 py-3 font-display text-sm font-semibold text-forest-ink transition-colors hover:border-forest-ink"
							>
								<span>Caută după utilaj</span>
							</a>
						</div>
					</div>

					<div class="overflow-hidden rounded-2xl border border-stone-line bg-white sm:col-span-5">
						<enhanced:img
							src={silentBristleImg}
							alt="Detaliu calitate fire hibride PPL și oțel dublu îmbrăcat"
							class="h-56 w-full object-cover sm:h-64"
						/>
					</div>
				</div>
			</div>

			<!-- SECONDARY PILLAR: PIESE DE SCHIMB (5 cols) -->
			<div
				class="flex flex-col justify-between overflow-hidden rounded-3xl bg-forest-ink p-6 text-white sm:p-8 lg:col-span-5"
			>
				<div>
					<span
						class="inline-block rounded-full border border-white/15 bg-white/8 px-3 py-1 font-display text-[11px] font-bold tracking-wider text-safety-orange uppercase"
					>
						Serviciu complementar
					</span>
					<h3 class="mt-4 font-display text-2xl font-bold tracking-tight text-white">
						Piese de schimb automăturătoare
					</h3>
					<p class="mt-2.5 text-sm leading-relaxed text-white/75">
						Furtunuri de aspirație, protecții In-liner, roți aspirator, pompe de apă, hidromotoare
						și garnituri — livrate pe aceeași factură cu periile.
					</p>
				</div>

				<div class="mt-6 flex items-center justify-between gap-4 border-t border-white/12 pt-5">
					<div class="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15">
						<enhanced:img
							src={sweeperAssemblyImg}
							alt="Ansamblu piese de uzură automăturătoare"
							class="h-full w-full object-cover"
						/>
					</div>
					<a
						href="/piese"
						class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-display text-sm font-bold text-forest-ink transition-colors hover:bg-stone-bg"
					>
						<span>Vezi piesele de schimb</span>
						<span aria-hidden="true">→</span>
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
