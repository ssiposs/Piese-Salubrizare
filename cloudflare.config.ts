import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'piese-salubrizare',
		compatibilityDate: '2026-12-20',
		workersDev: true,
		previewUrls: true,
		assets: {
			htmlHandling: 'auto-trailing-slash'
		}
	}
});
