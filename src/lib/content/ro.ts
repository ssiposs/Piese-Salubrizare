export interface FaqItem {
	question: string;
	answer: string;
}

export const SITE_META = {
	title: 'Perii automăturătoare și utilaje de salubrizare | Madi Auto Clean SRL',
	description:
		'Specialist în perii profesionale pentru automăturătoare stradale și utilaje de salubrizare din 2013: perii laterale, perii centrale rulou, inele PPL/oțel și distanțiere, perii buruieni și casete aeroport. Calitate verificată, identificare tehnică precisă și livrare rapidă în România.',
	keywords:
		'perii salubrizare, perii automaturatoare, perii laterale, perii centrale rulou, inele perii zig-zag, distantiere perii, perii buruieni, perii caseta aeroport, Madi Auto Clean, piese salubrizare'
} as const;

export const NAV_LINKS = [
	{ href: '/', label: 'Acasă', primary: false },
	{ href: '/perii', label: 'Perii', primary: true },
	{ href: '/piese', label: 'Piese de schimb', primary: false },
	{ href: '/contact', label: 'Contact & Ofertă', primary: false }
] as const;

export const HERO_COPY = {
	eyebrow: 'SPECIALIST PERII SALUBRIZARE · DIN 2013',
	headline: 'Perii industriale pentru orice automăturătoare —',
	headlineAccent: 'calitate verificată.',
	lead: 'Identificare tehnică precisă & livrare rapidă în România. Furnizăm perii laterale, perii centrale rulou, inele plate și zig-zag, perii pentru buruieni și casete aeroportuare — identificate după modelul utilajului, dimensiuni sau o fotografie pe WhatsApp.',
	primaryCta: 'Explorează gama de perii',
	secondaryCta: 'Trimite poză pe WhatsApp',
	badges: [
		'PPL, PET/Rilsan, oțel & Silent Sweeping',
		'Inele plate & zig-zag pe cotele axului',
		'Identificare tehnică precisă'
	]
} as const;

export const FACT_STRIP = [
	{
		value: 'Din 2013',
		label: 'Experiență specializată',
		detail: 'Peste un deceniu dedicat utilajelor de salubrizare din România.'
	},
	{
		value: 'Calitate UE',
		label: 'Perii profesionale verificate',
		detail: 'Materiale rezistente la abraziune pentru exploatare intensivă.'
	},
	{
		value: '14+ mărci',
		label: 'Acoperire completă',
		detail: 'Bucher, Schmidt, Hako, Faun, Johnston, Ravo, Dulevo, Scarab și altele.'
	},
	{
		value: 'Național',
		label: 'Livrare rapidă în România',
		detail: 'Identificare tehnică precisă și expediere rapidă oriunde în țară.'
	}
] as const;

export interface MaterialSpec {
	id: string;
	name: string;
	subtitle: string;
	badge: string;
	bestFor: string[];
	summary: string;
}

