# Changelog

## 0.3.0 · 2026-11-30
- Web layer on its own entry (`@aid/ui-react/web`, `web.css`): Pattern, Shade + SHADER_PRESETS (signalMesh, blackMetal, stageWaves, tileMesh, tileWaves, brandStrip), PartnerLogoReel + PARTNER_LOGOS, photo finish and grain CSS.
- react-resizable-panels pinned to 3.0.6 (React 18); react-is added for charts. · @aid/ui-react

## [0.1.0] · 2026-11-27 (unreleased; the brand owner cuts releases)
### Added
- First cut with the Lighthouse v1 concept: ThemeProvider (brand, mode, density), icon vocabulary (Tabler + AID
  glyphs for vehicle tracker, belt pager, PTT handheld, SatCom unit, OBD, NavIC fix, LoRa, convoy, geofence, halt),
  application frame, panels, controls with keyboard patterns, status and freshness, alert item, tactical symbols
  (milsymbol), formatters.

## [0.2.0] · 2026-11-27 (unreleased)
### Changed
- Rebuilt on **shadcn/ui** (Radix, Tailwind v4): 22 components fetched with the shadcn CLI, icons switched to Tabler.
  `src/styles/theme.css` maps every shadcn variable to AID tokens and adds state colours (ok, warn, danger, info, idle).
- AID patterns on shadcn's rules: StatCard, StatusBar, StatusDot, StateBadge, Freshness, MilestoneTrack, Timeline,
  ScheduleTimeline.
### Removed
- v0.1 class-based components, ThemeProvider and tactical symbols (milsymbol); light mode only for release 1.
