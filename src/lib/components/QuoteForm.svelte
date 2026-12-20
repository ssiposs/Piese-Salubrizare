<script lang="ts">
	import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from '#lib/data/company';
	import {
		BRUSH_TYPE_OPTIONS,
		FILAMENT_OPTIONS,
		quoteState
	} from '#lib/state/quote.svelte';

	const formEndpoint = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() ?? '';
	const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() ?? '';

	let submitting = $state(false);
	let errorMessage = $state('');
	let submittedMode = $state<'none' | 'api' | 'direct'>('none');

	let formattedSummary = $derived(
		[
			`Cerere ofertă perii — ${COMPANY.shortName}`,
			`• Utilaj (marcă / model): ${quoteState.machine || 'Nespecificat'}`,
			`• Tip perie: ${quoteState.brushType}`,
			`• Material fir: ${quoteState.filament}`,
			quoteState.dimensions ? `• Dimensiuni / cod OEM: ${quoteState.dimensions}` : null,
			quoteState.quantity ? `• Cantitate estimată: ${quoteState.quantity}` : null,
			`• Contact client: ${quoteState.contact || 'Nespecificat'}`
		]
			.filter(Boolean)
			.join('\n')
	);

	let whatsappSubmitUrl = $derived(buildWhatsAppUrl(formattedSummary));
	let mailtoSubmitUrl = $derived(
		buildMailtoUrl(
			`Cerere ofertă perii — ${quoteState.machine || quoteState.brushType}`,
			formattedSummary
		)
	);

	const quickPhotoWhatsappUrl = buildWhatsAppUrl(
		'Bună ziua! Vă trimit o fotografie cu peria / utilajul nostru pentru identificare și ofertă.'
	);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';

		if (!quoteState.machine.trim()) {
			errorMessage = 'Vă rugăm introduceți marca și modelul utilajului (sau „Nu cunosc modelul”).';
			return;
		}
		if (!quoteState.contact.trim() || quoteState.contact.trim().length < 6) {
			errorMessage = 'Vă rugăm introduceți un număr de telefon sau o adresă de email validă.';
			return;
		}

		// If Web3Forms or Formspree endpoint is configured, POST directly
		if (formEndpoint) {
			submitting = true;
			try {
				const payload: Record<string, string> = {
					subject: `Cerere ofertă perii: ${quoteState.machine} (${quoteState.brushType})`,
					utilaj: quoteState.machine,
					tip_perie: quoteState.brushType,
					material_fir: quoteState.filament,
					dimensiuni_sau_oem: quoteState.dimensions || '-',
					cantitate: quoteState.quantity || '-',
					contact: quoteState.contact
				};

				if (web3FormsKey) {
					payload.access_key = web3FormsKey;
					payload.from_name = 'Website Perii Madi Auto Clean';
				}

				const res = await fetch(formEndpoint, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Accept: 'application/json'
					},
					body: JSON.stringify(payload)
				});

				if (!res.ok) {
					throw new Error('Eroare la trimitere');
				}
				submittedMode = 'api';
			} catch {
				// Graceful fallback to instant direct channels so no lead is ever lost
				submittedMode = 'direct';
			} finally {
				submitting = false;
			}
			return;
		}

		// No backend endpoint configured yet -> show structured summary with 1-click WhatsApp / Email dispatch
		submittedMode = 'direct';
	}

	function resetForm() {
		submittedMode = 'none';
		errorMessage = '';
	}
</script>

<div
	id="oferta"
	class="overflow-hidden rounded-2xl border bg-white shadow-xl transition-all duration-300 {quoteState.highlightPulse
		? 'border-safety-orange ring-4 ring-safety-orange/25'
		: 'border-stone-line'}"
