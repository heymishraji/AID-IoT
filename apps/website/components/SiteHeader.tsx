'use client';
import { useEffect, useState } from 'react';
import { AidLockup } from '@aid/ui-react';
import { IconArrowRight, IconMenu2, IconPhone, IconX } from '@tabler/icons-react';

export const NAV = [
  { href: '#solutions', label: 'Solutions' },
  { href: '#industries', label: 'Industries' },
  { href: '#cortex', label: 'Cortex' },
  { href: '#customers', label: 'Customers' },
  { href: '#resources', label: 'Resources' },
  { href: '#company', label: 'Company' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="utility">
        <div className="wrap">
          <a className="u-wide" href="#support">Support</a>
          <a href="#login">Log in to Cortex</a>
          <a href="tel:+919870183306"><IconPhone size={16} stroke={2} aria-hidden /> <span className="data">+91 98701 83306</span></a>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap bar">
          <a href="/" className="brand-link" aria-label="AID IoT home"><AidLockup brand="aid-iot" height={28} /></a>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <a className="btn btn--primary header-cta" href="#contact">Tell us the problem</a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-sheet" onClick={() => setOpen(true)}>
            <IconMenu2 size={20} stroke={2} aria-hidden /> Menu
          </button>
        </div>
      </header>
      {open && (
        <div id="menu-sheet" className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap bar" style={{ display: 'flex', alignItems: 'center', minHeight: 72 }}>
            <AidLockup brand="aid-iot" height={28} />
            <button type="button" className="menu-btn" onClick={() => setOpen(false)} autoFocus><IconX size={20} stroke={2} aria-hidden /> Close</button>
          </div>
          <nav className="wrap" aria-label="Main">
            {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}<IconArrowRight size={20} stroke={2} aria-hidden /></a>)}
          </nav>
          <div className="wrap sheet-foot">
            <a className="btn btn--primary" href="#contact" onClick={() => setOpen(false)}>Tell us the problem</a>
            <p className="muted">Or call <span className="data">+91 98701 83306</span> · hi@aid-iot.com</p>
          </div>
        </div>
      )}
    </>
  );
}
