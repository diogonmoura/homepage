/**
 * Motion engine: one declarative animation registry for the whole site.
 *
 * Derived from the Awwwards SOTM research (June 2026): the winners ship ONE
 * engine with named presets (Montfort data-animation, Getty js-animEl,
 * David Whyte data-animation) instead of ad-hoc effects.
 *
 * Presets (set as attribute value):
 *   data-animate            → fade-up (default)
 *   data-animate="fade"     → opacity only
 *   data-animate="scale"    → scale 0.96 → 1
 *   data-animate-chars      → split into chars, rise from clipped masks
 *   data-animate-delay="200"→ ms delay (also staggers via --animate-delay)
 *
 * Scroll-driven systems (one rAF loop, passive listeners):
 *   data-zoom="1:1.18"      → sticky media scales across its wrapper scroll
 *   data-thread             → SVG path inside draws on via stroke-dashoffset
 *   data-hstrip             → pinned horizontal strip (children row translates)
 *   data-stack-scale        → sticky stack card depth scaling
 *
 * Observers:
 *   data-nav-theme="light|dark" on sections → recolors [data-nav]
 *   data-timeline-label/value on sections   → updates [data-timeline-bar]
 *
 * Respects prefers-reduced-motion: engine no-ops, CSS shows everything.
 * No-JS: html.js class never set, CSS initial states never apply.
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ── char splitting ──────────────────────────────────────────────── */
function splitChars(el) {
  const stagger = Number(el.getAttribute('data-stagger') || 24);
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  let i = 0;
  for (const word of text.split(' ')) {
    const w = document.createElement('span');
    w.setAttribute('aria-hidden', 'true');
    w.style.cssText = 'display:inline-block;white-space:pre';
    for (const ch of word) {
      const mask = document.createElement('span');
      mask.className = 'mchar-mask';
      const c = document.createElement('span');
      c.className = 'mchar';
      c.style.setProperty('--char-delay', `${i++ * stagger}ms`);
      c.textContent = ch;
      mask.appendChild(c);
      w.appendChild(mask);
    }
    el.appendChild(w);
    el.appendChild(document.createTextNode(' '));
  }
}

/* ── reveal observer ─────────────────────────────────────────────── */
function initReveals() {
  const els = document.querySelectorAll('[data-animate], [data-animate-chars]');
  if (reduced) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  els.forEach((el) => {
    if (el.hasAttribute('data-animate-chars')) splitChars(el);
    const delay = el.getAttribute('data-animate-delay');
    if (delay) el.style.setProperty('--animate-delay', `${delay}ms`);
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
  );
  els.forEach((el) => io.observe(el));
}

/* ── one rAF loop for all scroll-driven systems ──────────────────── */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const scrollJobs = [];

function addScrollJob(fn) {
  scrollJobs.push(fn);
}

function initScrollLoop() {
  if (reduced || !scrollJobs.length) return;
  let raf = 0;
  const run = () => {
    for (const job of scrollJobs) job();
    raf = 0;
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(run);
  };
  run();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

/* progress of a wrapper being scrolled through (sticky inside) */
const wrapProgress = (rect) =>
  clamp01(-rect.top / (rect.height - window.innerHeight || 1));

function initZoom() {
  document.querySelectorAll('[data-zoom]').forEach((wrap) => {
    const media = wrap.querySelector('[data-zoom-target]');
    if (!media) return;
    const [from, to] = (wrap.getAttribute('data-zoom') || '1:1.18')
      .split(':')
      .map(Number);
    addScrollJob(() => {
      const p = wrapProgress(wrap.getBoundingClientRect());
      media.style.transform = `scale(${from + (to - from) * p})`;
    });
  });
}

function initThread() {
  document.querySelectorAll('[data-thread]').forEach((wrap) => {
    const path = wrap.querySelector('path');
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    if (reduced) {
      path.style.strokeDashoffset = '0';
      return;
    }
    addScrollJob(() => {
      const rect = wrap.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.45 || 1;
      const p = clamp01((window.innerHeight * 0.8 - rect.top) / total);
      path.style.strokeDashoffset = `${len * (1 - p)}`;
    });
  });
}

function initHStrip() {
  document.querySelectorAll('[data-hstrip]').forEach((wrap) => {
    const row = wrap.querySelector('[data-hstrip-row]');
    if (!row) return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse || reduced) {
      wrap.classList.add('hstrip-fallback');
      return;
    }
    addScrollJob(() => {
      const p = wrapProgress(wrap.getBoundingClientRect());
      const max = row.scrollWidth - row.clientWidth;
      row.style.transform = `translateX(${-p * max}px)`;
    });
  });
}

/* scroll-driven before/after compare: [data-compare] wrapper (sticky inside),
   [data-compare-after] layer wipes in via clip-path as the wrapper scrolls */
function initCompare() {
  document.querySelectorAll('[data-compare]').forEach((wrap) => {
    const after = wrap.querySelector('[data-compare-after]');
    const handle = wrap.querySelector('[data-compare-handle]');
    if (!after) return;
    if (reduced) {
      after.style.clipPath = 'inset(0 0 0 50%)';
      if (handle) handle.style.left = '50%';
      return;
    }
    addScrollJob(() => {
      const p = wrapProgress(wrap.getBoundingClientRect());
      const x = 100 - p * 100;
      after.style.clipPath = `inset(0 0 0 ${x}%)`;
      if (handle) handle.style.left = `${x}%`;
    });
  });
}

function initStackScale() {
  const cards = Array.from(document.querySelectorAll('[data-stack-scale]'));
  if (!cards.length || reduced) return;
  addScrollJob(() => {
    cards.forEach((el, i) => {
      if (i === cards.length - 1) return;
      const next = cards[i + 1];
      const pin = parseFloat(getComputedStyle(next).top) || 96;
      const travel = window.innerHeight - pin || 1;
      const p = clamp01(1 - (next.getBoundingClientRect().top - pin) / travel);
      const inner = el.firstElementChild;
      if (inner) {
        inner.style.transform = `scale(${1 - p * 0.04 * (cards.length - 1 - i)})`;
      }
    });
  });
}

/* ── nav theme switching ─────────────────────────────────────────── */
function initNavTheme() {
  const nav = document.querySelector('[data-nav]');
  const sections = document.querySelectorAll('[data-nav-theme]');
  if (!nav || !sections.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          nav.setAttribute(
            'data-theme',
            e.target.getAttribute('data-nav-theme') || 'light',
          );
        }
      }
    },
    { rootMargin: '0px 0px -92% 0px', threshold: 0 },
  );
  sections.forEach((s) => io.observe(s));
}