export const MATERIALS: MaterialSpec[] = [
	{
		id: 'ppl',
		name: 'PPL (Polipropilenă) & PET / Rilsan',
		subtitle: 'Întreținere curentă & pavaje sensibile',
		badge: 'Standard & Suprafețe fragile',
		bestFor: [
			'PPL flexibil pentru măturare zilnică, praf fin și frunze',
			'Poliester (PET) sau Rilsan (PA) pentru curățare energică pe piatră cubică și pavaje delicate',
			'Curățare eficientă fără zgârieturi și nivel redus de zgomot'
		],
		summary:
			'Polipropilena (PPL) acoperă întreținerea zilnică, iar fibrele sintetice rigide (PET / Rilsan) sunt potrivite pentru pavaje sensibile unde sârma de oțel nu este recomandată.'
	},
	{
		id: 'mixt',
		name: 'Mixt (PPL + Oțel plat / PPL + PET)',
		subtitle: 'Măturare intensivă & utilizare urbană zilnică',
		badge: 'Cel mai ales stradal',
		bestFor: [
			'Combină flexibilitatea polimerului cu forța de desprindere a sârmei plate',
			'Potrivit pentru străzi urbane, rigole cu nisip, parcări și platforme logistice',
			'Echilibru bun între eficiența la bordură și durata de utilizare'
		],
		summary:
			'Combinația de fire sintetice cu sârmă plată din oțel este cea mai utilizată variantă pentru salubrizarea stradală cu mizerie aderentă și praf fin.'
	},
	{
		id: 'otel',
		name: '100% Oțel (plat, ondulat, cablu)',
		subtitle: 'Mizerie compactată & îndepărtare buruieni',
		badge: 'Heavy-Duty & Vegetație',
		bestFor: [
			'Vegetație ușoară: oțel ondulat (crimped) combinat cu oțel plat',
			'Vegetație densă: mănunchiuri și cabluri din oțel de înaltă rezistență',
			'Îndepărtare mecanică a buruienilor fără erbicide chimice'
		],
		summary:
			'Recomandat pentru noroi întărit, șantiere și smulgerea mecanică a buruienilor din rosturi și de lângă borduri (pe utilaje cu cuplu adecvat).'
	},
	{
		id: 'silent',
		name: 'Silent Sweeping (Oțel dublu îmbrăcat)',
		subtitle: 'Zgomot redus · protecție anti-rupere',
		badge: 'Tehnologie Long-Life',
		bestFor: [
			'Sârmă de oțel dublă protejată în manta polimerică',
			'Reduce zgomotul la măturarea nocturnă în zone rezidențiale',
			'Protejează firul metalic împotriva ruperii premature'
		],
		summary:
			'Îmbină puterea de curățare a oțelului cu protecția polimerului — o opțiune practică pentru măturare urbană intensivă cu nivel redus de zgomot.'
	}
];

export const RING_GENERAL_INFO = {
	lead: 'Inele plate și zig-zag în diametre uzuale, identificate după cotele axului.',
	details: [
		{
			title: 'Inele ondulate (zig-zag)',
			description:
				'Se montează continuu pe tambur fără distanțiere separate, asigurând acoperire uniformă și înlocuire rapidă.'
		},
		{
			title: 'Inele plate & distanțiere',
			description:
				'Disponibile în variante PPL, oțel plat sau mixte, cu inele distanțiere din plastic sau metal pentru reglarea densității.'
		},
		{
			title: 'Identificare exactă după ax',
			description:
				'Pentru ofertare corectă ne sunt suficiente diametrul exterior, diametrul interior (cu 1 sau 2 pinteni) și lungimea tamburului.'
		}
	]
} as const;

export const PROCESS_STEPS = [
	{
		step: '01',
		title: 'Ne trimiteți modelul utilajului sau o poză',
		description:
			'Completați formularul, ne sunați sau trimiteți direct pe WhatsApp o fotografie cu peria uzată ori cu plăcuța utilajului.'
	},
	{
		step: '02',
		title: 'Identificare tehnică și alegerea firului',
		description:
			'Verificăm cotele exacte (diametru exterior, prindere, lungime) și vă recomandăm materialul potrivit (PPL, PET/PA, mixt, oțel sau Silent) pentru aplicația dumneavoastră.'
	},
	{
		step: '03',
		title: 'Confirmare și livrare rapidă în România',
		description:
			'Livrăm oriunde în România din stoc sau la comandă, cu identificare tehnică precisă pentru fiecare utilaj din flotă.'
	}
] as const;

export interface SparePartGroup {
	code: string;
	title: string;
	subtitle: string;
	items: string[];
}

