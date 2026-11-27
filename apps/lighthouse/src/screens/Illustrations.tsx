import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, StateBadge } from '@aid/ui-react';
import { Illustration, illustrationNames, type IllustrationName } from '../illustrations/Illustration';
import { STYLES } from '../illustrations/StyleStudy';

const SCENES = [['route', 'Convoy on route, all clear'], ['lost', 'Tracker stopped reporting'], ['service', 'Maintenance due']] as const;
const USE: Record<IllustrationName, string> = {
  truck: 'Vehicle list, journey panel', tanker: 'Vehicle list, journey panel', allClear: 'Alerts: nothing to acknowledge', planned: 'Journey not yet departed',
  arrived: 'Journey completed', signalLost: 'Device not reporting', satellite: 'Running on satellite link', maintenance: 'Service or fault due',
  noResults: 'Search or filter with no result', offline: 'Lighthouse lost its own connection',
};
const dots = (n: number) => '●'.repeat(n) + '○'.repeat(5 - n);

export function Illustrations() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 p-4 md:p-6">
      <header className="flex max-w-[72ch] flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Illustration language: four options, one recommendation</h1>
        <p className="text-sm text-muted-foreground">Every ready-made library we checked is either generic stock (unDraw, Humaaans, Storyset) or licensed in a way that conflicts with a shareable brand package (Tabler Illustrations, Streamline, DrawKit). So we draw our own, from written rules, in SVG with brand tokens. Below, the same three scenes in four languages. All drawn for this page; research 14 has the evidence.</p>
      </header>

      <div className="flex flex-col gap-4">
        {STYLES.map((s) => (
          <Card key={s.id} className={s.id === 'A' || s.id === 'B' ? 'ring-2 ring-primary/20' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><span className="font-data text-muted-foreground">{s.id}</span>{s.name}{(s.id === 'A' || s.id === 'B') && <StateBadge tone="brand">Recommended together</StateBadge>}</CardTitle>
              <CardDescription>{s.summary}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-[1fr_17rem]">
              <div className="grid gap-3 sm:grid-cols-3">
                {SCENES.map(([k, label]) => (
                  <figure key={k} className="flex flex-col gap-2">
                    <div className="rounded-lg border bg-background p-3">{s.set[k]}</div>
                    <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
                  </figure>
                ))}
              </div>
              <dl className="grid content-start gap-2 text-sm">
                <div><dt className="text-xs text-muted-foreground">Good at</dt><dd>{s.good}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Risk</dt><dd>{s.risk}</dd></div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 pt-1 text-xs">
                  <dt className="text-muted-foreground">Matches our icons</dt><dd className="font-data text-primary" aria-label={`${s.fit} of 5`}>{dots(s.fit)}</dd>
                  <dt className="text-muted-foreground">Explains state</dt><dd className="font-data text-primary" aria-label={`${s.explains} of 5`}>{dots(s.explains)}</dd>
                  <dt className="text-muted-foreground">Reproducible by us</dt><dd className="font-data text-primary" aria-label={`${s.repro} of 5`}>{dots(s.repro)}</dd>
                  <dt className="text-muted-foreground">Looks like stock</dt><dd>{s.generic}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recommendation: A for objects, B for states and connections</CardTitle>
          <CardDescription>One language with two registers, the same 2 px round line and the same glacier accent. A single object (no vehicles yet, a planned journey) uses A; anything about a link, a route or a state (signal lost, on route, satellite fallback) uses B. Both brands share it; AID IoT changes only the accent token.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            <li>Canvas 160×100 for scenes, 96×56 for vehicles; whole-unit coordinates</li>
            <li>Line 2 px, round caps and joins, graphite 700</li>
            <li>One flat glacier tint and one glacier accent per image</li>
            <li>A state colour only when the image is about that state, on one shape</li>
            <li>Flat side or front views; no perspective, gradients, shadows or faces</li>
            <li>Solid = live, dashed = expected or lost, a break mark = failure</li>
          </ul>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="text-lg font-semibold">Proof we can keep producing it: the working set (style A)</h2>
          <p className="text-sm text-muted-foreground">Ten illustrations drawn to the rules above, already used in the dashboard's empty states and journey panel. New ones are added the same way (a short SVG per scene in <span className="font-data">src/illustrations/Illustration.tsx</span>).</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {illustrationNames.map((n) => (
            <figure key={n} className="flex flex-col gap-2 rounded-xl border bg-card p-3">
              <div className="grid h-24 place-items-center"><Illustration name={n} className="h-full w-auto max-w-full" /></div>
              <figcaption className="flex flex-col gap-0.5"><Badge variant="outline" className="font-data">{n}</Badge><span className="text-xs text-muted-foreground">{USE[n]}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