/* ── section timeline bar ────────────────────────────────────────── */
function initTimelineBar() {
  const bar = document.querySelector('[data-timeline-bar]');
  const sections = document.querySelectorAll('[data-timeline-label]');
  if (!bar || !sections.length) return;
  const labelEl = bar.querySelector('[data-tl-label]');
  const valueEl = bar.querySelector('[data-tl-value]');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          bar.classList.add('is-visible');
          if (labelEl) labelEl.textContent = e.target.getAttribute('data-timeline-label');
          if (valueEl) valueEl.textContent = e.target.getAttribute('data-timeline-value');
        }
      }
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
  );
  sections.forEach((s) => io.observe(s));
}

/* ── padded counters ─────────────────────────────────────────────── */
function initCounters() {
  document.querySelectorAll('[data-counter]').forEach((el) => {
    const value = parseFloat(el.getAttribute('data-counter'));
    const pad = Number(el.getAttribute('data-pad') || 0);
    const decimals = Number(el.getAttribute('data-decimals') || 0);
    const duration = Number(el.getAttribute('data-duration') || 1400);
    const render = (v) => {
      const fixed = v.toFixed(decimals).replace('.', ',');
      const [int, dec] = fixed.split(',');
      el.textContent = (pad ? int.padStart(pad, '0') : int) + (dec ? ',' + dec : '');
    };
    if (reduced) {
      render(value);
      return;
    }
    render(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = clamp01((now - start) / duration);
          render(value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
  });
}

/* ── idle scroll hint ────────────────────────────────────────────── */
function initIdleHint() {
  const hint = document.querySelector('[data-idle-hint]');
  if (!hint) return;
  let timer = setTimeout(() => hint.classList.add('is-visible'), 2500);
  const hide = () => {
    hint.classList.remove('is-visible');
    clearTimeout(timer);
    if (!reduced && window.scrollY < 40) {
      timer = setTimeout(() => hint.classList.add('is-visible'), 2500);
    }
  };
  window.addEventListener('scroll', hide, { passive: true });
}

/* ── boot (idempotent — re-runs after Astro view transitions) ────── */
function boot() {
  initReveals();
  initZoom();
  initThread();
  initHStrip();
  initCompare();
  initStackScale();
  initNavTheme();
  initTimelineBar();
  initCounters();
  initIdleHint();
  initScrollLoop();
}

boot();
document.addEventListener('astro:after-swap', () => {
  scrollJobs.length = 0;
  boot();
});
