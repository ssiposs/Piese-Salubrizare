import type { Picture } from '@sveltejs/enhanced-img';
import type { BrushTypeOption, FilamentOption } from '#lib/state/quote.svelte';

import periiLateraleGama from '#lib/assets/brushes/perii-laterale-gama.png?enhanced';
import perieLateralaMixtaHako from '#lib/assets/brushes/perie-laterala-mixta-hako.jpg?enhanced';
import perieLateralaAlbastraNilfisk from '#lib/assets/brushes/perie-laterala-albastra-nilfisk.jpg?enhanced';
import perieLateralaOtelTuchel from '#lib/assets/brushes/perie-laterala-otel-tuchel.jpg?enhanced';

import periiCentraleGama from '#lib/assets/brushes/perii-centrale-gama.png?enhanced';
import perieCentralaGalbenaPpl from '#lib/assets/brushes/perie-centrala-galbena-ppl.jpg?enhanced';

import inelePerieGama from '#lib/assets/brushes/inele-perie-gama.jpg?enhanced';
import ineleOndulatePplVerde from '#lib/assets/brushes/inele-ondulate-ppl-verde.jpg?enhanced';
import inelePerieSet from '#lib/assets/brushes/inele-perie-set.jpg?enhanced';
import inelOndulatPpl from '#lib/assets/brushes/inel-ondulat-ppl.jpg?enhanced';

import perieBuruieniOtel from '#lib/assets/brushes/perie-buruieni-otel.jpg?enhanced';
import periiBuruieniGama from '#lib/assets/brushes/perii-buruieni-gama.jpg?enhanced';
import discSuportPerieVegetatie from '#lib/assets/brushes/disc-suport-perie-vegetatie.jpg?enhanced';

import casetaAeroportGalbena from '#lib/assets/brushes/caseta-aeroport-galbena.jpg?enhanced';
import tamburCasetePpl from '#lib/assets/brushes/tambur-casete-ppl.jpg?enhanced';
import schitaCasetaAeroport from '#lib/assets/brushes/schita-caseta-aeroport.png?enhanced';

import perieEtansareAspirator from '#lib/assets/brushes/perie-etansare-aspirator.jpg?enhanced';
import fireReconditionarePerii from '#lib/assets/brushes/fire-reconditionare-perii.jpg?enhanced';

export type BrushFilterGroup = 'toate' | 'stradale' | 'buruieni' | 'aeroport' | 'reconditionare';

export interface BrushImageItem {
	src: Picture;
	alt: string;
	caption: string;
	isSchematic?: boolean;
}

export interface BrushCategory {
	id: string;
	code: string;
	title: string;
	shortTitle: string;
	group: Exclude<BrushFilterGroup, 'toate'>;
	groupLabel: string;
	quoteType: BrushTypeOption;
	suggestedFilament: FilamentOption;
	tagline: string;
	description: string;
	technicalHighlight?: string;
	specs: { label: string; value: string }[];
	materials: string[];
	applications: string[];
	compatibleExamples: string;
	primaryImage: BrushImageItem;
	gallery: BrushImageItem[];
}

export const BRUSH_FILTERS: { id: BrushFilterGroup; label: string }[] = [
	{ id: 'toate', label: 'Toate categoriile (7)' },
	{ id: 'stradale', label: 'Stradale & Inele' },
	{ id: 'buruieni', label: 'Buruieni & Vegetație' },
	{ id: 'aeroport', label: 'Aeroport & Deszăpezire' },
	{ id: 'reconditionare', label: 'Etanșare & Recondiționare' }
];

