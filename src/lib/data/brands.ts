import type { BrushTypeOption, FilamentOption } from '#lib/state/quote.svelte';

import bucherLogo from '#lib/assets/brands/bucher.svg';
import schmidtLogo from '#lib/assets/brands/schmidt.svg';
import faunLogo from '#lib/assets/brands/faun.svg';
import johnstonLogo from '#lib/assets/brands/johnston.svg';
import hakoLogo from '#lib/assets/brands/hako.svg';
import ravoLogo from '#lib/assets/brands/ravo.png';
import dulevoLogo from '#lib/assets/brands/dulevo.svg';
import scarabLogo from '#lib/assets/brands/scarab.png';
import tuchelLogo from '#lib/assets/brands/tuchel.svg';
import bemaLogo from '#lib/assets/brands/bema.svg';
import nilfiskLogo from '#lib/assets/brands/nilfisk.svg';
import karcherLogo from '#lib/assets/brands/karcher.svg';
import brockLogo from '#lib/assets/brands/brock.svg';
import mathieuLogo from '#lib/assets/brands/mathieu.jpg';

export interface MachineBrushOption {
	position: string;
	variants: string[];
	quoteType: BrushTypeOption;
	suggestedFilament: FilamentOption;
	note: string;
}

export interface SweeperBrand {
	id: string;
	name: string;
	logo?: string;
	group?: string;
	featured?: boolean;
	modelsHint: string;
	popularModels?: string[];
	brushConfiguration?: MachineBrushOption[];
}

