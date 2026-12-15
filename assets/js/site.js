/* drdgalvez.com — small progressive enhancements. The page reads fine without this file. */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  try {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi);

    const hdr = doc.querySelector('[data-hdr]');
    const hero = doc.querySelector('.hero');
    const nav = doc.getElementById('site-nav');
    const menuBtn = doc.querySelector('[data-menu]');
    const main = doc.getElementById('main');
    const footer = doc.querySelector('.ftr');
    const skip = doc.querySelector('.skip');
    const roles = doc.querySelector('[data-roles]');
    const map = doc.querySelector('[data-map]');
    const quote = doc.querySelector('[data-scrub]');

    /* ---- Philosophy quote: words brighten as the quote scrolls through view ---- */
    const words = [];
    if (quote && !reduceMotion.matches) {
      const p = quote.querySelector('p');
      const parts = p.textContent.trim().split(/\s+/);
      p.textContent = '';
      parts.forEach((text, i) => {
        const span = doc.createElement('span');
        span.className = 'w';
        span.textContent = text;
        p.append(span, i < parts.length - 1 ? ' ' : '');
        words.push(span);
      });
    }
    function paintQuote() {
      if (!words.length) return;
      const rect = quote.getBoundingClientRect();
      const vh = innerHeight;
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      /* Starts as the quote enters. Every word is lit by the time its middle reaches mid-screen,
         or by the time the "Philosophy" link would bring it to rest, whichever comes first. */
      const start = vh * 0.88;
      const end = Math.max(quoteLanding, vh * 0.52 - rect.height * 0.5);
      const progress = clamp((start - rect.top) / Math.max(start - end, 1), 0, 1);
      const spread = 5;
      const head = progress * (words.length + spread);
      words.forEach((word, i) => {
        word.style.opacity = (0.26 + 0.74 * clamp((head - i) / spread, 0, 1)).toFixed(3);
      });
    }

    /* ---- Header: clear at the very top, dark over the hero, paper after it; plus a progress line ---- */
    let heroEnd = 0;
    let scrollMax = 1;
    let quoteLanding = 0;
    function measure() {
      heroEnd = hero ? hero.offsetTop + hero.offsetHeight - hdr.offsetHeight : 0;
      scrollMax = Math.max(root.scrollHeight - innerHeight, 1);
      if (quote) {
        const section = quote.closest('section') || quote;
        quoteLanding = quote.getBoundingClientRect().top - section.getBoundingClientRect().top + hdr.offsetHeight;
      }
    }
    let queued = false;
    function frame() {
      queued = false;
      const y = scrollY;
      hdr.classList.toggle('is-scrolled', y > 8);
      hdr.classList.toggle('is-solid', heroEnd > 8 ? y >= heroEnd - 2 : y > 8);
      hdr.style.setProperty('--progress', clamp(y / scrollMax, 0, 1).toFixed(4));
      paintQuote();
    }
    function requestFrame() {
      if (!queued) { queued = true; requestAnimationFrame(frame); }
    }
    addEventListener('scroll', requestFrame, { passive: true });
    addEventListener('resize', () => { measure(); requestFrame(); });
    addEventListener('load', () => { measure(); requestFrame(); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => { measure(); requestFrame(); });
    measure();
    frame();

    /* ---- Mobile menu ---- */
    if (menuBtn && nav) {
      const label = menuBtn.querySelector('.hdr__menu-label');
      const isOpen = () => hdr.classList.contains('is-open');
      const setMenu = (open) => {
        hdr.classList.toggle('is-open', open);
        root.classList.toggle('menu-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        if (label) label.textContent = open ? 'Close' : 'Menu';
        if (main) main.inert = open;
        if (footer) footer.inert = open;
        if (skip) skip.inert = open;
      };
      menuBtn.addEventListener('click', () => setMenu(!isOpen()));
      /* Any link in the header closes the menu: the section links, the contact button and the name. */
      hdr.addEventListener('click', (event) => { if (isOpen() && event.target.closest('a')) setMenu(false); });
      addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); }
      });
      const wide = matchMedia('(min-width: 900px)');
      const onWide = (event) => { if (event.matches) setMenu(false); };
      if (wide.addEventListener) wide.addEventListener('change', onWide);
      else if (wide.addListener) wide.addListener(onWide);
    }

    /* ---- Navigation: mark the section being read ---- */
    if (nav && 'IntersectionObserver' in window) {
      const links = new Map();
      nav.querySelectorAll('ul a[href^="#"]').forEach((a) => links.set(a.getAttribute('href').slice(1), a));
      /* Every section is watched. One without a link of its own names the link it belongs under
         in data-spy. The margins leave a single line across the window, so only one section can
         be on it and the mark is the same whether the reader is scrolling down or up. */
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = entry.target.getAttribute('data-spy') || entry.target.id;
          links.forEach((a, id) => {
            if (id === key) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-42% 0px -58% 0px' });
      doc.querySelectorAll('main > section').forEach((section) => spy.observe(section));
    }

    /* ---- Footer: the copyright year never falls behind ---- */
    const yearEl = doc.querySelector('[data-year]');
    if (yearEl) {
      const thisYear = new Date().getFullYear();
      if (thisYear > Number(yearEl.textContent)) yearEl.textContent = String(thisYear);
    }

    /* ---- Career map ---- */
    if (map) {
      /* The map is written through 2026. Add a year to the axis for each year since, and run the
         current role out to it, so "Present" stays true. */
      const FIRST_YEAR = 2011;
      const WRITTEN_THROUGH = 2026;
      const extra = new Date().getFullYear() - WRITTEN_THROUGH;
      if (extra > 0 && extra < 40) {
        const years = WRITTEN_THROUGH - FIRST_YEAR + 1 + extra;
        const axis = map.querySelector('.map__axis');
        map.style.setProperty('--n', years);
        for (let k = 1; axis && k <= extra; k += 1) {
          const label = doc.createElement('span');
          label.textContent = String(WRITTEN_THROUGH + k);
          axis.appendChild(label);
        }
        map.querySelectorAll('[data-present]').forEach((lane) => lane.style.setProperty('--e', years));
      }

      /* Draw the bars once, when the map first comes into view. */
      if ('IntersectionObserver' in window) {
        const once = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) { map.classList.add('is-in'); once.disconnect(); }
        }, { rootMargin: '0px 0px -12% 0px' });
        once.observe(map.querySelector('.map__lanes') || map);
      } else {
        map.classList.add('is-in');
      }
      addEventListener('beforeprint', () => map.classList.add('is-in'));
    }

    /* ---- Career list ---- */
    if (roles) {
      const items = Array.from(roles.querySelectorAll('details'));

      /* A bar on the map opens the row it points to. So does arriving with the row's address. */
      const openRow = (hash) => {
        if (!/^#role-\d+$/.test(hash)) return null;
        const row = doc.getElementById(hash.slice(1));
        if (!row || !roles.contains(row)) return null;
        row.open = true;
        return row;
      };
      if (map) {
        map.addEventListener('click', (event) => {
          const link = event.target.closest ? event.target.closest('a[href^="#role-"]') : null;
          const row = link && openRow(link.getAttribute('href'));
          const summary = row && row.querySelector('summary');
          /* Focus follows, once the browser has made the jump, so the keyboard carries on from the row. */
          if (summary) setTimeout(() => summary.focus({ preventScroll: true }), 0);
        });
      }
      addEventListener('hashchange', () => openRow(location.hash));
      openRow(location.hash);

      /* Expand all / Collapse all */
      const toggleAll = roles.querySelector('[data-toggle-all]');
      if (toggleAll) {
        const allOpen = () => items.every((item) => item.open);
        const sync = () => {
          const open = allOpen();
          toggleAll.textContent = open ? 'Collapse all' : 'Expand all';
          toggleAll.setAttribute('aria-expanded', String(open));
        };
        toggleAll.addEventListener('click', () => {
          const open = !allOpen();
          items.forEach((item) => { item.open = open; });
          sync();
          measure();
        });
        items.forEach((item) => item.addEventListener('toggle', () => { sync(); measure(); }));
        sync();
      }

      /* Print everything, then put the list back how it was. */
      let before = null;
      addEventListener('beforeprint', () => {
        before = items.map((item) => item.open);
        items.forEach((item) => { item.open = true; });
      });
      addEventListener('afterprint', () => {
        if (before) items.forEach((item, i) => { item.open = before[i]; });
        before = null;
      });
    }
  } catch (error) {
    /* Anything unexpected: hand the page back to its no-JavaScript styles, which need nothing from here. */
    root.className = 'no-js';
  }
})();
