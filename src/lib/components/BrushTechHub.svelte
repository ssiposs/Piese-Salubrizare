<script lang="ts">
	import silentBristleImg from '#lib/assets/company/fire-silent-sweeping-detaliu.jpg?enhanced';
	import { SWEEPER_BRANDS, type SweeperBrand } from '#lib/data/brands';
	import { MATERIALS, RING_GENERAL_INFO } from '#lib/content/ro';
	import { COMPANY, buildWhatsAppUrl } from '#lib/data/company';
	import { quoteState } from '#lib/state/quote.svelte';

	type TechTab = 'utilaje' | 'materiale' | 'inele' | 'masurare';

	let activeTab = $state<TechTab>('utilaje');

	const featuredBrands = SWEEPER_BRANDS.filter((b) => b.featured);
	const additionalBrands = SWEEPER_BRANDS.filter((b) => !b.featured);
	let activeBrandId = $state(featuredBrands[0]?.id ?? 'bucher');
	let activeBrand = $derived<SweeperBrand>(
		featuredBrands.find((b) => b.id === activeBrandId) ?? featuredBrands[0]
	);

	const measureWhatsappHref = buildWhatsAppUrl(
		'Bună ziua! Vă trimit dimensiunile / fotografia unei perii pentru identificare și ofertă.'
	);

	const TABS: { id: TechTab; label: string; short: string }[] = [
		{ id: 'utilaje', label: '1. După utilaj', short: 'Utilaj' },
		{ id: 'materiale', label: '2. Materiale & Fire', short: 'Materiale' },
		{ id: 'inele', label: '3. Inele & Cote', short: 'Inele' },
		{ id: 'masurare', label: '4. Cum măsor', short: 'Măsurare' }
	];

	function requestBrandSet(brandName: string, modelsHint: string) {
		quoteState.prefillFromCatalog('Set complet perii + piese de uzură', 'Mixt (PPL + oțel plat)', {
			machine: `${brandName} (${modelsHint.split(',')[0].trim()})`
		});
	}
</script>