>
	<!-- Card Header -->
	<div class="bg-forest-ink px-5 py-4 text-white sm:px-6">
		<div class="flex items-center justify-between gap-3">
			<div>
				<span class="block font-display text-[11px] font-bold tracking-[0.14em] text-safety-orange uppercase">
					Cerere de ofertă tehnică
				</span>
				<h2 class="mt-0.5 font-display text-lg font-bold tracking-tight text-white">
					Solicită ofertă pentru perii
				</h2>
			</div>
			<span
				class="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-[11px] font-medium text-white/85"
			>
				Răspuns rapid
			</span>
		</div>
	</div>

	<div class="p-5 sm:p-6">
		{#if submittedMode === 'api'}
			<div class="space-y-4 py-3 text-center">
				<div
					class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-green-soft text-brand-green"
				>
					<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
						<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
					</svg>
				</div>
				<div>
					<h3 class="font-display text-lg font-bold text-forest-ink">
						Cererea a fost trimisă cu succes
					</h3>
					<p class="mt-1 text-sm text-muted-ink">
						Vă mulțumim! Echipa {COMPANY.shortName} verifică cotele și revine în cel mai scurt timp cu oferta.
					</p>
				</div>
				<div class="flex flex-col gap-2 pt-2">
					<a
						href={whatsappSubmitUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 font-display text-sm font-semibold text-white hover:opacity-95"
					>
						<span>Atașează și o poză pe WhatsApp</span>
					</a>
					<button
						type="button"
						onclick={resetForm}
						class="text-xs font-medium text-muted-ink underline hover:text-forest-ink"
					>
						Trimite o altă cerere
					</button>
				</div>
			</div>
		{:else if submittedMode === 'direct'}
			<div class="space-y-4">
				<div class="flex items-start gap-3 rounded-xl border border-brand-green/25 bg-brand-green-soft/60 p-3.5">
					<svg class="mt-0.5 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
						<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
					</svg>
					<div class="text-xs leading-relaxed text-forest-ink">
						<strong class="block font-display text-sm font-bold text-brand-green">
							Cererea dumneavoastră este pregătită!
						</strong>
						Alegeți canalul preferat de mai jos pentru a trimite detaliile direct către echipa noastră:
					</div>
				</div>

				<pre
					class="overflow-x-auto rounded-xl border border-stone-line bg-stone-bg p-3.5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-forest-ink">{formattedSummary}</pre>

				<div class="grid gap-2.5 sm:grid-cols-2">
					<a
						href={whatsappSubmitUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 font-display text-sm font-semibold text-white transition-opacity hover:opacity-95"
					>
						<span>Trimite pe WhatsApp</span>
					</a>
					<a
						href={mailtoSubmitUrl}
						class="inline-flex items-center justify-center gap-2 rounded-xl bg-safety-orange px-4 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-safety-orange-hover"
					>
						<span>Trimite prin Email</span>
					</a>
				</div>

				<div class="flex items-center justify-between pt-1 text-xs">
					<span class="text-muted-ink">Sau sunați: <a href={COMPANY.phoneHref} class="font-semibold text-forest-ink hover:text-safety-orange">{COMPANY.phoneDisplay}</a></span>
					<button
						type="button"
						onclick={resetForm}
						class="font-medium text-muted-ink underline hover:text-forest-ink"
					>
						Editează datele
					</button>
				</div>
			</div>
		{:else}
			<form onsubmit={handleSubmit} class="space-y-3.5" novalidate>
				<div>
					<label for="quote-machine" class="block text-xs font-semibold text-forest-ink">
						Marca și modelul utilajului <span class="text-safety-orange">*</span>
					</label>
					<input
						id="quote-machine"
						type="text"
						bind:value={quoteState.machine}
						placeholder="ex. Bucher CityCat 2020, Schmidt Swingo, Faun..."
						required
						class="mt-1 w-full rounded-xl border border-stone-line bg-stone-bg/60 px-3.5 py-2.5 text-sm text-forest-ink placeholder:text-muted-ink/60 focus:border-safety-orange focus:bg-white focus:outline-none"
					/>
				</div>

				<div class="grid gap-3 sm:grid-cols-2">
					<div>
						<label for="quote-brush-type" class="block text-xs font-semibold text-forest-ink">
							Tip perie
						</label>
						<select
							id="quote-brush-type"
							bind:value={quoteState.brushType}
							class="mt-1 w-full rounded-xl border border-stone-line bg-stone-bg/60 px-3 py-2.5 text-sm text-forest-ink focus:border-safety-orange focus:bg-white focus:outline-none"
						>
							{#each BRUSH_TYPE_OPTIONS as option}
								<option value={option}>{option}</option>
							{/each}
						</select>
					</div>

					<div>
						<label for="quote-filament" class="block text-xs font-semibold text-forest-ink">
							Material fir
						</label>
						<select
							id="quote-filament"
							bind:value={quoteState.filament}
							class="mt-1 w-full rounded-xl border border-stone-line bg-stone-bg/60 px-3 py-2.5 text-sm text-forest-ink focus:border-safety-orange focus:bg-white focus:outline-none"
						>
							{#each FILAMENT_OPTIONS as option}
								<option value={option}>{option}</option>
							{/each}
						</select>
					</div>
				</div>

				<div class="grid gap-3 sm:grid-cols-3">
					<div class="sm:col-span-2">
						<label for="quote-dimensions" class="block text-xs font-semibold text-forest-ink">
							Dimensiuni / cod OEM <span class="font-normal text-muted-ink">(opțional)</span>
						</label>
						<input
							id="quote-dimensions"
							type="text"
							bind:value={quoteState.dimensions}
							placeholder="ex. Ø 800 mm, L 1300 mm"
							class="mt-1 w-full rounded-xl border border-stone-line bg-stone-bg/60 px-3.5 py-2.5 text-sm text-forest-ink placeholder:text-muted-ink/60 focus:border-safety-orange focus:bg-white focus:outline-none"
						/>
					</div>

					<div>
						<label for="quote-qty" class="block text-xs font-semibold text-forest-ink">
							Cantitate
						</label>
						<input
							id="quote-qty"
							type="text"
							bind:value={quoteState.quantity}
							placeholder="ex. 4 buc"
							class="mt-1 w-full rounded-xl border border-stone-line bg-stone-bg/60 px-3.5 py-2.5 text-sm text-forest-ink placeholder:text-muted-ink/60 focus:border-safety-orange focus:bg-white focus:outline-none"
						/>
					</div>
				</div>

				<div>
					<label for="quote-contact" class="block text-xs font-semibold text-forest-ink">
						Telefon / WhatsApp sau Email <span class="text-safety-orange">*</span>
					</label>
					<input
						id="quote-contact"
						type="text"
						bind:value={quoteState.contact}
						placeholder="ex. 07xx xxx xxx sau firma@domeniu.ro"
						required
						class="mt-1 w-full rounded-xl border border-stone-line bg-stone-bg/60 px-3.5 py-2.5 text-sm text-forest-ink placeholder:text-muted-ink/60 focus:border-safety-orange focus:bg-white focus:outline-none"
					/>
				</div>

				{#if errorMessage}
					<p class="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
						{errorMessage}
					</p>
				{/if}

				<button
					type="submit"
					disabled={submitting}
					class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-safety-orange px-5 py-3 font-display text-sm font-bold text-white shadow-sm transition-colors hover:bg-safety-orange-hover disabled:opacity-60"
				>
					<span>{submitting ? 'Se trimite cererea...' : 'Cere ofertă gratuită'}</span>
					<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
					</svg>
				</button>

				<div class="relative flex items-center py-0.5">
					<div class="flex-grow border-t border-stone-line"></div>
					<span class="mx-3 shrink text-[11px] font-medium text-muted-ink">sau rapid cu o poză</span>
					<div class="flex-grow border-t border-stone-line"></div>
				</div>

				<a
					href={quickPhotoWhatsappUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-green/30 bg-brand-green-soft/75 px-4 py-2.5 font-display text-xs font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white sm:text-sm"
				>
					<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path
							d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4"
						/>
					</svg>
					<span>Trimite poza periei pe WhatsApp ({COMPANY.phoneDisplay})</span>
				</a>
			</form>
		{/if}
	</div>
</div>
