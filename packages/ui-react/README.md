# @aid/ui-react

React + TypeScript components for AID product UI, styled entirely by the AID brand library. Version 0.1.0 (first
cut, built with the Lighthouse v1 concept). Internal.

## Use it
```tsx
// Load the design system once, in this order:
import '@aid/brand-library/core/fonts/fonts.css';                 // self-hosted Archivo + Atkinson Hyperlegible Next
import '@aid/brand-library/dist/aid-defence/css/tokens.css';      // one brand, every mode and density
import '@aid/brand-library/core/components/components.css';
import '@aid/brand-library/core/components/app.css';
import { ThemeProvider } from '@aid/ui-react';

<ThemeProvider brand="aid-defence" defaultMode="dark" storageKey="lighthouse-theme"><App /></ThemeProvider>
```
Another brand: `brand="aid-iot"` and `dist/aid-iot/css/tokens.css`. Nothing else changes.

## What is in it
| Export | For |
|---|---|
| `ThemeProvider`, `useTheme`, `readToken` | Brand, mode (`auto`, `light`, `dark`, `night`) and density on `<html>`; read token values for canvas code |
| `Icon`, `icons`, `IconName`, `aidGlyphs` | The icon vocabulary by meaning: Tabler Icons (MIT) plus AID glyphs for our hardware |
| `AppShell`, `Rail`, `RailGroup`, `RailLink`, `AppBar`, `AppBarItem` | The application frame |
| `Panel`, `KeyValue`, `Kpi`, `Progress`, `Legend`, `EmptyState`, `Skeleton`, `Data` | Content and data display |
| `Button`, `IconButton`, `Switch`, `ToggleGroup`, `Tabs` | Controls (keyboard patterns included) |
| `StatusPill`, `Badge`, `FreshnessText`, `Banner`, `ClassificationBar`, `AlertItem` | State and feedback |
| `UnitSymbol`, `symbolSvg`, `symbolDataUri` | Tactical symbols (milsymbol), coloured by the current mode |
| `formatAge`, `freshnessOf`, `formatClock`, `formatQty` | One way to write ages, times and quantities |

## Dependencies
Peer: `react` 18 or 19, `@tabler/icons-react` 3, `milsymbol` 3. Styling: `@aid/brand-library` (CSS, not a JS import).

## Not yet
Menus, dialogs, comboboxes and date pickers (planned on React Aria Components), data grid (TanStack Table), charts
(uPlot / ECharts), map (MapLibre). See the Lighthouse app's Developer handoff page.
