# Next steps

1. **Meeting (28 Nov): review the Lighthouse v1 concept and the audit.** Open
   https://claude.ai/artifact/6meXki1aqQyD1Yn6tTwcNU: Operations (switch light / dark / night in the app bar), then
   UX audit, Design system, Developer handoff. Decide: approve the direction (Open item "Lighthouse v1"), or redirect.
   Why: every following screen reuses this shell, the convoy line and the component set.
2. **Connect Vercel (owner, 10 minutes).** Import the repo, Root Directory `apps/lighthouse`, production branch of
   your choice, and turn on Deployment Protection before sharing. Steps: `apps/lighthouse/README.md`.
   Why: the owner wants a living link that updates on every push and serves as the developer handoff.
3. **Merge `claude/eloquent-feynman-qmhbhh` into `main`** once the meeting approves. It carries the 26 Nov audit
   fixes, the tracker and this round. Why: nothing reaches main without the owner, and the earlier branches are
   superseded by this one.
4. **After approval: build Convoys and Alerts places, then the production map** (MapLibre + self-hosted tiles + SoI
   boundaries, milsymbol sprites), and hand the data contracts (`apps/lighthouse/src/domain/types.ts`) to the Java
   team. Why: they are the operator's next two jobs, and the map is the largest technical risk.
Also: ask the customer for the classification scheme, symbology standard and offline map source; tune the bright
status colours; trim milsymbol; decide whether the repo stays public (it now holds Lighthouse UI and contracts);
identity round 1 picks for AID IoT (colour, mark, imagery) are still open.