export const SPARE_PART_GROUPS: SparePartGroup[] = [
	{
		code: '01',
		title: 'Furtunuri de aspirație & tubulatură',
		subtitle: 'Sisteme de colectare aer & frunze',
		items: [
			'Furtunuri de aspirație rezistente la abraziune (poliuretan / cauciuc)',
			'Furtunuri pentru colectare frunze, coturi și tubulatură aspirator',
			'Coliere, flanșe și manșoane de legătură OEM'
		]
	},
	{
		code: '02',
		title: 'Protecții anti-uzură & In-liner',
		subtitle: 'Prelungirea vieții carcaselor',
		items: [
			'Protecții In-liner din poliuretan pentru gura de aspirație',
			'Căptușeli și plăci anti-abraziune pentru tubulatură și buncăr',
			'Reducerea uzurii premature la aspirarea nisipului și pietrișului'
		]
	},
	{
		code: '03',
		title: 'Gură de aspirație, roți & patine',
		subtitle: 'Tren de rulare aspirator',
		items: [
			'Roți complete pentru aspirator (dimensiuni OEM)',
			'Patine de alunecare, plăci de uzură și clapete aspirator',
			'Cadre suport și ansambluri complete stânga/dreapta'
		]
	},
	{
		code: '04',
		title: 'Produse din cauciuc, benzi & etanșări',
		subtitle: 'Menținerea depresiunii optime',
		items: [
			'Chedere și garnituri de etanșare buncăr / clapă spate',
			'Benzi și fuste din cauciuc pentru gura de aspirație',
			'Garnituri inelare pentru furtunuri și capace de vizitare'
		]
	},
	{
		code: '05',
		title: 'Sistem de apă & hidraulică perii',
		subtitle: 'Control praf & acționare perii',
		items: [
			'Pompe de apă curată și apă reciclată + kituri de reparație și garnituri',
			'Duze simple și duble de pulverizare pentru perii laterale',
			'Hidromotoare OMP/OMR, cilindri pneumatici/hidraulici, lagăre și tiranți'
		]
	},
	{
		code: '06',
		title: 'Kituri de mentenanță & filtre',
		subtitle: 'Revizii de sezon pe tip de utilaj',
		items: [
			'Filtre hidraulice, de aer, de apă și ulei pentru automăturătoare',
			'Seturi de consumabile pregătite pe serie și model de utilaj',
			'Aprovizionare centralizată alături de comenzile de perii'
		]
	}
];

export const FAQ_ITEMS: FaqItem[] = [
	{
		question: 'Pot comanda perii dacă nu cunosc codul original (OEM) al piesei?',
		answer:
			'Da. Este suficient să ne transmiteți marca și modelul automăturătoarei (sau seria de șasiu), ori să ne trimiteți pe WhatsApp o fotografie cu peria veche și 3 dimensiuni simple (diametrul exterior, diametrul interior/prinderea și lungimea sau înălțimea firului). Identificăm noi modelul compatibil.'
	},
	{
		question: 'Cum aleg între PPL, PET/Rilsan, mixt, 100% oțel sau Silent Sweeping?',
		answer:
			'Pentru întreținere zilnică recomandăm PPL; pentru pavaje sensibile (piatră cubică), fibre sintetice rigide PET/Rilsan; pentru salubrizare stradală zilnică, varianta mixtă (PPL + oțel plat) sau Silent Sweeping (zgomot redus); iar pentru noroi uscat și buruieni la bordură, 100% oțel plat, ondulat sau cablu de oțel.'
	},
	{
		question: 'Aveți inele de perie și distanțiere pentru tamburi frontali și de deszăpezire?',
		answer:
			'Da. Furnizăm inele plate și zig-zag în diametre uzuale, alături de distanțiere din plastic sau metal — identificate exact după cotele axului (diametru exterior, diametru interior / pinteni și lungimea tamburului).'
	},
	{
		question: 'Aveți perii și piese pentru o flotă cu utilaje de mărci diferite (ex. Bucher, Schmidt, Faun, Hako)?',
		answer:
			'Da. Putem pregăti o ofertă centralizată pentru întreaga flotă mixtă — perii și piese de uzură complementare (furtunuri, protecții In-liner, roți aspirator, pompe, garnituri) — cu identificare tehnică pentru fiecare utilaj.'
	},
	{
		question: 'Livrați în toată România?',
		answer:
			'Da. Sediul nostru este în Aiud (jud. Alba), însă livrăm prin curierat rapid și transport paletizat către operatori de salubrizare, parcuri industriale, centre logistice și aeroporturi din toată țara.'
	}
];
