import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repositoryRoot = dirname(fileURLToPath(import.meta.url));
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const appSourceDirectory = join(repositoryRoot, 'app');
const screenshotSourceDirectory = join(repositoryRoot, 'screenshots');
const appOutputDirectory = join(outputDirectory, 'app');
const screenshotOutputDirectory = join(outputDirectory, 'screenshots');

mkdirSync(outputDirectory, { recursive: true });
// The dossier describes the app files copied into this output.
cpSync(appSourceDirectory, appOutputDirectory, { recursive: true });
mkdirSync(screenshotOutputDirectory, { recursive: true });
// Keep the screenshots folder present even when the repository has no captures.
if (existsSync(screenshotSourceDirectory)) {
  cpSync(screenshotSourceDirectory, screenshotOutputDirectory, { recursive: true });
}

// These limits bound the text, screenshots, and copied app inventory.
const dossierBytes = buildDossier(outputDirectory, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDirectory, 'dossier.json'), dossierBytes);