<section id="tehnica" class="border-t border-stone-line bg-stone-muted/75 py-16 sm:py-22">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Compact Header + Clean 4-Tab Bar (prevents text overload!) -->
		<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-xl">
				<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Centru tehnic perii
				</p>
				<h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-4xl">
					Identificare rapidă & specificații tehnice
				</h2>
			</div>

			<div
				class="flex flex-wrap gap-2 lg:flex-nowrap"
				role="tablist"
				aria-label="Secțiuni tehnice perii"
			>
				{#each TABS as tab}
					<button
						type="button"
						role="tab"
						aria-selected={activeTab === tab.id}
						onclick={() => (activeTab = tab.id)}
						class="whitespace-nowrap rounded-xl px-3.5 py-2.5 font-display text-xs font-bold transition-all sm:px-4 sm:text-sm {activeTab ===
						tab.id
							? 'bg-forest-ink text-white shadow-sm'
							: 'border border-stone-line bg-white text-forest-ink/80 hover:border-forest-ink/40 hover:text-forest-ink'}"
					>
						<span class="hidden sm:inline">{tab.label}</span>
						<span class="sm:hidden">{tab.short}</span>
					</button>
				{/each}
			</div>
		</div>

		<!-- TAB 1: Interactive Machine Brush Selector (Kartáče-inspired) -->
		{#if activeTab === 'utilaje'}
			<div class="mt-8">
				<div
					class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
					role="tablist"
					aria-label="Selectare marcă automăturătoare"
				>
					{#each featuredBrands as brand}
						{@const isSelected = activeBrandId === brand.id}
						<button
							type="button"
							role="tab"
							aria-selected={isSelected}
							onclick={() => (activeBrandId = brand.id)}
							class="group relative flex flex-col items-center justify-between gap-2.5 overflow-hidden rounded-xl border bg-white px-3 pt-4 pb-3 text-center transition-all {isSelected
								? 'border-safety-orange ring-2 ring-safety-orange/25 shadow-md'
								: 'border-stone-line opacity-85 hover:border-forest-ink/35 hover:opacity-100'}"
						>
							{#if isSelected}
								<span class="absolute inset-x-0 top-0 h-1 bg-safety-orange" aria-hidden="true"></span>
							{/if}

							<div class="flex h-10 w-full items-center justify-center px-1">
								{#if brand.logo}
									<img
										src={brand.logo}
										alt="Logo {brand.name}"
										class="max-h-9 max-w-full object-contain transition-transform duration-200 {isSelected
											? 'scale-105'
											: 'group-hover:scale-105'}"
										loading="lazy"
									/>
								{:else}
									<span class="font-display text-sm font-bold text-forest-ink">{brand.name}</span>
								{/if}
							</div>

							<div class="w-full border-t border-stone-line/60 pt-2">
								<span
									class="block truncate font-display text-[11px] font-bold {isSelected
										? 'text-safety-orange'
										: 'text-forest-ink'}"
								>
									{brand.name}
								</span>
							</div>
						</button>
					{/each}
				</div>

				{#if activeBrand?.brushConfiguration}
					<div class="mt-4 overflow-hidden rounded-2xl border border-stone-line bg-white shadow-sm">
						<div
							class="flex flex-col gap-4 border-b border-stone-line bg-stone-bg/65 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7"
						>
							<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
								{#if activeBrand.logo}
									<div class="flex h-12 w-28 shrink-0 items-center justify-center rounded-xl border border-stone-line bg-white px-2.5 py-1.5">
										<img
											src={activeBrand.logo}
											alt="Logo {activeBrand.name}"
											class="max-h-8 max-w-full object-contain"
										/>
									</div>
								{/if}
								<div>
									<h3 class="font-display text-xl font-bold text-forest-ink">
										Perii compatibile {activeBrand.name}
									</h3>
									{#if activeBrand.popularModels}
										<div class="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
											<span class="font-medium text-muted-ink">Modele frecvente:</span>
											{#each activeBrand.popularModels as model}
												<span class="rounded bg-white px-2 py-0.5 font-display font-semibold text-forest-ink ring-1 ring-stone-line">
													{model}
												</span>
											{/each}
										</div>
									{/if}
								</div>
							</div>

							<button
								type="button"
								onclick={() => requestBrandSet(activeBrand.name, activeBrand.modelsHint)}
								class="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-safety-orange px-4 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-safety-orange-hover sm:text-sm"
							>
								<span>Cere ofertă set {activeBrand.name}</span>
								<span aria-hidden="true">→</span>
							</button>
						</div>

						<div
							class="grid divide-y divide-stone-line md:divide-x md:divide-y-0 {activeBrand
								.brushConfiguration.length === 2
								? 'md:grid-cols-2'
								: 'md:grid-cols-3'}"
						>
							{#each activeBrand.brushConfiguration as item}
								<div class="flex flex-col justify-between p-5 sm:p-6">
									<div>
										<h4 class="font-display text-base font-bold text-forest-ink">{item.position}</h4>
										<p class="mt-1.5 text-xs leading-relaxed text-muted-ink">{item.note}</p>
										<div class="mt-4 flex flex-wrap gap-1.5">
											{#each item.variants as variant}
												<span
													class="rounded-md border border-brand-green/20 bg-brand-green-soft/65 px-2.5 py-1 text-[11px] font-semibold text-forest-ink"
												>
													{variant}
												</span>
											{/each}
										</div>
									</div>
									<div class="mt-5 border-t border-stone-line/70 pt-3">
										<button
											type="button"
											onclick={() =>
												quoteState.prefillFromCatalog(item.quoteType, item.suggestedFilament, {
													machine: activeBrand.name
												})}
											class="inline-flex items-center gap-1.5 font-display text-xs font-bold text-safety-orange hover:text-forest-ink"
										>
											<span>Solicită ofertă pentru {activeBrand.name} →</span>
										</button>
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<div class="mt-4 rounded-xl border border-stone-line bg-white px-5 py-4">
					<span class="block font-display text-xs font-bold text-forest-ink uppercase">Alte mărci compatibile:</span>
					<div class="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
						{#each additionalBrands as brand}
							<button
								type="button"
								onclick={() =>
									quoteState.prefillFromCatalog('Perie laterală (disc / segmente)', 'Mixt (PPL + oțel plat)', {
										machine: brand.name
									})}
								class="group flex h-14 items-center justify-center gap-2 rounded-xl border border-stone-line bg-stone-bg/50 px-3 transition-colors hover:border-safety-orange hover:bg-white"
								title="Solicită ofertă perii {brand.name}"
							>
								{#if brand.logo}
									<img
										src={brand.logo}
										alt="Logo {brand.name}"
										class="max-h-7 max-w-full object-contain opacity-85 transition-opacity group-hover:opacity-100"
										loading="lazy"
									/>
								{:else}
									<span class="font-display text-xs font-semibold text-forest-ink">{brand.name}</span>
								{/if}
							</button>
						{/each}
					</div>
				</div>

				<p class="mt-3 text-[11px] text-muted-ink">
					Mărcile și siglele prezentate aparțin producătorilor respectivi și sunt utilizate exclusiv
					pentru identificarea compatibilității periilor.
				</p>
			</div>

		<!-- TAB 2: Filament Materials (SOVB-inspired) -->
		{:else if activeTab === 'materiale'}
			<div class="mt-8 grid gap-6 lg:grid-cols-12">
				<div class="grid gap-5 sm:grid-cols-2 lg:col-span-8">
					{#each MATERIALS as mat}
						<div class="flex flex-col justify-between rounded-2xl border border-stone-line bg-white p-5 sm:p-6">
							<div>
								<span
									class="inline-block rounded-md bg-brand-green-soft px-2.5 py-1 font-display text-[11px] font-bold text-brand-green uppercase"
								>
									{mat.badge}
								</span>
								<h3 class="mt-3 font-display text-lg font-bold text-forest-ink">{mat.name}</h3>
								<p class="text-xs font-medium text-muted-ink">{mat.subtitle}</p>
								<p class="mt-2.5 text-sm leading-relaxed text-muted-ink">{mat.summary}</p>
							</div>

							<ul class="mt-4 space-y-1.5 border-t border-stone-line/80 pt-3.5 text-xs text-forest-ink/85">
								{#each mat.bestFor as point}
									<li class="flex items-start gap-2">
										<span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-safety-orange"></span>
										<span>{point}</span>
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>

				<div class="flex flex-col overflow-hidden rounded-2xl border border-stone-line bg-forest-ink text-white lg:col-span-4">
					<div class="relative h-68 w-full overflow-hidden">
						<enhanced:img
							src={silentBristleImg}
							alt="Verificare fire hibride PPL și oțel dublu îmbrăcat Silent Sweeping"
							class="h-full w-full object-cover"
						/>
						<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-ink via-forest-ink/40 to-transparent p-4 pt-10">
							<span class="rounded bg-safety-orange px-2.5 py-1 font-display text-[11px] font-bold uppercase">
								Silent Sweeping
							</span>
						</div>
					</div>
					<div class="flex flex-1 flex-col justify-between p-6">
						<div>
							<h3 class="font-display text-xl font-bold">Fire orientate & sârmă protejată</h3>
							<p class="mt-2.5 text-sm leading-relaxed text-white/75">
								Firele înclinate pe sensul de rotație valorifică forța centrifugă la bordură, iar
								sârma dublă îmbrăcată reduce zgomotul și previne ruperea prematură.
							</p>
						</div>
						<button
							type="button"
							onclick={() =>
								quoteState.prefillFromCatalog(
									'Perie laterală (disc / segmente)',
									'Silent Sweeping (oțel dublu îmbrăcat)'
								)}
							class="mt-6 w-full rounded-xl bg-safety-orange px-4 py-3 font-display text-sm font-bold text-white hover:bg-safety-orange-hover"
						>
							Solicită recomandare material →
						</button>
					</div>
				</div>
			</div>

		<!-- TAB 3: Rings & Spacers General Info -->
		{:else if activeTab === 'inele'}
			<div class="mt-8 rounded-2xl bg-forest-ink bg-tech-grid-dark p-6 text-white sm:p-8">
				<div class="flex flex-col gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-center sm:justify-between">
					<div class="max-w-2xl">
						<span class="font-display text-xs font-bold tracking-wider text-safety-orange uppercase">
							Inele de perie & distanțiere
						</span>
						<h3 class="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
							{RING_GENERAL_INFO.lead}
						</h3>
					</div>
					<button
						type="button"
						onclick={() =>
							quoteState.prefillFromCatalog(
								'Inele de perie și distanțiere (zig-zag / plate)',
								'PPL (polipropilenă)',
								{ dimensions: 'Ø ext ___ / Ø int ___ / Lungime ax ___ mm' }
							)}
						class="inline-flex shrink-0 items-center justify-center rounded-xl bg-safety-orange px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-safety-orange-hover sm:text-sm"
					>
						Solicită identificare set inele →
					</button>
				</div>

				<div class="mt-6 grid gap-5 md:grid-cols-3">
					{#each RING_GENERAL_INFO.details as item, idx}
						<div class="rounded-xl border border-white/12 bg-forest-surface/90 p-5">
							<span class="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-green/25 font-mono text-xs font-bold text-emerald-300">
								0{idx + 1}
							</span>
							<h4 class="mt-3 font-display text-base font-bold text-white">{item.title}</h4>
							<p class="mt-2 text-xs leading-relaxed text-white/75">{item.description}</p>
						</div>
					{/each}
				</div>
			</div>

		<!-- TAB 4: 30s Measurement Guide (SVGs) -->
		{:else}
			<div class="mt-8 rounded-2xl bg-forest-ink bg-tech-grid-dark p-6 text-white sm:p-8">
				<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<p class="max-w-2xl text-sm leading-relaxed text-white/75">
						Dacă nu mai aveți codul original al periei, măsurați 3 cote simple și trimiteți-ne o poză
						pe WhatsApp la <strong class="text-white">{COMPANY.phoneDisplay}</strong>.
					</p>
					<a
						href={measureWhatsappHref}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex shrink-0 items-center justify-center rounded-xl bg-safety-orange px-4 py-2.5 font-display text-xs font-bold text-white hover:bg-safety-orange-hover sm:text-sm"
					>
						Trimite cotele pe WhatsApp →
					</a>
				</div>

				<div class="mt-6 grid gap-5 md:grid-cols-3">
					<div class="rounded-xl border border-white/12 bg-forest-surface/85 p-5">
						<div class="flex items-center justify-between">
							<span class="font-display text-sm font-bold text-white">1. Perie laterală (disc)</span>
							<span class="rounded bg-white/10 px-2 py-0.5 font-display text-[11px] text-white/80">Ø ext · d · H</span>
						</div>
						<svg viewBox="0 0 260 150" class="mt-4 h-36 w-full" aria-label="Schiță măsurare perie laterală disc">
							<ellipse cx="130" cy="46" rx="54" ry="12" fill="#1F7A4C" fill-opacity="0.25" stroke="#4ADE80" stroke-width="1.5" />
							<ellipse cx="130" cy="46" rx="16" ry="4" fill="#12201C" stroke="#4ADE80" stroke-width="1.2" />
							<path d="M76 46 L48 112 L212 112 L184 46" fill="none" stroke="#F3F4F0" stroke-width="1.5" stroke-dasharray="4 3" />
							<line x1="94" y1="54" x2="78" y2="112" stroke="#F3F4F0" stroke-opacity="0.45" stroke-width="1.2" />
							<line x1="112" y1="57" x2="104" y2="112" stroke="#F3F4F0" stroke-opacity="0.45" stroke-width="1.2" />
							<line x1="130" y1="58" x2="130" y2="112" stroke="#F3F4F0" stroke-opacity="0.45" stroke-width="1.2" />
							<line x1="148" y1="57" x2="156" y2="112" stroke="#F3F4F0" stroke-opacity="0.45" stroke-width="1.2" />
							<line x1="166" y1="54" x2="182" y2="112" stroke="#F3F4F0" stroke-opacity="0.45" stroke-width="1.2" />
							<line x1="48" y1="128" x2="212" y2="128" stroke="#F26A1B" stroke-width="1.5" />
							<line x1="48" y1="122" x2="48" y2="134" stroke="#F26A1B" stroke-width="1.5" />
							<line x1="212" y1="122" x2="212" y2="134" stroke="#F26A1B" stroke-width="1.5" />
							<text x="130" y="144" fill="#F26A1B" font-size="11" font-weight="700" text-anchor="middle">Ø Exterior lucru (mm)</text>
							<line x1="76" y1="22" x2="184" y2="22" stroke="#4ADE80" stroke-width="1.2" />
							<text x="130" y="15" fill="#4ADE80" font-size="10" font-weight="600" text-anchor="middle">Ø Disc suport + prindere</text>
							<line x1="228" y1="46" x2="228" y2="112" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1.2" />
							<text x="236" y="83" fill="#FFFFFF" font-size="11" font-weight="600">H</text>
						</svg>
						<p class="mt-2 text-xs leading-relaxed text-white/70">
							Diametrul discului suport, diametrul găurii centrale / șuruburi și înălțimea firului (H).
						</p>
					</div>

					<div class="rounded-xl border border-white/12 bg-forest-surface/85 p-5">
						<div class="flex items-center justify-between">
							<span class="font-display text-sm font-bold text-white">2. Perie centrală (rulou)</span>
							<span class="rounded bg-white/10 px-2 py-0.5 font-display text-[11px] text-white/80">L · Ø ext · Ax</span>
						</div>
						<svg viewBox="0 0 260 150" class="mt-4 h-36 w-full" aria-label="Schiță măsurare perie centrală rulou">
							<rect x="46" y="42" width="154" height="66" rx="6" fill="#1F7A4C" fill-opacity="0.18" stroke="#F3F4F0" stroke-width="1.5" stroke-dasharray="4 3" />
							<ellipse cx="46" cy="75" rx="14" ry="33" fill="#12201C" stroke="#4ADE80" stroke-width="1.5" />
							<ellipse cx="46" cy="75" rx="6" ry="14" fill="#1F7A4C" fill-opacity="0.4" stroke="#4ADE80" stroke-width="1.4" />
							<path d="M200 42 A14 33 0 0 1 200 108" fill="none" stroke="#F3F4F0" stroke-width="1.5" />
							<line x1="46" y1="22" x2="200" y2="22" stroke="#F26A1B" stroke-width="1.5" />
							<line x1="46" y1="16" x2="46" y2="28" stroke="#F26A1B" stroke-width="1.5" />
							<line x1="200" y1="16" x2="200" y2="28" stroke="#F26A1B" stroke-width="1.5" />
							<text x="123" y="14" fill="#F26A1B" font-size="11" font-weight="700" text-anchor="middle">Lungime L (mm)</text>
							<line x1="224" y1="42" x2="224" y2="108" stroke="#4ADE80" stroke-width="1.5" />
							<line x1="218" y1="42" x2="230" y2="42" stroke="#4ADE80" stroke-width="1.5" />
							<line x1="218" y1="108" x2="230" y2="108" stroke="#4ADE80" stroke-width="1.5" />
							<text x="234" y="79" fill="#4ADE80" font-size="11" font-weight="700">Ø</text>
							<text x="123" y="134" fill="#FFFFFF" fill-opacity="0.8" font-size="10.5" text-anchor="middle">Ø miez interior + profil ax</text>
						</svg>
						<p class="mt-2 text-xs leading-relaxed text-white/70">
							Lungimea totală a ruloului (L), diametrul exterior (Ø) și o poză cu capătul de prindere.
						</p>
					</div>

					<div class="rounded-xl border border-white/12 bg-forest-surface/85 p-5">
						<div class="flex items-center justify-between">
							<span class="font-display text-sm font-bold text-white">3. Inel de perie</span>
							<span class="rounded bg-white/10 px-2 py-0.5 font-display text-[11px] text-white/80">Ø ext · Ø int · Pinteni</span>
						</div>
						<svg viewBox="0 0 260 150" class="mt-4 h-36 w-full" aria-label="Schiță măsurare inel de perie">
							<circle cx="130" cy="74" r="48" fill="#1F7A4C" fill-opacity="0.16" stroke="#F3F4F0" stroke-width="1.5" stroke-dasharray="3 3" />
							<circle cx="130" cy="74" r="22" fill="#12201C" stroke="#4ADE80" stroke-width="2" />
							<rect x="127" y="52" width="6" height="5" fill="#F26A1B" />
							<rect x="127" y="91" width="6" height="5" fill="#F26A1B" />
							<line x1="82" y1="133" x2="178" y2="133" stroke="#F26A1B" stroke-width="1.5" />
							<line x1="82" y1="127" x2="82" y2="139" stroke="#F26A1B" stroke-width="1.5" />
							<line x1="178" y1="127" x2="178" y2="139" stroke="#F26A1B" stroke-width="1.5" />
							<text x="130" y="147" fill="#F26A1B" font-size="11" font-weight="700" text-anchor="middle">Ø Exterior (mm)</text>
							<line x1="108" y1="74" x2="152" y2="74" stroke="#4ADE80" stroke-width="1.4" />
							<text x="130" y="70" fill="#4ADE80" font-size="10" font-weight="700" text-anchor="middle">Ø int</text>
							<text x="195" y="42" fill="#FFFFFF" fill-opacity="0.85" font-size="10">1 sau 2</text>
							<text x="195" y="54" fill="#FFFFFF" fill-opacity="0.85" font-size="10">pinteni</text>
							<line x1="136" y1="54" x2="191" y2="46" stroke="#F26A1B" stroke-width="1" stroke-dasharray="2 2" />
						</svg>
						<p class="mt-2 text-xs leading-relaxed text-white/70">
							Diametrul interior (Ø int), exterior, numărul de pinteni și dacă este ondulat sau plat.
						</p>
					</div>
				</div>
			</div>
		{/if}
	</div>
</section>
