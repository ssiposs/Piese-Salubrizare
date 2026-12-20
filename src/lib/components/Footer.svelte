<script lang="ts">
	import logoPrimaryDark from '#lib/assets/brand/kit/v5/v5-primary-darkbg.svg';
	import { COMPANY, buildWhatsAppUrl } from '#lib/data/company';
	import { NAV_LINKS } from '#lib/content/ro';

	const ctaWhatsapp = buildWhatsAppUrl(
		'Bună ziua! Doresc o ofertă de perii pentru utilajele noastre de salubrizare.'
	);
	const currentYear = new Date().getFullYear();
</script>

<!-- Accent CTA Band -->
<section class="bg-safety-orange py-12 text-white sm:py-14">
	<div
		class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8"
	>
		<div class="max-w-2xl">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-white/85 uppercase">
				Ofertare rapidă · Livrare națională
			</p>
			<h2 class="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
				Aveți nevoie de perii pentru automăturătoare?
			</h2>
			<p class="mt-1.5 text-sm text-white/90 sm:text-base">
				Sunați direct sau trimiteți o poză pe WhatsApp — identificăm rapid reperul corect.
			</p>
		</div>

		<div class="flex flex-wrap gap-3">
			<a
				href={COMPANY.phoneHref}
				class="inline-flex items-center gap-2 rounded-xl bg-forest-ink px-5 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-forest-deep"
			>
				<span>Sună {COMPANY.phoneDisplay}</span>
			</a>
			<a
				href={ctaWhatsapp}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-display text-sm font-bold text-forest-ink transition-colors hover:bg-stone-bg"
			>
				<span>WhatsApp poză</span>
			</a>
			<a
				href="/contact#oferta"
				class="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 font-display text-sm font-bold text-white transition-colors hover:bg-white/20"
			>
				<span>Formular ofertă</span>
			</a>
		</div>
	</div>
</section>

<!-- Main Footer -->
<footer class="bg-forest-deep pt-14 pb-24 text-white lg:pb-12">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
			<!-- Brand Column -->
			<div class="lg:col-span-4">
				<a href="/" class="inline-block" aria-label="{COMPANY.name} — Acasă">
					<img
						src={logoPrimaryDark}
						alt="Logo {COMPANY.name}"
						class="h-12 w-auto object-contain sm:h-14"
					/>
				</a>
				<p class="mt-4 text-sm leading-relaxed text-white/75">
					<strong>{COMPANY.name}</strong> — specialist în perii profesionale și piese pentru
					automăturătoare de salubrizare din {COMPANY.foundedYear}.
				</p>
				<p class="mt-2.5 text-xs text-white/60">
					Partener german: <span class="font-medium text-white/85">{COMPANY.germanPartner}</span>
				</p>
			</div>

			<!-- Contact Column -->
			<div class="lg:col-span-4">
				<h3 class="font-display text-xs font-bold tracking-[0.16em] text-safety-orange uppercase">
					Date de contact
				</h3>
				<dl class="mt-4 space-y-2.5 text-sm">
					<div>
						<dt class="text-xs text-white/55">Telefon & WhatsApp</dt>
						<dd>
							<a
								href={COMPANY.phoneHref}
								class="font-display text-base font-bold text-white hover:text-safety-orange"
							>
								{COMPANY.phoneDisplay}
							</a>
						</dd>
					</div>
					<div>
						<dt class="text-xs text-white/55">Email comenzi & oferte</dt>
						<dd>
							<a
								href="mailto:{COMPANY.email}"
								class="font-medium text-white/90 hover:text-safety-orange"
							>
								{COMPANY.email}
							</a>
						</dd>
					</div>
					<div>
						<dt class="text-xs text-white/55">Sediu & livrare</dt>
						<dd class="text-white/85">
							{COMPANY.location} · {COMPANY.coverage}
						</dd>
					</div>
					<div>
						<dt class="text-xs text-white/55">Program</dt>
						<dd class="text-white/80">{COMPANY.schedule}</dd>
					</div>
				</dl>
			</div>

			<!-- Team & Links Column -->
			<div class="grid gap-8 sm:grid-cols-2 lg:col-span-4">
				<div>
					<h3 class="font-display text-xs font-bold tracking-[0.16em] text-safety-orange uppercase">
						Persoane de contact
					</h3>
					<ul class="mt-4 space-y-3 text-sm">
						{#each COMPANY.contacts as person}
							<li>
								<span class="block font-display font-semibold text-white">{person.name}</span>
								<span class="block text-xs text-white/65">{person.role}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div>
					<h3 class="font-display text-xs font-bold tracking-[0.16em] text-safety-orange uppercase">
						Pagini
					</h3>
					<ul class="mt-4 space-y-2 text-sm">
						{#each NAV_LINKS as link}
							<li>
								<a href={link.href} class="text-white/75 transition-colors hover:text-safety-orange">
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>

		<div
			class="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center"
		>
			<p>© {currentYear} {COMPANY.name}. Toate drepturile rezervate.</p>
			<p>Perii profesionale pentru salubrizare · {COMPANY.location}</p>
		</div>
	</div>
</footer>

<!-- Mobile Sticky Quick-Action Bar -->
<div
	class="fixed inset-x-0 bottom-0 z-30 border-t border-stone-line bg-white/95 p-2.5 shadow-[0_-4px_20px_rgba(18,32,28,0.12)] backdrop-blur-md lg:hidden"
>
	<div class="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
		<a
			href={COMPANY.phoneHref}
			class="inline-flex items-center justify-center gap-2 rounded-xl bg-forest-ink px-3 py-2.5 font-display text-xs font-bold text-white"
		>
			<span>Sună {COMPANY.phoneDisplay}</span>
		</a>
		<a
			href={ctaWhatsapp}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-3 py-2.5 font-display text-xs font-bold text-white"
		>
			<span>WhatsApp poză</span>
		</a>
	</div>
</div>
