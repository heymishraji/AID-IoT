#!/usr/bin/env node
// AID IoT brand audit. Reports, never fixes. Exit code 1 when a hard rule fails.
//   node audit.mjs copy <files|dirs>...   copy tells and voice rules (SKILL.md §3, §19)
//   node audit.mjs code <dirs>...         raw values, banned classes, imports and components (SKILL.md §1 H1, H13)
//   node audit.mjs page <url> [--out dir] rendered page at every breakpoint (needs Playwright)
// A file containing "audit:ignore-file" is skipped. A line containing "audit:ignore" is skipped.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';

const [mode, ...rest] = process.argv.slice(2);
const flags = {};
const targets = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) flags[rest[i].slice(2)] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true;
  else targets.push(rest[i]);
}
const SKIP_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', '.vercel', 'coverage']);
const findings = [];
const add = (rule, severity, where, message) => findings.push({ rule, severity, where, message });

function walk(p, exts) {
  if (!fs.existsSync(p)) return [];
  const st = fs.statSync(p);
  if (st.isFile()) return exts.some((e) => p.endsWith(e)) ? [p] : [];
  return fs.readdirSync(p).flatMap((n) => (SKIP_DIRS.has(n) ? [] : walk(path.join(p, n), exts)));
}

// ---------- copy ----------
const BANNED = [
  'unlock', 'unleash', 'elevate', 'empower', 'supercharge', 'revolutionis', 'revolutioniz', 'transformative', 'streamline',
  'harness', 'leverag', 'reimagin', 'redefin', 'seamless', 'effortless', 'frictionless', 'robust', 'cutting-edge',
  'next-gen', 'state-of-the-art', 'world-class', 'best-in-class', 'game-chang', 'delve', 'tapestry', 'testament',
  'pivotal', 'meticulous', 'vibrant', 'realm', 'bolster', 'underscore', 'multifaceted', 'holistic', 'synerg',
  'ai-powered', 'ai-driven', 'ecosystem', 'digital transformation', 'smart solution', 'disrupt', 'serves as',
  'boasts', "in today's", 'imagine a world', "let's dive", 'whether you', 'stakeholder',
];
const US = [['color', 'colour'], ['organiz', 'organis'], ['optimiz', 'optimis'], ['analyz', 'analys'], ['center', 'centre'],
  ['behavior', 'behaviour'], ['program ', 'programme '], ['license ', 'licence ']];
