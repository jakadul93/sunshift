/**
 * SUNSHIFT — Sweep Day Into Night
 * Entry point for make.fun bounty best-spot-the-difference-game-20261216-0400.
 * Copies the offline procedural Canvas 2D game under game/ and its 4 screenshots under
 * screenshots/ into the grader output directory, then builds dossier.json via the vendored SDK.
 */
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const ROOT_DIR = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SUNSHIFT_DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function exportSunshiftDossier(): void {
  const gameSource = join(ROOT_DIR, 'game');
  const shotsSource = join(ROOT_DIR, 'screenshots');

  mkdirSync(OUTPUT_DIR, { recursive: true });
  cpSync(gameSource, join(OUTPUT_DIR, 'game'), { recursive: true });

  const shotsDest = join(OUTPUT_DIR, 'screenshots');
  mkdirSync(shotsDest, { recursive: true });
  if (existsSync(shotsSource)) {
    cpSync(shotsSource, shotsDest, { recursive: true });
  }

  try {
    const payload = buildDossier(OUTPUT_DIR, SUNSHIFT_DOSSIER_CAPS);
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), payload);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`SUNSHIFT dossier build refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

exportSunshiftDossier();
