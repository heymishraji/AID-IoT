/*
 * Core component behaviour · the few patterns CSS cannot do alone. No dependencies, no brand names.
 * Load after the markup, or call AIDComponents.init(root) after rendering new markup.
 *
 * Tabs (WAI-ARIA tabs pattern, automatic activation):
 *   <div class="aid-tabs" role="tablist" aria-label="Sections">
 *     <button class="aid-tab" role="tab" id="t1" aria-controls="p1" aria-selected="true">One</button> …
 *   </div>
 *   <section id="p1" role="tabpanel" aria-labelledby="t1">…</section>
 *   Left/Right (or Up/Down) move and select, Home/End jump; only the selected tab is in the Tab order.
 *   Listen for the `aid-tabchange` event (detail: { tab, panel }) to render lazily.
 *
 * Toggle group: buttons with aria-pressed inside .aid-toggle-group[data-single] behave as a single choice.
 */
(function () {
  function selectTab(tablist, tab, focus) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    }
    if (focus) tab.focus();
    tablist.dispatchEvent(new CustomEvent('aid-tabchange', { bubbles: true, detail: { tab, panel: document.getElementById(tab.getAttribute('aria-controls')) } }));
  }

  function initTabs(tablist) {
    if (tablist.dataset.aidReady) return;
    tablist.dataset.aidReady = '1';
    const tabs = () => [...tablist.querySelectorAll('[role="tab"]:not([aria-disabled="true"])')];
    const current = tabs().find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs()[0];
    for (const t of tablist.querySelectorAll('[role="tab"]')) t.tabIndex = t === current ? 0 : -1;
    tablist.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab && tab.getAttribute('aria-disabled') !== 'true') selectTab(tablist, tab, false);
    });
    tablist.addEventListener('keydown', (e) => {
      const list = tabs();
      const i = list.indexOf(document.activeElement);
      if (i < 0) return;
      const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
      const next = { [vertical ? 'ArrowDown' : 'ArrowRight']: i + 1, [vertical ? 'ArrowUp' : 'ArrowLeft']: i - 1, Home: 0, End: list.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      selectTab(tablist, list[(next + list.length) % list.length], true);
    });
  }

  function initToggleGroup(group) {
    if (group.dataset.aidReady) return;
    group.dataset.aidReady = '1';
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('[aria-pressed]');
      if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
      if ('single' in group.dataset) {
        for (const b of group.querySelectorAll('[aria-pressed]')) b.setAttribute('aria-pressed', String(b === btn));
      } else {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
      }
    });
  }

  function init(root = document) {
    root.querySelectorAll('[role="tablist"].aid-tabs').forEach(initTabs);
    root.querySelectorAll('.aid-toggle-group').forEach(initToggleGroup);
  }

  window.AIDComponents = { init, selectTab };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
