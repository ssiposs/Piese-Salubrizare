import { goto } from '$app/navigation';

export type BrushTypeOption =
	| 'Perie laterală (disc / segmente)'
	| 'Perie centrală / cilindrică (rulou)'
	| 'Inele de perie și distanțiere (zig-zag / plate)'
	| 'Perie pentru buruieni / vegetație'
	| 'Perie casetă aeroport / deszăpezire'
	| 'Perie de etanșare aspirator (strip)'
	| 'Fire PPL / sârmă plană recondiționare'
	| 'Set complet perii + piese de uzură'
	| 'Nu sunt sigur — doresc recomandare';

export type FilamentOption =
	| 'Mixt (PPL + oțel plat)'
	| 'PPL (polipropilenă)'
	| 'PET / Rilsan (PA) — suprafețe sensibile'
	| 'Oțel plat / oțel ondulat (heavy-duty)'
	| 'Silent Sweeping (oțel dublu îmbrăcat)'
	| 'Cablu oțel împletit / M12 (buruieni)'
	| 'Recomandare tehnică';

export const BRUSH_TYPE_OPTIONS: BrushTypeOption[] = [
	'Perie laterală (disc / segmente)',
	'Perie centrală / cilindrică (rulou)',
	'Inele de perie și distanțiere (zig-zag / plate)',
	'Perie pentru buruieni / vegetație',
	'Perie casetă aeroport / deszăpezire',
	'Perie de etanșare aspirator (strip)',
	'Fire PPL / sârmă plană recondiționare',
	'Set complet perii + piese de uzură',
	'Nu sunt sigur — doresc recomandare'
];

export const FILAMENT_OPTIONS: FilamentOption[] = [
	'Mixt (PPL + oțel plat)',
	'PPL (polipropilenă)',
	'PET / Rilsan (PA) — suprafețe sensibile',
	'Oțel plat / oțel ondulat (heavy-duty)',
	'Silent Sweeping (oțel dublu îmbrăcat)',
	'Cablu oțel împletit / M12 (buruieni)',
	'Recomandare tehnică'
];

class QuoteRequestState {
	brushType = $state<BrushTypeOption>('Perie laterală (disc / segmente)');
	filament = $state<FilamentOption>('Mixt (PPL + oțel plat)');
	machine = $state('');
	dimensions = $state('');
	quantity = $state('');
	contact = $state('');
	highlightPulse = $state(false);

	async prefillFromCatalog(
		brushType: BrushTypeOption,
		suggestedFilament?: FilamentOption,
		options?: { machine?: string; dimensions?: string }
	) {
		this.brushType = brushType;
		if (suggestedFilament) {
			this.filament = suggestedFilament;
		}
		if (options?.machine) {
			this.machine = options.machine;
		}
		if (options?.dimensions) {
			this.dimensions = options.dimensions;
		}
		this.highlightPulse = true;
		setTimeout(() => {
			this.highlightPulse = false;
		}, 2000);

		const existingForm = document.getElementById('oferta');
		if (!existingForm) {
			await goto('/contact#oferta');
		}

		setTimeout(() => {
			const el = document.getElementById('oferta');
			el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
			const targetId = options?.machine ? 'quote-contact' : 'quote-machine';
			const input = document.getElementById(targetId) as HTMLInputElement | null;
			input?.focus({ preventScroll: true });
		}, 180);
	}
}

export const quoteState = new QuoteRequestState();
