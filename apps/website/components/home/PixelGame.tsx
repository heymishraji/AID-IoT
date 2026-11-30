'use client';
import { useEffect, useRef, useState } from 'react';
import { BRAND_HEX as H, mixHex } from '@aid/ui-react/web';

/*
 * "Connect the three": a tiny pixel game in the brand colours, beside the enquiry form.
 * Tap a machine and a pixel wire runs to the IIoT Bridge; connect all three and the AID mark lights up.
 * The canvas is decorative; real buttons drive it (keyboard and screen readers), and a status line says what happened.
 */
const COLS = 40, ROWS = 24;
type Key = 'furnace' | 'truck' | 'cortex';
// Pixel colours come from the brand values (canvas cannot read CSS variables): dark, base and light of each logo colour.
const PAL: Record<string, string> = {
  k: H.ink, w: H.white, s: mixHex(H.ink, H.white, 0.8), l: mixHex(H.ink, H.white, 0.9),
  g: mixHex(H.green, H.ink, 0.45), G: H.green, H: mixHex(H.green, H.white, 0.55),
  o: mixHex(H.orange, H.ink, 0.3), O: H.orange, P: mixHex(H.orange, H.white, 0.55),
  b: mixHex(H.blue, H.ink, 0.4), B: H.blue, C: mixHex(H.blue, H.white, 0.55),
};
const BG = mixHex(H.ink, H.white, 0.955), DOT = PAL.l, LAMP = mixHex(H.ink, H.white, 0.5);
const SPRITES: Record<string, { x: number; y: number; rows: string[] }> = {
  furnace: { x: 3, y: 3, rows: [' ggggggg ', 'gGGGGGGGg', 'gGkkkkkGg', 'gGkOPOkGg', 'gGkPOPkGg', 'gGkkkkkGg', 'gGGGGGGGg', ' g     g '] },
  truck: { x: 2, y: 15, rows: ['      oooo ', '      oPPo ', 'oooooooPPOo', 'oOOOOOoOOOo', 'oOOOOOoOOOo', 'ooooooooooo', ' kk     kk '] },
  cortex: { x: 29, y: 3, rows: ['kkkkkkkkkk', 'kCCCCCCCCk', 'kCBBCCbbCk', 'kCCCBBCCCk', 'kCbbCCBBCk', 'kCCCCCCCCk', 'kkkkkkkkkk', '    kk    ', '  kkkkkk  '] },
  bridge: { x: 16, y: 10, rows: ['kkkkkkkk', 'kwwwwwwk', 'kwOOOwwk', 'kwwwwwwk', 'kwsswssk', 'kkkkkkkk'] },
};
// Wire paths (cells) from each machine to the bridge.
const line = (pts: [number, number][]) => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    for (let t = 0; t < n; t++) out.push([x1 + Math.sign(x2 - x1) * t, y1 + Math.sign(y2 - y1) * t]);
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const WIRES: Record<Key, { path: [number, number][]; color: string }> = {
  furnace: { path: line([[12, 6], [14, 6], [14, 12], [15, 12]]), color: PAL.G },
  truck: { path: line([[13, 18], [19, 18], [19, 16]]), color: PAL.O },
  cortex: { path: line([[28, 6], [26, 6], [26, 12], [24, 12]]), color: PAL.B },
};
const MARK: [number, number, string][] = [ // pixel AID mark under the bridge, shown when all three connect
  [20, 19, 'O'], [19, 20, 'G'], [21, 20, 'B'], [18, 21, 'G'], [22, 21, 'B'], [17, 22, 'B'], [18, 22, 'O'], [19, 22, 'O'], [20, 22, 'O'], [21, 22, 'O'], [22, 22, 'O'], [23, 22, 'G'],
];
const LABEL: Record<Key, string> = { furnace: 'the furnace', truck: 'the truck', cortex: 'Cortex' };

export function PixelGame() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState<Record<Key, number>>({ furnace: 0, truck: 0, cortex: 0 }); // 0..1 wire progress
  const [msg, setMsg] = useState('Connect each machine to the bridge.');
  const all = done.furnace >= 1 && done.truck >= 1 && done.cortex >= 1;

  useEffect(() => {
    const c = cv.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const cell = 10; c.width = COLS * cell; c.height = ROWS * cell;
    ctx.fillStyle = BG; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = DOT;
    for (let x = 0; x < COLS; x += 2) for (let y = 0; y < ROWS; y += 2) ctx.fillRect(x * cell + 4, y * cell + 4, 2, 2);
    const px = (x: number, y: number, col: string) => { ctx.fillStyle = col; ctx.fillRect(x * cell, y * cell, cell, cell); };
    (Object.keys(WIRES) as Key[]).forEach((k) => {
      const w = WIRES[k]; const n = Math.round(w.path.length * done[k]);
      w.path.forEach(([x, y], i) => { if (i < n) px(x, y, w.color); else if ((x + y) % 2 === 0) px(x, y, DOT); });
    });
    Object.values(SPRITES).forEach((s) => s.rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ' ') px(s.x + x, s.y + y, PAL[ch]); })));
    if (all) MARK.forEach(([x, y, ch]) => px(x, y, PAL[ch]));
    // lit status lamps on the bridge
    (['furnace', 'truck', 'cortex'] as Key[]).forEach((k, i) => px(17 + i * 2, 14, done[k] >= 1 ? WIRES[k].color : LAMP));
  }, [done, all]);

  const connect = (k: Key) => {
    if (done[k] >= 1) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setDone((d) => ({ ...d, [k]: 1 })); return after(k); }
    const t0 = performance.now(), dur = 700;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      setDone((d) => ({ ...d, [k]: p }));
      if (p < 1) requestAnimationFrame(step); else after(k);
    };
    requestAnimationFrame(step);
  };
  const after = (k: Key) => setMsg(`Connected ${LABEL[k]}.`);
  useEffect(() => { if (all) setMsg('All three connected. Now tell us what you need connected.'); }, [all]);
  const reset = () => { setDone({ furnace: 0, truck: 0, cortex: 0 }); setMsg('Connect each machine to the bridge.'); };

  return (
    <div className="pg">
      <canvas ref={cv} className="pg-canvas" aria-hidden />
      <div className="pg-controls" role="group" aria-label="Connect the three">
        {(['furnace', 'truck', 'cortex'] as Key[]).map((k) => (
          <button key={k} type="button" className={`pg-btn pg-btn--${k}${done[k] >= 1 ? ' is-done' : ''}`} onClick={() => connect(k)} aria-pressed={done[k] >= 1}>
            <span className="pg-dot" aria-hidden />{k === 'cortex' ? 'Cortex' : k === 'furnace' ? 'Furnace' : 'Truck'}
          </button>
        ))}
        {all && <button type="button" className="pg-btn pg-reset" onClick={reset}>Play again</button>}
      </div>
      <p className="pg-status" role="status" aria-live="polite">{msg}</p>
    </div>
  );
}