export const SWEEPER_BRANDS: SweeperBrand[] = [
	{
		id: 'bucher',
		name: 'Bucher Schörling',
		logo: bucherLogo,
		featured: true,
		modelsHint: 'V65 / MaxPowa, CityCat 2020, 5006, Optifant 60/70',
		popularModels: ['Bucher V65 / V652 / MaxPowa', 'CityCat 2020 / 2020 XL', 'CityCat 5006', 'Optifant 60 / 70'],
		brushConfiguration: [
			{
				position: 'Perie centrală (rulou)',
				variants: ['PP (standard)', 'PA (poliamidă rezistentă)', 'MIX PP', 'MIX PA'],
				quoteType: 'Perie centrală / cilindrică (rulou)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Rulou principal sub șasiu pe ax original Bucher.'
			},
			{
				position: 'Perii laterale (disc / segmente)',
				variants: ['PPL', 'Oțel plat', 'Mixt PPL + Oțel', 'Silent Sweeping', 'Cablu oțel + filet M12'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Inclusiv variante pentru a 3-a perie frontală de vegetație (CityCat / V65).'
			},
			{
				position: 'Inele de perie & buruieni',
				variants: ['Inele plate PP / Oțel', 'Inele zig-zag', 'Disc metalic vegetație + kit șuruburi'],
				quoteType: 'Perie pentru buruieni / vegetație',
				suggestedFilament: 'Cablu oțel împletit / M12 (buruieni)',
				note: 'Disponibile și discurile suport metalice pentru buruieni.'
			}
		]
	},
	{
		id: 'schmidt',
		name: 'Schmidt',
		logo: schmidtLogo,
		featured: true,
		modelsHint: 'Swingo 200+, Cleango 500, SK 151, CJS/TJS',
		popularModels: ['Swingo 200 / 200+', 'Cleango 500 / 550', 'SK 151', 'CJS / TJS Aeroport'],
		brushConfiguration: [
			{
				position: 'Perii laterale disc',
				variants: ['PPL', 'PET / Rilsan (pavaje)', 'Mixt PPL + Oțel', '100% Oțel plat'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Atât pentru sistemul cu 2 perii tractate, cât și pentru sistemul frontal cu 3 perii.'
			},
			{
				position: 'Perii cilindrice & inele',
				variants: ['Rulou PP / PA', 'Inele zig-zag PPL', 'Inele plate + distanțiere'],
				quoteType: 'Perie centrală / cilindrică (rulou)',
				suggestedFilament: 'PPL (polipropilenă)',
				note: 'Pentru utilaje comunale și atașamente frontale Schmidt.'
			},
			{
				position: 'Casete aeroport & deszăpezire',
				variants: ['Casete PPL (Straight / Wave)', 'Casete oțel arc'],
				quoteType: 'Perie casetă aeroport / deszăpezire',
				suggestedFilament: 'PPL (polipropilenă)',
				note: 'Identificare după cotele L și ZH-ST ale tamburului.'
			}
		]
	},
	{
		id: 'faun',
		name: 'Faun',
		logo: faunLogo,
		group: 'Kirchhoff Gruppe',
		featured: true,
		modelsHint: 'Viajet 4, 5, 6, 7, Viatec AK 461',
		popularModels: ['Viajet 4', 'Viajet 5', 'Viajet 6 / 7', 'Viatec'],
		brushConfiguration: [
			{
				position: 'Perie centrală (rulou)',
				variants: ['PP / PPL', 'PA (Poliamidă)', 'MIX PP / Oțel'],
				quoteType: 'Perie centrală / cilindrică (rulou)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Seturi complete pe lungimile originale Faun Viajet.'
			},
			{
				position: 'Perii laterale & segmente',
				variants: ['PPL', 'Mixt PPL + Oțel', 'Oțel plat', 'Silent Sweeping'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Discuri complete sau segmente rapide pentru rigole.'
			},
			{
				position: 'Perii de etanșare aspirator (strip)',
				variants: ['Bandă galvanizată cu găuri ovale', 'Fire PA / PPL dense'],
				quoteType: 'Perie de etanșare aspirator (strip)',
				suggestedFilament: 'PPL (polipropilenă)',
				note: 'Etanșare perimetrală gură de aspirație Viajet 5 / 6.'
			}
		]
	},
	{
		id: 'johnston',
		name: 'Johnston Sweepers',
		logo: johnstonLogo,
		featured: true,
		modelsHint: 'C200, C201, C401, VT551, VT650, VS650, CN200',
		popularModels: ['VT650 / VS650', 'VT551', 'C200 / C201 / CN200', 'C401'],
		brushConfiguration: [
			{
				position: 'Perie centrală (rulou)',
				variants: ['PP', 'PA (Nylon)', 'MIX PP / Oțel'],
				quoteType: 'Perie centrală / cilindrică (rulou)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Livrate cu antrenare exactă pe lagărele Johnston VT / C.'
			},
			{
				position: 'Perii laterale (disc & segmente)',
				variants: ['Oțel plat', 'Mixt PPL + Oțel', 'PPL', 'Cablu oțel vegetație'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Inclusiv suporturi, hidromotoare și duze stropire compatibile.'
			},
			{
				position: 'Inele de perie',
				variants: ['Inele plate PPL / Oțel', 'Inele zig-zag PPL'],
				quoteType: 'Inele de perie și distanțiere (zig-zag / plate)',
				suggestedFilament: 'PPL (polipropilenă)',
				note: 'Pentru tamburi de măturare cu reîncărcare prin inele.'
			}
		]
	},
	{
		id: 'hako',
		name: 'Hako',
		logo: hakoLogo,
		featured: true,
		modelsHint: 'Citymaster 600, 650, 1250, 1650, 2000, 2200',
		popularModels: ['Citymaster 600 / 650', 'Citymaster 1250 / 1600 / 1650', 'Citymaster 2000 / 2200'],
		brushConfiguration: [
			{
				position: 'Perii laterale (disc compact)',
				variants: ['PPL', 'PET / Rilsan (pavaje)', 'Mixt PPL + Oțel', '100% Oțel'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Ideal configurate pentru centre urbane și zone pietonale.'
			},
			{
				position: 'A 3-a perie / perii buruieni',
				variants: ['Oțel ondulat + plat', 'Cablu oțel împletit'],
				quoteType: 'Perie pentru buruieni / vegetație',
				suggestedFilament: 'Cablu oțel împletit / M12 (buruieni)',
				note: 'Pentru braț frontal de plivire ecologică fără erbicide.'
			},
			{
				position: 'Inele pentru măturătoare frontală',
				variants: ['Inele zig-zag PPL', 'Mixt PPL + Oțel (deszăpezire)'],
				quoteType: 'Inele de perie și distanțiere (zig-zag / plate)',
				suggestedFilament: 'PPL (polipropilenă)',
				note: 'Pentru atașamente frontale de iarnă și curățenie.'
			}
		]
	},
	{
		id: 'ravo',
		name: 'Ravo',
		logo: ravoLogo,
		group: 'Fayat Group',
		featured: true,
		modelsHint: '5-Series, Ravo 540, 5 iSeries, Ravo e5',
		popularModels: ['Ravo 540', 'Ravo 5-Series / 5 iSeries', 'Ravo e5 (electric)'],
		brushConfiguration: [
			{
				position: 'Perii laterale frontale',
				variants: ['PPL', 'Mixt PPL + Oțel', 'Oțel plat', 'Silent Sweeping'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Configurație cu fire orientate pentru măturătoare compacte de mare capacitate.'
			},
			{
				position: 'A 3-a perie (braț extensibil)',
				variants: ['Mixt PPL + Oțel', 'Cablu oțel buruieni', 'PET rigid (piatră cubică)'],
				quoteType: 'Perie pentru buruieni / vegetație',
				suggestedFilament: 'Cablu oțel împletit / M12 (buruieni)',
				note: 'Pentru borduri înalte, parcări și îndepărtare vegetație.'
			},
			{
				position: 'Piese conexe Ravo',
				variants: ['Tubulatură & cot aspirație', 'Garnituri buncăr', 'Set etanșare aspirator 540'],
				quoteType: 'Set complet perii + piese de uzură',
				suggestedFilament: 'Recomandare tehnică',
				note: 'Disponibile pe aceeași comandă cu seturile de perii.'
			}
		]
	},
	{
		id: 'dulevo',
		name: 'Dulevo',
		logo: dulevoLogo,
		group: 'Fayat Group',
		featured: true,
		modelsHint: '850, 3000, 5000, 6000, D6',
		popularModels: ['Dulevo 850', 'Dulevo 3000', 'Dulevo 5000 / 6000', 'Dulevo D6'],
		brushConfiguration: [
			{
				position: 'Perie centrală (rulou mecanic-aspirant)',
				variants: ['PP / PPL', 'PA (Poliamidă)', 'MIX PP / Oțel'],
				quoteType: 'Perie centrală / cilindrică (rulou)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Rulou cu densitate mare pentru sistemele mecanic-aspirante Dulevo.'
			},
			{
				position: 'Perii laterale (disc)',
				variants: ['PPL', 'Mixt PPL + Oțel', '100% Oțel plat'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Diametre standard pentru seriile compacte 850 și grele 3000/6000.'
			}
		]
	},
	{
		id: 'scarab',
		name: 'Scarab',
		logo: scarabLogo,
		group: 'Fayat Group',
		featured: true,
		modelsHint: 'Minor, Merlin, Magnum, Mistral, M6, M65',
		popularModels: ['Scarab Minor', 'Scarab Merlin / Mistral', 'Scarab Magnum', 'Scarab M6 / M65'],
		brushConfiguration: [
			{
				position: 'Perie centrală (rulou)',
				variants: ['PP', 'PA', 'MIX PP / Oțel'],
				quoteType: 'Perie centrală / cilindrică (rulou)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Compatibilă cu axele și antrenările originale Scarab.'
			},
			{
				position: 'Perii laterale (disc & segmente)',
				variants: ['Oțel plat', 'Mixt PPL + Oțel', 'PPL', 'Silent Sweeping'],
				quoteType: 'Perie laterală (disc / segmente)',
				suggestedFilament: 'Mixt (PPL + oțel plat)',
				note: 'Disponibile și tiranți, duze duble și garnituri buncăr Scarab.'
			}
		]
	},
	{ id: 'tuchel', name: 'Tuchel', logo: tuchelLogo, modelsHint: 'Măturătoare frontale & atașamente' },
	{ id: 'bema', name: 'Bema', logo: bemaLogo, modelsHint: 'Măturătoare frontale, tractate & deszăpezire' },
	{ id: 'nilfisk', name: 'Nilfisk', logo: nilfiskLogo, modelsHint: 'City Ranger, Park Ranger' },
	{ id: 'karcher', name: 'Kärcher', logo: karcherLogo, modelsHint: 'Seria MC comunale & industriale' },
	{ id: 'brock', name: 'Brock', logo: brockLogo, modelsHint: 'Automăturătoare stradale SL / VS' },
	{ id: 'mathieu', name: 'Mathieu', logo: mathieuLogo, group: 'Fayat Group', modelsHint: 'Azura, MC 210, Yno' }
];