const PATTERNS = [
  [/\S\s?[—–]\s?\S/, 'H4', 'em or en dash used as a separator (use a full stop, comma, colon or brackets)'],
  [/\bnot (just|only|merely)\b[^.]{0,60}\bbut\b/i, 'H4', 'negative parallelism ("not just X but Y")'],
  [/\bit'?s not\b[^.]{0,50},\s*it'?s\b/i, 'H4', 'negative parallelism ("it\'s not X, it\'s Y")'],
  [/\b(the result|the answer|the catch|the outcome|why)\?\s+\S/i, 'H4', 'rhetorical question then answer'],
  [/!(\s|$)/, 'H4', 'exclamation mark'],
  [/[\u{1F300}-\u{1FAFF}\u{2705}\u{2728}\u{1F680}]/u, 'H13', 'emoji'],
  [/\b\d+(\.\d+)?\s?(%|x\b|×)|\b\d{2,}\+/, 'H5', 'number claim: confirm it is in the claims register with source and period'],
];
function textOf(file, raw) {
  if (/\.(tsx|jsx|ts|js)$/.test(file)) {
    const jsx = [...raw.matchAll(/>([^<>{}\n]*[A-Za-z][^<>{}\n]*)</g)].map((m) => m[1]);
    const strs = [...raw.matchAll(/(["'`])((?:(?!\1).){12,}?)\1/g)].map((m) => m[2]).filter((s) => / /.test(s) && !/^[\w\-:/.\s[\]#()=,]+$/.test(s) || /[.?!]$/.test(s));
    return [...jsx, ...strs].join('\n');
  }
  if (/\.html?$/.test(file)) return raw.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '\n');
  return raw.replace(/```[\s\S]*?```/g, '');
}
function copyAudit(files) {
  for (const f of files) {
    const raw = fs.readFileSync(f, 'utf8');
    if (raw.includes('audit:ignore-file')) continue;
    const lines = textOf(f, raw).split('\n');
    lines.forEach((line, i) => {
      if (!line.trim() || line.includes('audit:ignore')) return;
      const where = `${f}:${i + 1}`;
      const low = line.toLowerCase();
      for (const w of BANNED) if (low.includes(w)) add('H4', 'fail', where, `avoid word "${w}" (SKILL.md §3.4)`);
      for (const [re, rule, msg] of PATTERNS) if (re.test(line)) add(rule, rule === 'H5' ? 'check' : 'fail', where, msg);
      for (const [us, uk] of US) if (new RegExp(`\\b${us}`, 'i').test(line) && !/(var\(|--|class|className|#)/.test(line)) add('H4', 'warn', where, `US spelling "${us.trim()}" → "${uk.trim()}"?`);
      if (/^#{1,4}\s+/.test(line)) {
        const words = line.replace(/^#+\s+/, '').split(/\s+/).filter((w) => w.length > 3);
        if (words.length >= 3 && words.every((w) => /^[A-Z]/.test(w))) add('H4', 'fail', where, 'Title Case heading (use sentence case)');
        if (/^#+\s+[A-Z0-9 ,]{6,}$/.test(line)) add('H13', 'fail', where, 'ALL CAPS heading');
      }
      for (const s of line.split(/(?<=[.?!])\s+/)) if (s.split(/\s+/).length > 25) add('H4', 'warn', where, `sentence over 25 words (${s.split(/\s+/).length})`);
    });
  }
}

// ---------- code ----------
const CODE_RULES = [
  [/#[0-9a-fA-F]{3,8}\b(?![\w-]*\s*[:=]\s*['"]?url)/, 'H1', 'raw hex colour (use a --aid-* token)'],
  [/\b(rgb|rgba|hsl|hsla|oklch)\(\s*\d/, 'H1', 'raw colour function (use a --aid-* token)'],
  [/font-size:\s*\d+px/, 'H1', 'px font size (use a type token)'],
  [/\b(bg|text|border|ring|from|via|to|fill|stroke)-(zinc|slate|gray|neutral|stone|indigo|purple|violet|blue|sky|cyan)-\d{2,3}\b/, 'H1', 'Tailwind palette class (use AID role utilities)'],
  [/\brounded-(xl|2xl|3xl)\b/, 'H1', 'rounded-xl and up (use radius roles: indicator/control/container/media)'],
  [/\bshadow-(sm|md|lg|xl|2xl)\b/, 'H1', 'Tailwind shadow (cards are flat; use elevation tokens)'],
  [/\bring-ring\b|focus-visible:ring-/, 'H10', 'shadcn focus ring (use the protected AID focus ring)'],
  [/\[\d+px\]/, 'H1', 'arbitrary px value'],
  [/from ['"]lucide-react['"]/, 'H13', 'Lucide import (use the Tabler-based AID Icon wrapper)'],
  [/\b(Zap|Rocket|Sparkles?|Bot|ShieldCheck|Lightbulb)\b.*from ['"]@?(tabler|lucide|phosphor|heroicons)|Icon(Zap|Rocket|Sparkles|Robot|ShieldCheck|Bulb)\b/, 'H13', 'cliché icon metaphor (name the object: gateway, sensor, truck)'],
  [/@splinetool|@babylonjs|spline-viewer/, 'H7', 'Spline/Babylon runtime on a public page'],
  [/from ['"](lenis|@studio-freight\/lenis|locomotive-scroll)['"]/, 'H6', 'smooth-scroll library (needs owner approval)'],
  [/\b(Aurora|Meteors|Sparkles|Spotlight|BentoGrid|Bento|Globe|BackgroundBeams|BorderBeam|ShineBorder|Confetti|OrbitingCircles|IconCloud|Vortex|WavyBackground|RetroGrid|NumberTicker|CountUp|LampContainer|GlowingEffect)\b/, 'H13', 'banned AI-site component'],
  [/initial=\{\{\s*opacity:\s*0/, 'H6', 'element starts at opacity 0: check it is not the LCP element and has a reduced-motion state'],
];
function codeAudit(files) {
  for (const f of files) {
    const base = path.basename(f);
    if (/\.tokens\.json$|^tokens\.css$|^theme\.css$|^aid-pending\.css$|^fonts\.css$/.test(base)) continue;
    const raw = fs.readFileSync(f, 'utf8');
    if (raw.includes('audit:ignore-file')) continue;
    raw.split('\n').forEach((line, i) => {
      if (line.includes('audit:ignore') || /^\s*(\/\/|\*|\/\*)/.test(line)) return;
      for (const [re, rule, msg] of CODE_RULES) if (re.test(line)) add(rule, rule === 'H6' ? 'check' : 'fail', `${f}:${i + 1}`, msg);
    });
  }
}

// ---------- page ----------
const WIDTHS = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
async function pageAudit(url) {
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch {
    try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { /* fall through */ }
  }
  if (!chromium) { console.error('page mode needs Playwright: npm i -D playwright'); process.exit(2); }
  const out = flags.out || 'aid-audit';
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const report = { url, widths: {} };
  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 }, hasTouch: width < 1024 });
    const page = await ctx.newPage();
    const bytes = { script: 0, stylesheet: 0, image: 0, font: 0, media: 0, document: 0, other: 0 };
    page.on('response', async (r) => {
      try {
        // Budgets are compressed transfer sizes: use content-length when the server compressed, else estimate gzip.
        const t = r.request().resourceType(); const h = r.headers(); const body = await r.body();
        const compressed = h['content-encoding'] ? Number(h['content-length'] || body.length) : (/(image|font|media)/.test(t) ? body.length : gzipSync(body).length);
        bytes[t in bytes ? t : 'other'] += compressed;
      } catch {}
    });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(500);
    const r = await page.evaluate((w) => {
      const res = {};
      const doc = document.documentElement;
      res.overflowX = doc.scrollWidth > window.innerWidth + 1 ? doc.scrollWidth - window.innerWidth : 0;
      const vis = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && b.width > 0 && b.height > 0; };
      res.smallTargets = [...document.querySelectorAll('a[href], button, input, select, textarea, [role=button], [tabindex]:not([tabindex="-1"])')]
        .filter(vis).filter((el) => { const b = el.getBoundingClientRect(); if (b.width <= 2 && b.height <= 2) return false; const inline = getComputedStyle(el).display === 'inline' && el.closest('p, li'); return !inline && (b.width < 44 || b.height < 44); })
        .slice(0, 20).map((el) => `${el.tagName.toLowerCase()} "${(el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40)}" ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`);
      res.fonts = [...new Set([...document.querySelectorAll('body *')].filter(vis).map((el) => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim()))];
      res.h1 = document.querySelectorAll('h1').length;
      const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => +h.tagName[1]);
      res.headingSkips = hs.filter((n, i) => i && n - hs[i - 1] > 1).length;
      res.imgNoAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map((i) => i.src.slice(-60));
      res.vagueLinks = [...document.querySelectorAll('a')].filter(vis).map((a) => a.innerText.trim().toLowerCase()).filter((t) => /^(learn more|read more|click here|explore|more|get started|here)\W*$/.test(t));
      res.capsHeadings = [...document.querySelectorAll('h1,h2,h3,h4')].filter((h) => getComputedStyle(h).textTransform === 'uppercase' || (h.innerText.length > 6 && h.innerText === h.innerText.toUpperCase() && /[A-Z]/.test(h.innerText))).map((h) => h.innerText.slice(0, 40));
      res.gradientText = [...document.querySelectorAll('body *')].filter((el) => getComputedStyle(el).backgroundClip === 'text' || getComputedStyle(el).webkitBackgroundClip === 'text').length;
      // Product-UI mock-ups (data-aid-ui) keep UI sizes; the 16 px floor is for body text.
      res.bodySmall = w < 640 ? [...document.querySelectorAll('p, li')].filter(vis).filter((p) => !p.closest('[data-aid-ui]') && parseFloat(getComputedStyle(p).fontSize) < 16).length : 0;
      // Browsers report color-mix() results as color(srgb r g b / a) with channels 0 to 1; rgb() uses 0 to 255.
      const parse = (c) => { const m = c.match(/[\d.]+/g); if (!m) return null; const v = m.slice(0, 4).map(Number); return c.startsWith('color(srgb') ? [v[0] * 255, v[1] * 255, v[2] * 255, v[3]] : v; };
      const lum = ([r, g, b]) => [r, g, b].map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
      const bg = (el) => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== 'none') return null; const c = parse(s.backgroundColor); if (c && (c[3] === undefined || c[3] > 0.95)) return c; } return [255, 255, 255]; };
      res.lowContrast = [];
      for (const el of [...document.querySelectorAll('p, li, a, span, h1, h2, h3, h4, label, td, th, button')].filter(vis).slice(0, 600)) {
        if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        const s = getComputedStyle(el); const fg = parse(s.color); const b = bg(el);
        if (!fg || !b) continue;
        const [hi, lo] = [lum(fg), lum(b)].sort((a, c) => c - a); const ratio = (hi + 0.05) / (lo + 0.05);
        const size = parseFloat(s.fontSize); const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
        if (ratio < (large ? 3 : 4.5)) res.lowContrast.push(`${el.tagName.toLowerCase()} "${el.innerText.trim().slice(0, 30)}" ${ratio.toFixed(2)}:1`);
      }
      res.lowContrast = res.lowContrast.slice(0, 20);
      return res;
    }, width);
    r.bytes = bytes;
    await page.screenshot({ path: path.join(out, `w${width}.png`), fullPage: true });
    const where = `${url} @${width}px`;
    if (r.overflowX) add('H3', 'fail', where, `horizontal overflow by ${r.overflowX}px`);
    if (r.smallTargets.length && width < 1024) add('H3', 'fail', where, `tap targets under 44px: ${r.smallTargets.slice(0, 5).join('; ')}`);
    if (r.bodySmall) add('H3', 'fail', where, `${r.bodySmall} body text blocks under 16px on mobile`);
    if (r.lowContrast.length) add('H2', 'fail', where, `low contrast: ${r.lowContrast.slice(0, 5).join('; ')}`);
    if (width === 1280) {
      const bad = r.fonts.filter((f) => !/archivo|atkinson|mono|courier|system-ui/i.test(f));
      if (bad.length) add('H13', 'fail', where, `fonts outside the system: ${bad.join(', ')}`);
      if (r.h1 !== 1) add('H10', 'fail', where, `${r.h1} H1 elements (need exactly one)`);
      if (r.headingSkips) add('H10', 'warn', where, `${r.headingSkips} skipped heading levels`);
      if (r.imgNoAlt.length) add('H10', 'fail', where, `${r.imgNoAlt.length} images without alt`);
      if (r.vagueLinks.length) add('H10', 'fail', where, `vague link text: ${[...new Set(r.vagueLinks)].join(', ')}`);
      if (r.capsHeadings.length) add('H13', 'fail', where, `ALL CAPS headings: ${r.capsHeadings.slice(0, 3).join('; ')}`);
      if (r.gradientText > 1) add('H13', 'warn', where, `${r.gradientText} gradient-text elements (only one statistics row allowed)`);
      const kb = (n) => Math.round(n / 1024);
      if (kb(bytes.script) > 170) add('H7', 'fail', where, `JS ${kb(bytes.script)} KB on first load (budget 170 KB)`);
      if (kb(bytes.document) > 150) add('H7', 'warn', where, `HTML ${kb(bytes.document)} KB (budget 150 KB)`);
      const total = kb(Object.values(bytes).reduce((a, b) => a + b, 0));
      if (total > 600) add('H7', 'warn', where, `initial page ${total} KB (budget 600 KB)`);
    }
    report.widths[width] = r;
    await ctx.close();
  }
  // Reduced motion: nothing meaningful may stay invisible.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 700) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(150); }
  const hidden = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3,p,img,li,a,button')]
    .filter((el) => { const s = getComputedStyle(el); return s.display !== 'none' && (+s.opacity < 0.1 || s.visibility === 'hidden') && el.getBoundingClientRect().height > 0; })
    .slice(0, 10).map((el) => `${el.tagName.toLowerCase()} "${(el.innerText || el.alt || '').trim().slice(0, 30)}"`));
  await page.screenshot({ path: path.join(out, 'reduced-motion-390.png'), fullPage: true });
  if (hidden.length) add('H6', 'fail', `${url} reduced motion`, `content left invisible: ${hidden.join('; ')}`);
  await ctx.close();
  await browser.close();
  report.findings = findings;
  fs.writeFileSync(path.join(out, 'audit.json'), JSON.stringify(report, null, 2));
}

// ---------- run ----------
if (mode === 'copy') copyAudit(targets.flatMap((t) => walk(t, ['.md', '.mdx', '.txt', '.html', '.tsx', '.jsx', '.ts', '.js'])));
else if (mode === 'code') codeAudit(targets.flatMap((t) => walk(t, ['.css', '.scss', '.tsx', '.jsx', '.ts', '.js', '.html', '.astro', '.svelte', '.vue'])));
else if (mode === 'page') await pageAudit(targets[0]);
else { console.log('usage: audit.mjs copy|code <paths…> | page <url> [--out dir]'); process.exit(2); }

const fails = findings.filter((f) => f.severity === 'fail');
for (const f of findings) console.log(`${f.severity.padEnd(5)} ${f.rule.padEnd(4)} ${f.where}  ${f.message}`);
console.log(`\n${fails.length} fail · ${findings.filter((f) => f.severity === 'warn').length} warn · ${findings.filter((f) => f.severity === 'check').length} to check`);
process.exit(fails.length ? 1 : 0);
