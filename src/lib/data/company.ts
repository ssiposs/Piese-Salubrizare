export const COMPANY = {
	name: 'SC MADI AUTO CLEAN SRL',
	shortName: 'Madi Auto Clean',
	tagline: 'UN NUME, TOATE PIESELE',
	brushTagline: 'Perii profesionale pentru utilaje de salubrizare',
	foundedYear: 2013,
	location: 'Aiud, jud. Alba, România',
	coverage: 'Livrare rapidă în toată România',
	phoneDisplay: '0745 852 654',
	phoneHref: 'tel:+40745852654',
	whatsappNumber: '40745852654',
	email: 'madiautoclean@yahoo.ro',
	website: 'https://piesesalubrizare.ro',
	germanPartner: 'Adam Kommunalhandel (Germania)',
	contacts: [
		{ name: 'Moldovan Adrian', role: 'Administrator & Identificare tehnică' },
		{ name: 'Moldovan Gianina', role: 'Secretariat' }
	],
	schedule: 'Luni – Vineri, 08:00 – 17:00'
} as const;

export function buildWhatsAppUrl(message: string): string {
	return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
	return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
