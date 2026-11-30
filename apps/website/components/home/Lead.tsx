'use client';
import { useState } from 'react';
import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import { CONTACT } from './nav';
import { PixelGame } from './PixelGame';

/* "Tell us the problem" (Zaro pattern): the lead block before the footer on every page.
   Left: the ask, with our own devices drawn as dot-matrix silhouettes (from the CAD line drawings).
   Right: a short form. No backend yet: submission shows the confirmation; wiring to email + sheet is next. */
const PROBLEMS = ['Machines stop without warning', "I can't see my old machines' data", "I don't know where my vehicles are", 'I want my own product connected', 'Something else'];

export function Lead() {
  const [sent, setSent] = useState(false);
  const [pick, setPick] = useState(PROBLEMS[0]);
  return (
    <section className="h-sec lead" id="contact" aria-labelledby="lead-title">
      <div className="h-wrap lead-grid">
        <div className="lead-ask">
          <h2 id="lead-title" className="h-h2">Tell us which problem is costing you the most.</h2>
          <p className="h-lead">We look at it with you before you commit to anything. An engineer from our Delhi team replies within one working day.</p>
          <p className="lead-direct">Or call <a href={`tel:${CONTACT.tel}`} className="tnum">{CONTACT.phone}</a> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <PixelGame />
        </div>
        <div className="lead-form-wrap">
          {sent ? (
            <div className="lead-done" role="status">
              <span className="lead-done-ic"><IconCheck size={26} stroke={2.2} aria-hidden /></span>
              <h3 className="h-h3">Thank you. We have your problem.</h3>
              <p>An engineer will reply within one working day, usually by phone. If it is urgent, call <span className="tnum">{CONTACT.phone}</span>.</p>
            </div>
          ) : (
            <form className="lead-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <fieldset className="lead-chips">
                <legend>What is going wrong?</legend>
                {PROBLEMS.map((p) => (
                  <label key={p} className={pick === p ? 'is-on' : ''}>
                    <input type="radio" name="problem" value={p} checked={pick === p} onChange={() => setPick(p)} />{p}
                  </label>
                ))}
              </fieldset>
              <div className="lead-row">
                <label className="lead-field"><span>Your name *</span><input id="lead-name" name="name" required autoComplete="name" /></label>
                <label className="lead-field"><span>Company</span><input id="lead-company" name="company" autoComplete="organization" /></label>
              </div>
              <label className="lead-field"><span>Phone or email *</span><input id="lead-contact" name="contact" required autoComplete="email" inputMode="email" /></label>
              <label className="lead-field"><span>Tell us more (optional)</span><textarea id="lead-more" name="more" rows={3} placeholder="Which machines or vehicles, how many sites, and what you would like to know." /></label>
              <button className="h-btn h-btn--ink lead-submit" type="submit">Send to an engineer <IconArrowRight size={18} stroke={2} aria-hidden /></button>
              <small className="lead-note">We use your details only to reply to you.</small>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
