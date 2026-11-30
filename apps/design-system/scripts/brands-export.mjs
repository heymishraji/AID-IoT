// Writes public/brands.json and public/llms.txt from src/doc/brands.ts, so AI agents read the same facts as people.
// Run: node scripts/brands-export.mjs (also runs before every build).
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const tmp = path.join(root, 'node_modules', '.brands.mjs');
fs.mkdirSync(path.dirname(tmp), { recursive: true });
await build({ entryPoints: [path.join(root, 'src/doc/brands.ts')], bundle: true, format: 'esm', platform: 'node', outfile: tmp, logLevel: 'error' });
const { SHARED, NUANCES } = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);

const json = {
  name: 'AID design system',
  summary: 'Two brands on one engine. AID Defence is a version of AID IoT: shared engine, components, layout and web playbook; only the nuances differ.',
  howToBuild: [
    'Read packages/brand-library/core/web/WEB-PLAYBOOK.md (shared, brand-neutral).',
    'Read the brand skill: packages/brand-library/brands/<brand>/skills/<brand>-brand/SKILL.md (values and overrides only).',
    'Set data-brand="aid-iot" or "aid-defence" on <html>; tokens and components follow.',
    "Shaders: presetsFor(brand) from '@aid/ui-react/web', roles cta, darkBand, stage, tile.",
  ],
  brands: { 'aid-iot': { name: 'AID IoT' }, 'aid-defence': { name: 'AID Defence', spelling: 'Always "Defence", never "Defense"' } },
  shared: SHARED,
  nuances: NUANCES.map((r) => ({ slot: r.slot, 'aid-iot': r.iot, 'aid-defence': r.defence, status: r.status })),
  statusKey: { DECIDED: 'in the decision log', NEW: 'defined 2026-11-30 from decided material, awaiting owner approval' },
};
fs.mkdirSync(path.join(root, 'public'), { recursive: true });
fs.writeFileSync(path.join(root, 'public/brands.json'), JSON.stringify(json, null, 2) + '\n');

const md = [
  '# AID design system', '',
  `> ${json.summary}`, '',
  '## How to build a page', ...json.howToBuild.map((s) => `- ${s}`), '',
  '## Shared by both brands', ...SHARED.map((s) => `- ${s}`), '',
  '## Nuances (AID IoT | AID Defence | status)', ...NUANCES.map((r) => `- ${r.slot}: AID IoT: ${r.iot} | AID Defence: ${r.defence} | ${r.status}`), '',
  '## Site map (hash routes)',
  '- #/brands: two brands, one system', '- #/web, #/blocks, #/shaders, #/photo-finish, #/pattern, #/partner-logos: website layer',
  '- #/components/<slug>: one page per component with code', '- #/logo: marks and applications for both brands', '',
].join('\n');
fs.writeFileSync(path.join(root, 'public/llms.txt'), md);
fs.rmSync(tmp, { force: true });
console.log('brands.json and llms.txt written:', NUANCES.length, 'nuances');
