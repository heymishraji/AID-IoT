// Renders the web layer's shared assets for the reference folder: shader presets (both brands) as JSON and the
// brand pattern as standalone SVG files, straight from @aid/ui-react/web, so the files match the code.
// Usage: node scripts/reference-assets.mjs <outDir>
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const out = process.argv[2]; if (!out) throw new Error('outDir required');
const tmp = path.resolve('node_modules/.ref-assets.mjs');
fs.writeFileSync(path.resolve('node_modules/.ref-entry.tsx'), `
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
export { SHADER_PRESETS, DEFENCE_SHADER_PRESETS, BRAND_HEX, DEFENCE_HEX } from '${path.resolve('packages/ui-react/src/web/index.ts')}';
import { Pattern } from '${path.resolve('packages/ui-react/src/web/pattern.tsx')}';
export const svg = (props) => renderToStaticMarkup(createElement(Pattern, props));
`);
await build({ entryPoints: [path.resolve('node_modules/.ref-entry.tsx')], bundle: true, format: 'esm', platform: 'node', outfile: tmp, jsx: 'automatic', logLevel: 'error', external: ['react', 'react-dom', '@paper-design/shaders-react'] });
const m = await import(pathToFileURL(tmp).href);
fs.mkdirSync(path.join(out, 'shaders'), { recursive: true });
fs.writeFileSync(path.join(out, 'shaders/presets.json'), JSON.stringify({
  library: '@paper-design/shaders-react 0.0.82 (Apache-2.0)', usage: "import { Shade, presetsFor } from '@aid/ui-react/web'; <Shade preset={presetsFor('aid-iot').cta} />",
  roles: { cta: 'light call-to-action band', darkBand: 'the one dark band (opacity .42 + scrim)', stage: 'behind a product render', tile: 'feature tile' },
  'aid-iot': { cta: m.SHADER_PRESETS.signalMesh, darkBand: m.SHADER_PRESETS.blackMetal, stage: m.SHADER_PRESETS.stageWaves, tile: m.SHADER_PRESETS.tileMesh },
  'aid-defence': { cta: m.DEFENCE_SHADER_PRESETS.glacierMesh, darkBand: m.DEFENCE_SHADER_PRESETS.graphiteMetal, stage: m.DEFENCE_SHADER_PRESETS.stageWaves, tile: m.DEFENCE_SHADER_PRESETS.tileMesh },
  colours: { 'aid-iot': m.BRAND_HEX, 'aid-defence': m.DEFENCE_HEX },
}, null, 2));
// Patterns: CSS variables replaced by each brand's hex, so the SVGs open anywhere.
fs.mkdirSync(path.join(out, 'patterns'), { recursive: true });
const tones = { 'aid-iot': { ink: m.BRAND_HEX.ink, orange: m.BRAND_HEX.orange, green: m.BRAND_HEX.green, blue: m.BRAND_HEX.blue }, 'aid-defence': { ink: m.DEFENCE_HEX.ink, brand: m.DEFENCE_HEX.glacier700 } };
const VAR = { ink: 'var(--aid-color-text-primary)', brand: 'var(--aid-brand-color-primary-base)', orange: 'var(--aid-color-mark-orange-500)', green: 'var(--aid-color-mark-green-500)', blue: 'var(--aid-color-mark-blue-500)' };
for (const [b, t] of Object.entries(tones)) for (const [tone, hex] of Object.entries(t)) {
  let s = m.svg({ id: `${b}-${tone}`, tone, fade: 'none', size: 44 }).replaceAll(VAR[tone], hex).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 381" ').replace('width="100%" height="100%"', 'width="440" height="381"');
  fs.writeFileSync(path.join(out, `patterns/lattice-${b}-${tone}.svg`), s);
}
fs.rmSync(tmp, { force: true }); fs.rmSync(path.resolve('node_modules/.ref-entry.tsx'), { force: true });
console.log('shaders/presets.json and', fs.readdirSync(path.join(out, 'patterns')).length, 'pattern SVGs written');
