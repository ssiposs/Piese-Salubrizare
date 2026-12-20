export interface Testimonial {
	quote: string;
	author: string;
	role: string;
	company: string;
	location?: string;
}

export const TESTIMONIALS: Testimonial[] = [
	{
		quote:
			'Colaborarea cu Madi Auto Clean ne-a simplificat enorm aprovizionarea pentru întreaga flotă. Indiferent de marca automăturătoarei, identifică rapid periile potrivite și le livrează exact cum am stabilit.',
		author: 'Ing. Dan Marian',
		role: 'Director Tehnic',
		company: 'Greendays',
		location: 'România'
	},
	{
		quote:
			'Apreciem promptitudinea, seriozitatea și faptul că putem comanda de la un singur furnizor periile pentru utilaje de mărci diferite. Reducem timpii de staționare și avem predictibilitate pe tot sezonul.',
		author: 'Mircea Oprea',
		role: 'Director Tehnic',
		company: 'SC Urbana SA',
		location: 'Bistrița'
	},
	{
		quote:
			'Cunoașterea tehnică solidă a utilajelor comunale și comunicarea directă fac din Madi Auto Clean un partener de încredere pe piața din România.',
		author: 'Kai Adam',
		role: 'Administrator',
		company: 'Adam Kommunalhandel',
		location: 'Germania'
	}
];
