import { BRAND_HEX as C, mixHex as mix } from './colours';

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
  /** A thin accent strip (10 px): the three logo colours, no text on it. */
  brandStrip: {
    kind: 'MeshGradient', note: 'Thin decorative strip only; never behind text.',
    params: { colors: [C.green, C.orange, C.blue, mix(C.orange, C.white, 0.4)], distortion: 0.6, swirl: 0.3, speed: 0.12 },
    fallback: `linear-gradient(90deg, ${C.green}, ${C.orange}, ${C.blue})`,
  },
  /** Feature tile (bento): pale orange and blue on the light card, very slow. Ink text sits on the tile, not on this. */
  tileMesh: {
    kind: 'MeshGradient', note: 'Feature tile background.',
    params: { colors: [C.card2, mix(C.orange, C.white, 0.84), mix(C.blue, C.white, 0.88), C.card2], distortion: 0.45, swirl: 0.12, speed: 0.08 },
    fallback: C.card2,
  },
  /** Feature tile with gentle orange waves. */
  tileWaves: {
    kind: 'Waves', note: 'Feature tile background.',
    params: { colorBack: C.card2, colorFront: mix(C.orange, C.card2, 0.72), frequency: 0.3, amplitude: 0.25, spacing: 1, proportion: 0.1, softness: 0.4, shape: 0.2, rotation: 0, speed: 0.1 },
    fallback: C.card2,
  },
} satisfies Record<string, ShaderPreset>;

/** Stage waves in a chosen family colour (green: connectivity, orange: fleet, blue: Cortex, ink: services). */
export function stageWaves(family: 'green' | 'orange' | 'blue' | 'ink'): ShaderPreset {
  const tone = family === 'ink' ? C.ink : C[family];
  return { ...SHADER_PRESETS.stageWaves, params: { ...SHADER_PRESETS.stageWaves.params, colorFront: mix(tone, C.card, 0.78) } };
}
