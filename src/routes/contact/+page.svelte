<script lang="ts">
	import QuoteForm from '#lib/components/QuoteForm.svelte';
	import ProcessSteps from '#lib/components/ProcessSteps.svelte';
	import AboutTestimonials from '#lib/components/AboutTestimonials.svelte';
	import FaqSection from '#lib/components/FaqSection.svelte';
	import { FAQ_ITEMS } from '#lib/content/ro';
	import { COMPANY, buildWhatsAppUrl } from '#lib/data/company';

	const quickWhatsapp = buildWhatsAppUrl(
		'Bună ziua! Doresc o ofertă de perii / piese pentru utilajele noastre.'
	);

	const faqSchema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: FAQ_ITEMS.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer
			}
		}))
	};

	const faqJsonLd = `<script type="application/ld+json">${JSON.stringify(faqSchema)}<\/script>`;
</script>

<svelte:head>
	<title>Contact, Cerere de Ofertă & Despre noi | {COMPANY.name}</title>
	<meta
		name="description"
		content="Solicită ofertă rapidă pentru perii de automăturătoare și utilaje de salubrizare. Telefon & WhatsApp: 0745 852 654, email madiautoclean@yahoo.ro, Aiud, jud. Alba."
	/>
	{@html faqJsonLd}
</svelte:head>

<!-- Top Split: Contact Details + Dedicated Quote Form -->
<section class="bg-tech-grid border-b border-stone-line pt-10 pb-16 sm:pt-14 sm:pb-22">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs font-medium text-muted-ink">
			<a href="/" class="hover:text-safety-orange">Acasă</a>
			<span aria-hidden="true">/</span>
			<span class="font-semibold text-forest-ink">Contact & Ofertă</span>
		</nav>

		<div class="mt-6 grid items-start gap-10 lg:grid-cols-12">
			<!-- Left: Direct Contact Info -->
			<div class="lg:col-span-6">
				<span class="font-display text-xs font-bold tracking-[0.16em] text-brand-green uppercase">
					Contact direct · {COMPANY.location}
				</span>
				<h1 class="mt-2 font-display text-3xl font-bold tracking-tight text-forest-ink sm:text-5xl">
					Trimiteți modelul utilajului și primiți oferta rapid
				</h1>
				<p class="mt-4 text-base leading-relaxed text-muted-ink">
					Ne puteți suna direct, ne puteți trimite o fotografie cu peria veche pe WhatsApp sau
					puteți completa formularul alăturat. Identificăm noi cotele exacte.
				</p>

				<!-- Direct Cards -->
				<div class="mt-8 grid gap-4 sm:grid-cols-2">
					<a
						href={COMPANY.phoneHref}
						class="rounded-2xl border border-stone-line bg-white p-5 transition-colors hover:border-safety-orange"
					>
						<span class="block font-display text-xs font-bold tracking-wider text-safety-orange uppercase">
							Telefon & Comenzi
						</span>
						<span class="mt-1.5 block font-display text-xl font-bold text-forest-ink">
							{COMPANY.phoneDisplay}
						</span>
						<span class="mt-1 block text-xs text-muted-ink">{COMPANY.schedule}</span>
					</a>

					<a
						href={quickWhatsapp}
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-2xl border border-brand-green/30 bg-brand-green-soft/65 p-5 transition-colors hover:bg-brand-green-soft"
					>
						<span class="block font-display text-xs font-bold tracking-wider text-brand-green uppercase">
							WhatsApp rapid (cu poză)
						</span>
						<span class="mt-1.5 block font-display text-xl font-bold text-forest-ink">
							{COMPANY.phoneDisplay}
						</span>
						<span class="mt-1 block text-xs text-forest-ink/75">Ideal pentru poze cu perii sau plăcuțe</span>
					</a>

					<a
						href="mailto:{COMPANY.email}"
						class="rounded-2xl border border-stone-line bg-white p-5 transition-colors hover:border-forest-ink/40"
					>
						<span class="block font-display text-xs font-bold tracking-wider text-muted-ink uppercase">
							Email oferte & liste flote
						</span>
						<span class="mt-1.5 block break-all font-display text-base font-bold text-forest-ink">
							{COMPANY.email}
						</span>
						<span class="mt-1 block text-xs text-muted-ink">{COMPANY.coverage}</span>
					</a>

					<div class="rounded-2xl border border-stone-line bg-white p-5">
						<span class="block font-display text-xs font-bold tracking-wider text-muted-ink uppercase">
							Echipa de contact
						</span>
						<ul class="mt-2 space-y-1.5 text-xs">
							{#each COMPANY.contacts as person}
								<li>
									<strong class="font-display text-forest-ink">{person.name}</strong>
									<span class="block text-muted-ink">{person.role}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>

			<!-- Right: Dedicated Quote Form -->
			<div class="lg:col-span-6">
				<QuoteForm />
			</div>
		</div>
	</div>
</section>

<ProcessSteps />
<AboutTestimonials />
<FaqSection />
