---
name: aid-defence-brand
description: The single source of truth for the AID Defence brand. Use it to PLAN, BUILD or REVIEW anything AID Defence - the website, briefing decks, datasheets, one-pagers, Lighthouse operator UI, copy - for NAVIC CMS, Lighthouse, ADS (anti-drone system) or other defence work. AID Defence is built on the shared web system (core/web/WEB-PLAYBOOK.md) and changes only the nuances listed here.
license: Proprietary. Internal use only.
metadata:
  status: "v0.1 - nuances defined 2026-11-30 (owner: 'another version of the sister brand; only the defence nuances change'). Items marked NEW await owner approval."
  library-version: "0.0.1"
  owner: "AID product/design lead (approves every change; owns versioning)"
---
<!-- audit:ignore-file (this file quotes banned words as examples) -->

# AID Defence brand skill

## §0 How to use this skill
AID Defence is **one engine, a different identity**. Everything not listed in §2 is inherited unchanged from the
shared web system: read `../../../../core/web/WEB-PLAYBOOK.md` first (order of work, page frame, blocks, white page,
concentric radii, photo finish, shader rules, pattern, motion, accessibility, finish gate, "no internal notes on a
page"). Then apply this file's overrides. Where they disagree, this file wins for AID Defence.

Also read, in this brand folder: `STRATEGY.md` (positioning, messaging house, the **disclosure model** §8),
`VOICE.md` (voice and writing rules; read it whole before writing copy), `DESIGN.md` (tokens and product UI).

Status key: **DECIDED** (logged in the workspace decision log) · **NEW** (defined 2026-11-30 from decided material;
awaiting owner approval; apply it, and list it in the hand-off).

## §1 The brand in one paragraph
AID Defence is the established challenger that takes on hard defence requirements and answers them clearly and
discreetly. Audience: senior, non-technical officers first, then technical evaluators, users and procurement.
Voice: a senior engineer briefing a senior officer (calm, exact, brief). Public material shows a glimpse of the
problem and the approach, then invites a private briefing.

## §2 The nuances (everything else is inherited)
| Slot | AID Defence | Status | Why |
|---|---|---|---|
| Mark | The shared AID construction with **cut (Facet) link ends**, original colours, from `scripts/aid-mark.py`; never redrawn or recoloured | DECIDED | One family, told apart at a glance |
| Name | Always "AID Defence" (never "Defense"), also in URLs and headings | DECIDED | Indian and British usage |
| Palette | **Graphite & Glacier**: graphite neutrals for every surface and text; glacier as the one brand colour | DECIDED | Calm, cool steel; not the category's flat grey |
| Action colour | Glacier 700 (`brand.color.primary.base`) with **white** text on it; one primary action per view | DECIDED (palette) / NEW (web use) | 7.4:1 on white |
| Primary CTA | "Request a private briefing" | DECIDED (strategy) | The disclosure model ends every public page in a private conversation |
| Disclosure | Website = **tier 1 only**: problem, approach, product names and one-line roles (if cleared), company facts, how to request a briefing. **Never** performance figures, specification tables, architecture, interfaces, frequencies, customer or unit names, locations, real-kit photos | DECIDED (strategy §8) | Discretion is the brand |
| Proof strip (hero) | Cleared company facts only (for example "Designed and engineered in India"); no partner or customer logos on tier 1 unless cleared in writing | NEW | Naming users is a tier 2 or 3 decision |
| Partner logos | Not shown on public pages by default; the reel exists only if leadership clears named partners | NEW | Same reason |
| Imagery | AI-generated renders of situations, never real kit, sites, units or locations; muted with `.aid-photo--muted`; each image captioned for visitors "Illustration, not a real location"; prompt sidecar `.md` per image | DECIDED (DESIGN.md) / NEW (muted finish) | Real kit cannot be shown; the caption is honesty for the visitor, not a team note |
| Products on the page | Name and one-line role (if cleared); "Request a briefing" instead of specs | DECIDED (strategy) | Specs are tier 2 (datasheet "Issued on request") |
| Shader presets | `presetsFor('aid-defence')`: `cta` = glacier mesh (glacier 50 to 300, graphite text, glacier action); `darkBand` = graphite metal (graphite 1000 base, faint glacier tint, opacity .42, scrim, white text); `stage` = glacier waves; `tile` = pale glacier mesh | NEW | Same rules as the shared system, in this brand's one hue family |
| Pattern | The node lattice in `brand` (glacier) or `ink` (graphite) tone; **no flow animation** | NEW | Quieter; movement is reserved for the one sequence |
| Signature motion | **"One route, held"**: once per page, in how-it-works; planned route dashed, held route drawn along it with scroll, a link-switch ring where the convoy changes to satellite; steps Plan, Track, Hold. Never on operator screens | DECIDED as direction (open for approval in the log) | The brand's one authored moment |
| Playful elements | None (no game at the lead form) | NEW | Mature, no nonsense |
| Lead block | "Request a private briefing" form: name, organisation, role, official email, the problem area (choice), optional note; reply "within one working day by an engineer"; states that requests are verified | NEW | Matches tier 2 handling in the disclosure model |
| Dark band | Graphite metal (above) for the "areas we work on" band | NEW | One dark moment, as in the shared system |
| Layout grammar | **Shared layout** (white page, cards, concentric radii). The earlier "ledger" idea (hairline frame, tier rail, square corners) is **not** used on web pages; a small tier label ("Public" with a filled-square marker) may sit in the footer | NEW (owner, 2026-11-30: "most nuances remain the same") | Defence is a version of the shared system, not a second layout |
| Product UI (Lighthouse) | Compact density; exceptions first; every reading shows its age; protected status, symbology and classification colours never restyled; the convoy line as signature component | DECIDED (DESIGN.md) | Operator safety and consistency |
| Mode | Light only for web and documents (owner, 2026-11-28); night mode only inside Lighthouse for low light | DECIDED | |

## §3 Voice and copy (summary; VOICE.md is the full guide)
- Problem first, then approach, then the invitation. One idea per sentence; 10 to 16 words; hard limit 22.
- Plain words for a senior non-technical officer; expand every acronym on first use.
- No superlatives, no hype, no combat or force imagery, no exclamation marks.
- Never invent customers, units, programmes, numbers, certifications or claims. Missing fact: leave it out and note it
  in the content-notes file (never `[LEADERSHIP: …]` on a public page).

| Instead of | Write |
|---|---|
| "Next-generation, battle-proven convoy tracking" | "Commanders see where every vehicle in a convoy is, even when the network drops." |
| "5-second NavIC/GNSS updates over LoRa and SATCOM" (tier 2 or 3) | "Positions keep coming when the link changes. Details in a private briefing." |
| "Trusted by the Indian Army" (unless cleared) | (leave out) |

## §4 Building a page (order of work)
Follow the shared playbook §1 exactly, with these values in its brand slots:
⟨primary CTA⟩ "Request a private briefing" · ⟨lead block⟩ briefing request form · ⟨proof strip⟩ cleared facts only ·
⟨stage preset⟩ `presetsFor('aid-defence').stage` · ⟨dark-band preset⟩ `.darkBand` · ⟨CTA preset⟩ `.cta` ·
⟨action colour⟩ glacier 700 with white text · ⟨imagery source⟩ AI renders, muted, captioned ·
⟨partner logo rule⟩ none unless cleared · ⟨signature sequence⟩ "One route, held".
Then check the page against the disclosure model (STRATEGY.md §8): if any line would be tier 2 or 3, remove it.

## §5 Review (finish gate)
Shared finish gate, plus a **disclosure review** before anything is shown: every claim cleared and evidenced; no
figures, names, locations or real kit; every image captioned; one primary action ("Request a private briefing").

## §6 Never
- Publish anything above tier 1 on the website or social.
- Show real sites, kit, units, customers or locations; or use combat imagery.
- Restyle `status`, `focus`, `symbology` or `classification` (protected).
- Mix in the sister brand's assets, colours, voice, partner logos or Signal-colour action.
- Put internal notes on a page.

## §7 Learnings
New rules go to `LEARNINGS.md` in this folder (create it on first use), proposed, then approved by the owner.
