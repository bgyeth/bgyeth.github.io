// Resolve before first paint, even when the site is opened from an offline ZIP.
(() => {
  const root = document.documentElement;
  const platform = matchMedia('(prefers-color-scheme: light)');
  const key = 'bhagya.portfolio.light';
  const chromeColour = document.querySelector('meta[name="theme-color"]');
  let choice, button, reset;
  function readChoice() {
    try {
      const value = localStorage.getItem(key);
      return value === 'day' || value === 'night' ? value : null;
    } catch { return null; }
  }
  function apply() {
    const theme = choice || (platform.matches ? 'day' : 'night');
    const changed = root.dataset.theme !== theme;
    root.dataset.theme = theme;
    const day = theme === 'day';
    chromeColour.content = day ? '#faf9f6' : '#0a1026';
    if (!button) return;
    const label = day ? 'Switch to sunset' : 'Switch to daylight';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.hidden = false;
    reset.hidden = !choice;
    if (changed) document.dispatchEvent(new Event('harbourtheme'));
  }
  function choose(value) {
    choice = value;
    try {
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    } catch { /* A private browser can still switch for this visit. */ }
    apply();
  }
  choice = readChoice();
  apply();
  {
    button = document.querySelector('.theme-switch');
    reset = document.querySelector('.use-system');
    button.addEventListener('click', () => choose(root.dataset.theme === 'day' ? 'night' : 'day'));
    reset.addEventListener('click', () => {
      reset.nextElementSibling.focus({preventScroll:true});
      choose(null);
    });
    platform.addEventListener('change', apply);
    window.addEventListener('storage', e => {
      if (e.key === key || e.key === null) { choice = readChoice(); apply(); }
    });
    window.addEventListener('pageshow', e => {
      if (e.persisted) { choice = readChoice(); apply(); }
    });
    apply();
  }
})();

// Normalize old bookmarks without a second load or an extra Back button stop.
// Offline previews and the custom 404 deliberately have no canonical link.
;(() => {
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical || !/^https?:$/.test(location.protocol)) return;
  const path = new URL(canonical.href).pathname;
  if (location.pathname !== (path === '/' ? '/index.html' : path + '.html')) return;
  try {
    history.replaceState(history.state, '', path + location.search + location.hash);
  } catch { /* The original URL remains usable if history updates are blocked. */ }
})();

;(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('page-links');
  const compact = matchMedia('(max-width:760px)');
  const expanded = () => button.getAttribute('aria-expanded') === 'true';
  const close = () => button.setAttribute('aria-expanded','false');
  button.hidden = false;
  button.addEventListener('click', () => button.setAttribute('aria-expanded', String(!expanded())));
  nav.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link || !expanded()) return;
    close();
    // Keep native fragment scrolling and history. Only keyboard activation
    // needs a focus target, and it should be the heading, never the whole panel.
    if (!link.hash) {
      button.focus({preventScroll:true});
    } else if (e.detail === 0 && link.pathname === location.pathname) {
      const title = document.getElementById(link.hash.slice(1))?.querySelector('h2');
      if (title) {
        // Native hash navigation resets focus before the next paint.
        requestAnimationFrame(() => {
          if (location.hash !== link.hash) return;
          title.tabIndex = -1;
          title.focus({preventScroll:true});
          title.addEventListener('blur', () => title.removeAttribute('tabindex'), {once:true});
        });
      }
    }
  });
  function outside(e) {
    // iPhone Mirroring emits a mouse click offscreen before the tap's real click.
    // Dismissing here would hide the link before Safari can activate it.
    if (e.target === document.documentElement && e.clientX < 0 && e.clientY < 0) return;
    if (expanded() && !button.contains(e.target) && !nav.contains(e.target)) close();
  }
  document.addEventListener('click', outside);
  document.addEventListener('focusin', outside);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && expanded()) {
      close();
      button.focus();
    }
  });
  compact.addEventListener('change',close);
  window.addEventListener('pageshow',close);
})();