export const BRUSH_CATEGORIES: BrushCategory[] = [
	{
		id: 'perii-laterale',
		code: '01',
		title: 'Perii laterale (disc și segmente)',
		shortTitle: 'Perii laterale',
		group: 'stradale',
		groupLabel: 'Stradale',
		quoteType: 'Perie laterală (disc / segmente)',
		suggestedFilament: 'Mixt (PPL + oțel plat)',
		tagline: 'Fire orientate pe sensul de rotație pentru atac precis la bordură și rigole',
		description:
			'Perii laterale tip disc (suport din polipropilenă reciclabilă, lemn stratificat sau oțel) și segmente modulare cu schimbare rapidă. Firele înclinate valorifică forța centrifugă împotriva bordurii, oferind curățare eficientă a rigolelor și rezistență superioară la abraziune.',
		technicalHighlight:
			'Configurabile pe 4 niveluri de agresivitate: PPL flexibil (întreținere curentă), PET/Rilsan (pavaje sensibile), Mixt PPL + oțel / Silent Sweeping (stradal intensiv) și 100% oțel plat/ondulat (decapare grea).',
		specs: [
			{ label: 'Diametru exterior', value: 'Ø 350 – 1200 mm' },
			{ label: 'Suport prindere', value: 'Plastic reciclabil / Lemn / Oțel / Segmente' },
			{ label: 'Configurații fir', value: 'PPL · PET/PA · Oțel · Mixt · Silent' }
		],
		materials: ['PPL', 'PET / Rilsan (PA)', 'Oțel plat / ondulat', 'Mixt PPL + Oțel', 'Silent Sweeping'],
		applications: [
			'Măturare curentă și intensivă pe rigole și borduri urbane',
			'Suprafețe delicate (piatră cubică, pavaje) cu fire rigide PET / Rilsan fără zgârieturi',
			'Măturare nocturnă silențioasă cu fire metalice duble îmbrăcate (Silent Sweeping)'
		],
		compatibleExamples:
			'Bucher CityCat / V65 / MaxPowa, Schmidt Swingo/Cleango, Hako Citymaster, Johnston VT/C, Faun Viajet, Ravo 540, Scarab, Nilfisk, Tuchel',
		primaryImage: {
			src: periiLateraleGama,
			alt: 'Perii laterale cu diametru mare și segmente pentru automăturătoare — Madi Auto Clean',
			caption: 'Perii laterale tip disc și segmente cu diametru mare'
		},
		gallery: [
			{
				src: periiLateraleGama,
				alt: 'Gamă de perii laterale cu diametru mare pentru automăturătoare stradale',
				caption: 'Configurații disc complet și segmente modulare'
			},
			{
				src: perieLateralaMixtaHako,
				alt: 'Perie laterală mixtă PPL galben și oțel plat compatibilă Hako CM650',
				caption: 'Perie laterală mixtă PPL + sârmă plată (ex. Hako CM650)'
			},
			{
				src: perieLateralaAlbastraNilfisk,
				alt: 'Perie laterală cu fire PPL albastre și suport din lemn stratificat Nilfisk D520',
				caption: 'Perie laterală suport lemn stratificat (ex. Nilfisk D520)'
			},
			{
				src: perieLateralaOtelTuchel,
				alt: 'Perie laterală 100% oțel plat cu șuruburi de prindere Tuchel D350',
				caption: 'Perie laterală heavy-duty 100% oțel plat (ex. Tuchel D350)'
			}
		]
	},
	{
		id: 'perii-centrale',
		code: '02',
		title: 'Perii centrale / cilindrice (rulou)',
		shortTitle: 'Perii centrale rulou',
		group: 'stradale',
		groupLabel: 'Stradale',
		quoteType: 'Perie centrală / cilindrică (rulou)',
		suggestedFilament: 'Mixt (PPL + oțel plat)',
		tagline: 'Rulouri dense PP, PA (poliamidă) sau MIX pentru colectare uniformă sub șasiu',
		description:
			'Perii cilindrice centrale construite pe tuburi robuste din polipropilenă reciclabilă sau oțel, cu densitate calibrată de perforare. Disponibile în variante PP (standard), PA / poliamidă (rezistență sporită la abraziune) și configurații MIX PP / MIX PA.',
		technicalHighlight:
			'Pentru rute extrem de abrazive (asfalt rugos, platforme industriale), varianta din poliamidă (PA) sau MIX PA prelungește semnificativ intervalul dintre schimburi față de polipropilena standard.',
		specs: [
			{ label: 'Diametru exterior', value: 'Ø 250 – 550 mm' },
			{ label: 'Lungime tambur', value: '800 – 2200 mm (OEM / comandă)' },
			{ label: 'Variante fir', value: 'PP · PA (Nylon) · MIX PP · MIX PA' }
		],
		materials: ['PP / PPL', 'PA (Poliamidă / Nylon)', 'MIX PP', 'MIX PA'],
		applications: [
			'Perie principală centrală pentru antrenarea deșeurilor spre gura de aspirație',
			'Colectarea prafului fin, nisipului și resturilor vegetale fără dâre',
			'Montaj direct pe axele și antrenările originale OEM'
		],
		compatibleExamples:
			'Bucher V65 / Optifant / MaxPowa, Johnston VT650/CN200, Faun Viajet 4/5/6, Dulevo 3000/6000, Ravo, Scarab, Schmidt',
		primaryImage: {
			src: periiCentraleGama,
			alt: 'Perii centrale cilindrice rulou pentru automăturătoare — Madi Auto Clean',
			caption: 'Perii cilindrice rulou în variante PP, PA și mixte'
		},
		gallery: [
			{
				src: periiCentraleGama,
				alt: 'Set perii centrale cilindrice cu dispunere elicoidală',
				caption: 'Rulouri centrale cu miez rezistent și densitate ridicată'
			},
			{
				src: perieCentralaGalbenaPpl,
				alt: 'Perie centrală rulou cu fire PPL galbene pe miez din plastic',
				caption: 'Perie centrală PPL cu densitate optimizată pentru praf fin'
			}
		]
	},
	{
		id: 'inele-perie',
		code: '03',
		title: 'Inele de perie și distanțiere (zig-zag & plate)',
		shortTitle: 'Inele & distanțiere',
		group: 'stradale',
		groupLabel: 'Stradale & Frontale',
		quoteType: 'Inele de perie și distanțiere (zig-zag / plate)',
		suggestedFilament: 'PPL (polipropilenă)',
		tagline: 'Inele plate și zig-zag în diametre uzuale, identificate după cotele axului',
		description:
			'Gamă completă de inele de perie plate (drepte) și în zig-zag (ondulate), alături de inele distanțiere din plastic sau metal pentru reîncărcarea tamburilor de măturătoare frontale, tractate și utilaje de deszăpezire.',
		technicalHighlight:
			'Identificăm rapid setul compatibil după diametrul exterior, diametrul interior (cu 1 sau 2 pinteni de antrenare) și lungimea totală a axului.',
		specs: [
			{ label: 'Dimensiuni', value: 'Diametre uzuale, pe cotele axului' },
			{ label: 'Tip profil', value: 'Ondulat (zig-zag) · Plat (cu distanțiere)' },
			{ label: 'Distanțiere', value: 'Plastic sau metal, compatibile cu axul' }
		],
		materials: ['PPL zig-zag / plat', 'PET', 'Oțel plat', 'Mixt PPL/PET', 'Mixt PPL/Oțel'],
		applications: [
			'Măturătoare frontale pe tractor, încărcător sau utilaje comunale',
			'Inele speciale de zăpadă și deszăpezire drumuri / platforme logistice',
			'Montaj rapid fără distanțiere (zig-zag) sau alternat PPL + oțel pentru mizerie grea'
		],
		compatibleExamples:
			'Bema, Tuchel, Schmidt, Johnston, Kärcher, Hako și atașamente frontale comunale sau de iarnă',
		primaryImage: {
			src: inelePerieGama,
			alt: 'Inele de perie ondulate și plate din PPL și oțel — Madi Auto Clean',
			caption: 'Inele ondulate (zig-zag) și plate în variante PPL, PET, oțel și mixte'
		},
		gallery: [
			{
				src: inelePerieGama,
				alt: 'Gamă completă de inele de perie PPL și sârmă de oțel',
				caption: 'Inele cu miez metalic și din plastic în diametre multiple'
			},
			{
				src: ineleOndulatePplVerde,
				alt: 'Detaliu inele ondulate zig-zag din PPL verde montate pe tambur',
				caption: 'Inele în zig-zag — acoperire continuă fără distanțiere intermediare'
			},
			{
				src: inelePerieSet,
				alt: 'Set inele de perie albastre, verzi și albe pentru tambur',
				caption: 'Inele cu pinteni de antrenare pentru fixare fermă pe tambur'
			},
			{
				src: inelOndulatPpl,
				alt: 'Inel individual de perie ondulat din polipropilenă verde',
				caption: 'Inel individual ondulat PPL de înaltă rezistență'
			}
		]
	},
	{
		id: 'perii-buruieni',
		code: '04',
		title: 'Perii pentru buruieni și vegetație',
		shortTitle: 'Perii buruieni',
		group: 'buruieni',
		groupLabel: 'Buruieni & Vegetație',
		quoteType: 'Perie pentru buruieni / vegetație',
		suggestedFilament: 'Cablu oțel împletit / M12 (buruieni)',
		tagline: 'Plivire mecanică ecologică fără erbicide, pe 3 trepte de agresivitate',
		description:
			'Soluții ecologice fără pesticide pentru smulgerea rapidă a buruienilor crescute la borduri, rigole și între dalele de pavaj. Disponibile în configurații cu oțel ondulat + plat (vegetație ușoară), cablu oțel + sârmă plată (densă) sau 100% cablu oțel împletit (inclusiv elemente cu filet M12).',
		technicalHighlight:
			'Notă tehnică: periile agresive 100% cablu oțel necesită braț frontal (a 3-a perie) sau utilaj cu cuplu hidraulic adecvat; furnizăm și discurile metalice suport + kiturile de șuruburi.',
		specs: [
			{ label: 'Trepte agresivitate', value: 'Ușoară · Intensivă · Desțelenire totală' },
			{ label: 'Element activ', value: 'Oțel ondulat / plat · Cablu împletit · M12' },
			{ label: 'Accesorii', value: 'Manșoane protecție · Discuri metalice & șuruburi' }
		],
		materials: ['Oțel ondulat + plat', 'Cablu oțel + oțel plat', '100% Cablu oțel / M12'],
		applications: [
			'Îndepărtarea ecologică (fără erbicide) a vegetației de la borduri și trotuare',
			'Curățarea rosturilor din pavaje, piețe și parcuri municipale',
			'Montaj pe a 3-a perie frontală (ex. Bucher CityCat / V65) sau utilaje dedicate'
		],
		compatibleExamples:
			'Bucher CityCat 2020/5006 & V65 (braț frontal), Hako Citymaster, Schmidt Swingo, Nilfisk, perii hidraulice de vegetație',
		primaryImage: {
			src: perieBuruieniOtel,
			alt: 'Perie laterală pentru buruieni și vegetație cu mănunchiuri de oțel și manșoane — Madi Auto Clean',
			caption: 'Perie de vegetație cu mănunchiuri armate de oțel plat și manșoane'
		},
		gallery: [
			{
				src: perieBuruieniOtel,
				alt: 'Perie profesională pentru îndepărtarea buruienilor cu suport din lemn stratificat',
				caption: 'Mănunchiuri de oțel cu manșoane anti-desfacere pentru viață lungă'
			},
			{
				src: periiBuruieniGama,
				alt: 'Gamă de perii pentru buruieni cu cabluri de oțel și discuri metalice',
				caption: 'Configurații cu cabluri împletite, oțel ondulat și discuri conice'
			},
			{
				src: discSuportPerieVegetatie,
				alt: 'Disc metalic suport cu kit de șuruburi pentru perie vegetație Bucher CC 5006',
				caption: 'Disc suport metalic + kit șuruburi (ex. Bucher CC 5006)'
			}
		]
	},
	{
		id: 'perii-aeroport',
		code: '05',
		title: 'Perii casetă pentru aeroporturi și deszăpezire',
		shortTitle: 'Casete aeroport',
		group: 'aeroport',
		groupLabel: 'Aeroport & Deszăpezire',
		quoteType: 'Perie casetă aeroport / deszăpezire',
		suggestedFilament: 'PPL (polipropilenă)',
		tagline: 'Casete calibrate (Straight / Wave) pentru piste de mare viteză și iarnă',
		description:
			'Casete de perie cu profil calibrat (Straight sau Wave) din PPL rezistent la temperaturi joase sau sârmă de oțel, concepute pentru tamburii utilajelor aeroportuare și de deszăpezire intensivă. Schimbare rapidă prin glisare în canalele tamburului.',
		technicalHighlight:
			'Pentru ofertare precisă sunt suficiente lungimea casetei (L), înălțimea firului (ZH-ST) și profilul bazei de prindere din canal — conform schiței tehnice din galerie.',
		specs: [
			{ label: 'Profil casetă', value: 'Straight (drept) / Wave (ondulat)' },
			{ label: 'Cote identificare', value: 'Lungime (L) · Înălțime fir (ZH-ST)' },
			{ label: 'Material', value: 'PPL anti-îngheț / Oțel arc / Mixt' }
		],
		materials: ['PPL anti-îngheț', 'Oțel arc', 'Mixt PPL + Oțel'],
		applications: [
			'Deszăpezirea și curățarea pistelor și căilor de rulare aeroportuare',
			'Întreținerea de iarnă pe autostrăzi și drumuri expres',
			'Înlocuire modulară rapidă a casetelor uzate pe același tambur'
		],
		compatibleExamples:
			'Schmidt CJS/TJS, Bucher și tamburi standard aeroportuari sau de deszăpezire cu canal de prindere',
		primaryImage: {
			src: casetaAeroportGalbena,
			alt: 'Perie casetă din PPL galben pentru piste aeroportuare — Madi Auto Clean',
			caption: 'Casetă individuală PPL pentru tamburi aeroportuari'
		},
		gallery: [
			{
				src: casetaAeroportGalbena,
				alt: 'Perie casetă galbenă pentru aeroport cu bază ranforsată',
				caption: 'Casetă PPL de mare rezistență la turații ridicate'
			},
			{
				src: tamburCasetePpl,
				alt: 'Detaliu montare casete de perie PPL în canalele tamburului aeroportuar',
				caption: 'Sistem de glisare rapidă a casetelor în tambur'
			},
			{
				src: schitaCasetaAeroport,
				alt: 'Schiță tehnică casetă perie aeroport — cote L, ZH-ST, Straight și Wave',
				caption: 'Schiță tehnică: cotele L (lungime) și ZH-ST (înălțime fir)',
				isSchematic: true
			}
		]
	},
	{
		id: 'perii-etansare',
		code: '06',
		title: 'Perii de etanșare (strip) pentru aspirator',
		shortTitle: 'Perii etanșare',
		group: 'reconditionare',
		groupLabel: 'Etanșare & Aspirator',
		quoteType: 'Perie de etanșare aspirator (strip)',
		suggestedFilament: 'PPL (polipropilenă)',
		tagline: 'Mențin depresiunea optimă și limitează ridicarea prafului la gura de aspirație',
		description:
			'Perii liniare tip strip cu profil metalic galvanizat perforat și fire flexibile dense. Asigură etanșarea perimetrală a gurii de aspirație și a clapetelor, crescând eficiența colectării prafului fin PM10.',
		specs: [
			{ label: 'Profil', value: 'Bandă oțel galvanizat cu găuri ovale de reglaj' },
			{ label: 'Aplicație', value: 'Gură aspirație · Clapete · Carcase perie' },
			{ label: 'Livrare', value: 'Lungimi OEM exacte sau debitate la comandă' }
		],
		materials: ['Nylon / PA flexibil', 'PPL dens'],
		applications: [
			'Etanșare gură de aspirație automăturătoare (ex. Faun Viajet 5/6)',
			'Limitarea ridicării prafului fin în zone urbane',
			'Reglaj simplu al înălțimii datorită găurilor ovale'
		],
		compatibleExamples: 'Faun Viajet 4/5/6, Bucher, Schmidt, Johnston, Scarab',
		primaryImage: {
			src: perieEtansareAspirator,
			alt: 'Perie de etanșare tip strip cu profil metalic pentru aspirator Faun Viajet 5',
			caption: 'Perie strip cu șină galvanizată și găuri ovale de reglaj'
		},
		gallery: [
			{
				src: perieEtansareAspirator,
				alt: 'Perie etanșare aspirator Faun Viajet cu profil metalic galvanizat',
				caption: 'Profil metalic rezistent la coroziune, pregătit pentru montaj'
			}
		]
	},
	{
		id: 'fire-reconditionare',
		code: '07',
		title: 'Fire PPL, sârmă plană și recondiționare',
		shortTitle: 'Fire & Recondiționare',
		group: 'reconditionare',
		groupLabel: 'Recondiționare',
		quoteType: 'Fire PPL / sârmă plană recondiționare',
		suggestedFilament: 'Oțel plat / oțel ondulat (heavy-duty)',
		tagline: 'Materiale de umplere calibrate pentru ateliere care recondiționează perii',
		description:
			'Furnizăm sârmă plană din oțel cu elasticitate ridicată și mănunchiuri de fire PPL tăiate la cotă pentru atelierele care recondiționează perii laterale sau segmente, alături de discuri suport și accesorii de montaj.',
		specs: [
			{ label: 'Sârmă oțel', value: 'Sârmă plană elastică, tăiată la dimensiune' },
			{ label: 'Fire polimer', value: 'Mănunchiuri PPL diverse secțiuni' },
			{ label: 'Ambalare', value: 'Legături / cutii pentru ateliere proprii' }
		],
		materials: ['Sârmă oțel plat', 'Fire PPL tăiate'],
		applications: [
			'Recondiționarea periilor laterale și a segmentelor uzate',
			'Întreținerea flotelor cu ateliere interne de mentenanță',
			'Optimizarea costurilor recurente cu consumabile'
		],
		compatibleExamples: 'Universal — furnizare după dimensiunile și profilul cerut de atelier',
		primaryImage: {
			src: fireReconditionarePerii,
			alt: 'Fire PPL și mănunchiuri de sârmă plană din oțel pentru recondiționare perii',
			caption: 'Mănunchiuri PPL și sârmă plană de oțel pentru recondiționare'
		},
		gallery: [
			{
				src: fireReconditionarePerii,
				alt: 'Set materiale recondiționare perii — mănunchiuri PPL galbene și sârmă plată oțel',
				caption: 'Materiale calibrate pentru durată de viață constantă'
			}
		]
	}
];
