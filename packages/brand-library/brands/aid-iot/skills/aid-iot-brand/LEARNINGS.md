<!-- audit:ignore-file -->
# AID IoT brand skill · learnings log

Every owner correction, review finding or better pattern lands here first. Only the owner approves. Once approved,
the rule is merged into `SKILL.md` (the section is rewritten, not patched) and the entry is marked merged.
Process: `SKILL.md` §22.2.

## Entry format
```
### L-YYYY-MM-DD-n · short title
- Status: proposed | approved | rejected | merged in vX.Y
- Source: owner feedback | review of <page> | research <ref>
- What happened: one or two sentences
- Proposed rule: the rule as it should read in SKILL.md
- Do: …  · Don't: …
- Changes: SKILL.md §<n>
```

## Open entries

### L-2026-11-28-1 · Resolve conflicts between research reports
- Status: merged in v0.1
- Source: research 16–21
- What happened: reports disagreed on radius (Mobbin 12/20 px and pill buttons; design-system report 4/8/12),
  eyebrows (allowed vs hard ban), count-up stats (count once vs never), and top navigation order.
- Proposed rule: radius 2/4/8/12, no pill primary buttons; no eyebrows except a live data line above a hero
  headline; stats render final values, no count-up; navigation Solutions (as problems) → Industries → Products.
- Changes: SKILL.md §4.1, §8.4, §9.6, §15.6

### L-2026-11-28-2 · Owner to confirm the radius scale and button shape
- Status: proposed
- Source: review of decisions
- What happened: the owner did not answer the corner question (D3); v0.1 chose small, engineered radii.
- Proposed rule: keep §9.6 unless the owner prefers softer media corners or pill buttons.
- Changes: SKILL.md §9.6

### L-2026-11-28-3 · Finer icon stroke on marketing pages
- Status: proposed
- Source: research 19 (icons) vs the shipped `@aid/ui-react` (Tabler at 2 px)
- What happened: research found 2 px round outline is the Feather/Lucide/Tabler signature and proposed 1.5 px for an
  "instrument" feel; product UI already ships 2 px, and the owner wants one consistent icon system.
- Proposed rule: keep 2 px everywhere, or allow 1.5 px only for icons drawn at 24 px and above on marketing pages,
  set once in the `Icon` wrapper.
- Changes: SKILL.md §11

### L-2026-11-28-4 · Align the skill with the 27 November work
- Status: merged in v0.1.1
- Source: merge of the brand work branch (ui-react, design-system site, polished marks, illustration study)
- What happened: v0.1 proposed 1.5 px icons, isometric "field drawings" and its own shadcn bridge; the shipped
  package and the illustration study had already chosen 2 px Tabler, orthographic signal schematics and a themed
  `@aid/ui-react`.
- Proposed rule: follow what is shipped; keep differences as proposals in this log.
- Changes: SKILL.md §5, §10, §11, §12, §15, §16
