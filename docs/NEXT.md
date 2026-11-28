# Next steps

1. **Say yes or change the brand skill's open choices** (analysis page: https://claude.ai/artifact/MgDamuSKBTYyTzFUBomgUP,
   "Your call"; LEARNINGS.md entries 2 and 3): corners 2/4/8/12 with no pill buttons, icon stroke (2 px everywhere or
   1.5 px for large marketing icons), no eyebrows, Solutions-first navigation, logo colours only inside the mark.
   Why: agents copy whatever the skill says, so these must be right before any page is built.
2. **Write Copper into the library tokens**: AID IoT palette and brand roles (values in SKILL.md §7.2), a brand
   neutral for the warm greys, then gradients, fluid type, section rhythm, motion and elevation tokens (§7.4, §8.2,
   §9.2, §15.2); `npm run build` and `npm run check`.
   Why: today the skill lists values and `aid-pending.css` holds them; as tokens one change propagates and contrast is proven.
3. **Build the AID IoT Home page with the skill (plan → build → review)** in a new `apps/website` (Next.js +
   @aid/ui-react), and run `audit.mjs page` on it.
   Why: a rule is only proven when it produces a good page; Home sets the system for every later template.
Also (from 27 Nov, still open): working session on Lighthouse v0.2; approve polished logos, loader, illustration
direction and layout grammar; connect Vercel; Ola/Google map renderers; merge this branch to main; fill the claims
register with leadership (proof, reply time, pilot terms); decide whether the repo stays public.
