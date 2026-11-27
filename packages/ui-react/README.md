# @aid/ui-react

AID product UI for React + TypeScript, version 0.2.0. Base: **shadcn/ui** (Radix primitives, Tailwind v4), the design
system AI coding tools know best, themed from the AID brand library. Internal.

## Use it
```css
/* app CSS */
@import "tailwindcss";
@import "@aid/ui-react/theme.css";          /* shadcn variables ← AID tokens, state colours, font-data utility */
@source "../../../packages/ui-react/src";   /* let Tailwind see the package's classes */
```
```tsx
// main.tsx: tokens first (one brand), then the CSS above
import '@aid/brand-library/core/fonts/fonts.css';
import '@aid/brand-library/dist/aid-defence/css/tokens.css';
import './index.css';
```
Set `<html data-brand="aid-defence" data-mode="light">`. Another brand: its `tokens.css` and `data-brand`.

## What is in it
| Export | From | For |
|---|---|---|
| Sidebar, Card, Button, Badge, Avatar, Separator, Tooltip, Dropdown menu, Tabs, Table, Sheet, Progress, Chart, Alert, Empty, Skeleton, Scroll area, Switch, Toggle group, Kbd, Input | shadcn/ui | Standard UI |
| `StatCard`, `StatusBar`, `StatusDot`, `StateBadge`, `Freshness`, `MilestoneTrack`, `Timeline`, `ScheduleTimeline` | AID patterns | Operations UI pieces shadcn lacks (see research 12 in the AID workspace) |
| `Icon`, `icons`, `aidGlyphs` | Tabler Icons + AID glyphs | Icons by meaning |
| `formatAge`, `freshnessOf`, `formatClock`, `formatQty` | AID | One way to write ages, times and quantities |

## Add a shadcn component
Run the shadcn CLI in a scratch project, copy the file into `src/components/ui/`, change `@/components/ui/x` imports
to `./x` and lucide icons to their Tabler equivalents, and export it from `src/index.ts`.
