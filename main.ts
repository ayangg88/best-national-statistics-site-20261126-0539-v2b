import * as disk from "node:fs";
import { join as childPath } from "node:path";
import { fileURLToPath as localFilePath } from "node:url";
import { buildDossier as assembleEntryDossier } from "./vendor/makefun-frontend.ts";

const repositoryRoot = localFilePath(new URL("./", import.meta.url));
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const submittedScreenshots = childPath(outputFolder, "screenshots");
const repositoryScreenshots = childPath(repositoryRoot, "screenshots");

// Hand in the app tree together with any captured previews.
disk.mkdirSync(outputFolder, { recursive: true });
disk.cpSync(childPath(repositoryRoot, "app"), childPath(outputFolder, "app"), { recursive: true });
disk.mkdirSync(submittedScreenshots, { recursive: true });
if (disk.existsSync(repositoryScreenshots)) disk.cpSync(repositoryScreenshots, submittedScreenshots, { recursive: true });

// These limits keep the dossier within the entry's allotted size.
const dossierBytes = assembleEntryDossier(outputFolder, {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  app_max_files: 993,
  app_max_bytes: 16_777_216,
});
// Preserve the builder's exact bytes in the submitted dossier.
disk.writeFileSync(childPath(outputFolder, "dossier.json"), dossierBytes);
