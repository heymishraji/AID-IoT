import { BRAND_HEX as C, DEFENCE_HEX as G, mixHex as mix } from './colours';

/*
 * The approved shader presets for AID IoT web pages. One place: change a preset here and the website and the design
 * system both change. Rules (owner, 2026-11-30; skill learnings L-7):
 *  - Calm but never dull: slow (speed 0.06 to 0.12), soft, and rich in brand colour.
 *  - One hue family per surface. Never blend orange with green or blue directly (it goes khaki).
 *  - Text contrast is set by the surface, not the shader: ink text on the light presets; white text on the dark ones,
 *    with a scrim behind headlines.
 */
export type ShaderKind = 'MeshGradient' | 'Waves' | 'LiquidMetal' | 'GrainGradient' | 'Dithering';
export type ShaderPreset = { kind: ShaderKind; params: Record<string, unknown>; fallback: string; note: string };

export const SHADER_PRESETS = {
  /** Light call-to-action band: Signal Orange only, white highlights. Ink text and an ink primary button on top. */
  signalMesh: {
    kind: 'MeshGradient', note: 'Light CTA band. Ink text, ink primary button.',
    params: { colors: [C.signal300, C.orange, C.signal100, C.signal400, C.signal50], distortion: 0.8, swirl: 0.35, speed: 0.1 },
    fallback: `linear-gradient(135deg, ${C.signal200}, ${C.orange} 55%, ${C.signal300})`,
  },
  /** The one dark band: brushed black metal with a faint warm tint. Dim to .55 and add a scrim behind headlines. */
  blackMetal: {
    kind: 'LiquidMetal', note: 'Dark band. Opacity .55, dark scrim, white text.',
    params: { colorBack: C.ink, colorTint: mix(C.orange, C.white, 0.55), shape: 'none', scale: 3.2, repetition: 2.2, softness: 0.5, shiftRed: 0.1, shiftBlue: 0.1, distortion: 0.1, contour: 0.35, angle: 70, speed: 0.12 },
    fallback: `linear-gradient(160deg, ${C.ink9}, ${C.ink} 60%)`,
  },
  /** Product stage behind a render: soft waves in one family colour on the light card. */
  stageWaves: {
    kind: 'Waves', note: 'Product stage. One family colour, mixed 78% into the card.',
    params: { colorBack: C.card, colorFront: mix(C.green, C.card, 0.78), frequency: 0.3, amplitude: 0.3, spacing: 1.2, proportion: 0.08, softness: 0.4, shape: 0.4, rotation: -12, speed: 0.1 },
    fallback: C.card,
  },
  /** Feature tile (bento): pale orange and blue on the light card, very slow. Ink text sits on the tile, not on this. */
  tileMesh: {
    kind: 'MeshGradient', note: 'Feature tile background.',
    params: { colors: [C.card2, mix(C.orange, C.white, 0.84), mix(C.blue, C.white, 0.88), C.card2], distortion: 0.45, swirl: 0.12, speed: 0.08 },
    fallback: C.card2,
  },
} satisfies Record<string, ShaderPreset>;

/** Stage waves in a chosen family colour (green: connectivity, orange: fleet, blue: Cortex, ink: services). */
export function stageWaves(family: 'green' | 'orange' | 'blue' | 'ink'): ShaderPreset {
  const tone = family === 'ink' ? C.ink : C[family];
  return { ...SHADER_PRESETS.stageWaves, params: { ...SHADER_PRESETS.stageWaves.params, colorFront: mix(tone, C.card, 0.78) } };
}

/*
 * The second brand: the same four roles in its own hue family (Graphite & Glacier). Same rules: calm but never dull,
 * one hue family per surface, contrast set by the surface. Light surfaces carry graphite text and a glacier action;
 * the dark band carries white text over a scrim.
 */
export const DEFENCE_SHADER_PRESETS = {
  /** Light call-to-action band: glacier only, from pale to mid, white highlights. Graphite text, glacier 700 action. */
  glacierMesh: {
    kind: 'MeshGradient', note: 'Light CTA band. Graphite text, glacier 700 primary button with white text.',
    params: { colors: [G.glacier200, G.glacier300, G.glacier50, G.glacier100, G.white], distortion: 0.7, swirl: 0.3, speed: 0.08 },
    fallback: `linear-gradient(135deg, ${G.glacier100}, ${G.glacier300} 55%, ${G.glacier50})`,
  },
  /** The one dark band: graphite metal with a faint glacier tint. Opacity .42 on graphite 1000, plus a scrim. */
  graphiteMetal: {
    kind: 'LiquidMetal', note: 'Dark band. Opacity .42, dark scrim, white text.',
    params: { colorBack: G.ink10, colorTint: mix(G.glacier300, G.white, 0.4), shape: 'none', scale: 3.2, repetition: 2.2, softness: 0.55, shiftRed: 0.04, shiftBlue: 0.12, distortion: 0.08, contour: 0.3, angle: 70, speed: 0.1 },
    fallback: `linear-gradient(160deg, ${G.ink9}, ${G.ink10} 60%)`,
  },
  /** Product stage behind a render: soft glacier waves on the graphite card. */
  stageWaves: {
    kind: 'Waves', note: 'Product stage. Glacier mixed 68% into the card.',
    params: { colorBack: G.card, colorFront: mix(G.glacier500, G.card, 0.68), frequency: 0.3, amplitude: 0.3, spacing: 1.2, proportion: 0.08, softness: 0.4, shape: 0.4, rotation: -12, speed: 0.08 },
    fallback: G.card,
  },
  /** Feature tile: pale glacier on the graphite card. */
  tileMesh: {
    kind: 'MeshGradient', note: 'Feature tile background.',
    params: { colors: [G.card2, mix(G.glacier300, G.white, 0.7), mix(G.glacier500, G.white, 0.85), G.card2], distortion: 0.45, swirl: 0.12, speed: 0.06 },
    fallback: G.card2,
  },
} satisfies Record<string, ShaderPreset>;

export type WebBrand = 'aid-iot' | 'aid-defence';
/** The presets for a brand, under shared role names: cta, darkBand, stage, tile. */
export function presetsFor(brand: WebBrand) {
  return brand === 'aid-defence'
    ? { cta: DEFENCE_SHADER_PRESETS.glacierMesh, darkBand: DEFENCE_SHADER_PRESETS.graphiteMetal, stage: DEFENCE_SHADER_PRESETS.stageWaves, tile: DEFENCE_SHADER_PRESETS.tileMesh }
    : { cta: SHADER_PRESETS.signalMesh, darkBand: SHADER_PRESETS.blackMetal, stage: SHADER_PRESETS.stageWaves, tile: SHADER_PRESETS.tileMesh };
}
