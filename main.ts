// STAR CHART: VOID SURVEYOR — entry program (Node 22, no deps).
// Copies game/ + screenshots/ from this repo into the output dir and
// writes /output/dossier.json via the kit's vendor/makefun-game.ts.
//
// Usage: node main.ts   (MAKEFUN_OUTPUT_DIR overrides /output)
import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

// Clear only the entries INSIDE the output dir — never remove the dir itself.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const gameSrc = join(repoRoot, 'game');
const shotsSrc = join(repoRoot, 'screenshots');
if (!existsSync(gameSrc)) throw new Error(`game/ missing in ${repoRoot}`);
if (!existsSync(join(gameSrc, 'index.html'))) throw new Error('game/index.html missing');

cpSync(gameSrc, join(outDir, 'game'), { recursive: true });
if (existsSync(shotsSrc)) cpSync(shotsSrc, join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
const gameFiles = readdirSync(join(outDir, 'game'));
const shotFiles = existsSync(join(outDir, 'screenshots')) ? readdirSync(join(outDir, 'screenshots')) : [];
console.log(`STAR CHART: VOID SURVEYOR — dossier written (${dossier.length} bytes) to ${join(outDir, 'dossier.json')}`);
console.log(`  game/: ${gameFiles.join(', ')} | screenshots/: ${shotFiles.join(', ')}`);
