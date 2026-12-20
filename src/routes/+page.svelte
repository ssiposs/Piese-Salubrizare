<script lang="ts">
	import HomeHero from '#lib/components/HomeHero.svelte';
	import FactStrip from '#lib/components/FactStrip.svelte';
	import HomeBrushOverview from '#lib/components/HomeBrushOverview.svelte';
	import HomeBrandsGrid from '#lib/components/HomeBrandsGrid.svelte';
	import HomeTrustStrip from '#lib/components/HomeTrustStrip.svelte';

	import { SITE_META } from '#lib/content/ro';
	import { COMPANY } from '#lib/data/company';

	const localBusinessSchema = {
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		name: COMPANY.name,
		description: SITE_META.description,
		url: COMPANY.website,
		telephone: '+40745852654',
		email: COMPANY.email,
		foundingDate: String(COMPANY.foundedYear),
		areaServed: {
			'@type': 'Country',
			name: 'Romania'
		},
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Aiud',
			addressRegion: 'Alba',
			addressCountry: 'RO'
		}
	};

	const localBusinessJsonLd = `<script type="application/ld+json">${JSON.stringify(localBusinessSchema)}<\/script>`;
</script>

<svelte:head>
	<title>{SITE_META.title}</title>
	<meta name="description" content={SITE_META.description} />
	<meta name="keywords" content={SITE_META.keywords} />
	<link rel="canonical" href={COMPANY.website} />

	<meta property="og:type" content="website" />
	<meta property="og:locale" content="ro_RO" />
	<meta property="og:site_name" content={COMPANY.shortName} />
	<meta property="og:title" content={SITE_META.title} />
	<meta property="og:description" content={SITE_META.description} />
	<meta property="og:url" content={COMPANY.website} />

	{@html localBusinessJsonLd}
</svelte:head>

<HomeHero />
<FactStrip />
<HomeBrushOverview />
<HomeBrandsGrid />
<HomeTrustStrip />
