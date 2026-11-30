'use client';
import { useEffect, useRef, useState } from 'react';
import { AidLockup } from '@aid/ui-react';
import {
  IconArrowRight, IconChevronDown, IconCloudComputing, IconCode, IconCpu, IconLayoutDashboard, IconMenu2,
  IconRouter, IconTools, IconTruck, IconX,
} from '@tabler/icons-react';
import { COMPANY, CONTACT, INDUSTRIES, SOLUTIONS, TOP, type NavItem } from './nav';

const ICONS: Record<string, typeof IconRouter> = {
  router: IconRouter, truck: IconTruck, dashboard: IconLayoutDashboard, cpu: IconCpu, code: IconCode, cloud: IconCloudComputing, tools: IconTools,
};
type Menu = 'solutions' | 'industries' | 'company' | null;

function Item({ it, onPick }: { it: NavItem; onPick: () => void }) {
  const Ic = it.icon ? ICONS[it.icon] : null;
  return (
    <a className="mm-item" href={it.href} onClick={onPick}>
      {Ic && <span className={`mm-ic mm-ic--${it.key}`} aria-hidden><Ic size={20} stroke={2} /></span>}
      <span><b>{it.label}</b>{it.line && <span>{it.line}</span>}</span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState<Menu>(null);
  const [sheet, setSheet] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setSheet(false); } };
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDown); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); window.removeEventListener('scroll', onScroll); };
  }, []);
  useEffect(() => { document.body.style.overflow = sheet ? 'hidden' : ''; }, [sheet]);

  const close = () => setOpen(null);
  const hover = (m: Menu) => { clearTimeout(hoverT.current); hoverT.current = setTimeout(() => setOpen(m), m ? 120 : 220); };

  return (
    <header ref={ref} className={`hd${scrolled || open ? ' hd--solid' : ''}`} onMouseLeave={() => hover(null)}>
      <div className="h-wrap hd-bar">
        <a href="#top" className="hd-logo" aria-label="AID IoT home"><AidLockup brand="aid-iot" height={28} /></a>
        <nav aria-label="Main" className="hd-nav">
          <ul>
            {TOP.map((t) => (
              <li key={t.label} onMouseEnter={() => hover(t.menu ?? null)}>
                {t.menu ? (
                  <button type="button" className="hd-top" aria-expanded={open === t.menu} aria-controls={`mm-${t.menu}`}
                    onClick={() => setOpen(open === t.menu ? null : t.menu!)}>
                    {t.label}<IconChevronDown size={16} stroke={2} aria-hidden />
                  </button>
                ) : <a className="hd-top" href={t.href}>{t.label}</a>}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hd-end">
          <a className="hd-login" href="#login">Log in</a>
          <a className="h-btn h-btn--primary h-btn--sm hd-cta" href="#contact">Tell us the problem</a>
          <button type="button" className="hd-burger" aria-label="Open menu" aria-expanded={sheet} onClick={() => setSheet(true)}>
            <IconMenu2 size={22} stroke={2} aria-hidden />
          </button>
        </div>
      </div>

      <div id="mm-solutions" className="mm" hidden={open !== 'solutions'} onMouseEnter={() => hover('solutions')}>
        <div className="h-wrap mm-grid">
          <div className="mm-cols">
            {SOLUTIONS.map((g) => (
              <div key={g.title} className="mm-group">
                <p className="mm-title">{g.title}</p>
                <div className={`mm-list${g.items.length > 3 ? ' mm-list--two' : ''}`}>{g.items.map((it) => <Item key={it.label} it={it} onPick={close} />)}</div>
              </div>
            ))}
          </div>
          <a className="mm-feature" href="#explore" onClick={close}>
            <span className="mm-feature-k">Coming next</span>
            <b>Battery-powered GNSS tracker</b>
            <span>A tracker with its own battery, modem and GNSS, for assets without power. In development.</span>
            <span className="mm-feature-link">Follow its progress <IconArrowRight size={16} stroke={2} aria-hidden /></span>
          </a>
        </div>
      </div>
      <div id="mm-industries" className="mm" hidden={open !== 'industries'} onMouseEnter={() => hover('industries')}>
        <div className="h-wrap mm-simple">{INDUSTRIES.map((it) => <Item key={it.label} it={it} onPick={close} />)}</div>
      </div>
      <div id="mm-company" className="mm" hidden={open !== 'company'} onMouseEnter={() => hover('company')}>
        <div className="h-wrap mm-simple">{COMPANY.map((it) => <Item key={it.label} it={it} onPick={close} />)}</div>
      </div>

      {sheet && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="h-wrap hd-bar">
            <AidLockup brand="aid-iot" height={28} />
            <button type="button" className="hd-burger hd-burger--show" aria-label="Close menu" onClick={() => setSheet(false)} autoFocus>
              <IconX size={22} stroke={2} aria-hidden />
            </button>
          </div>
          <div className="h-wrap sheet-body">
            {SOLUTIONS.map((g) => (
              <div key={g.title}>
                <p className="mm-title">{g.title}</p>
                {g.items.map((it) => <Item key={it.label} it={it} onPick={() => setSheet(false)} />)}
              </div>
            ))}
            <div className="sheet-links">
              {TOP.filter((t) => !t.menu).map((t) => <a key={t.label} href={t.href} onClick={() => setSheet(false)}>{t.label}</a>)}
              <a href="#industries" onClick={() => setSheet(false)}>Industries</a>
              <a href="#about" onClick={() => setSheet(false)}>Company</a>
              <a href="#login" onClick={() => setSheet(false)}>Log in to Cortex</a>
            </div>
          </div>
          <div className="h-wrap sheet-foot">
            <a className="h-btn h-btn--primary" href="#contact" onClick={() => setSheet(false)}>Tell us the problem</a>
            <p className="h-muted">Or call <span className="data">{CONTACT.phone}</span></p>
          </div>
        </div>
      )}
    </header>
  );
}
