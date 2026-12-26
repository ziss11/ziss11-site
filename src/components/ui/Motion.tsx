'use client';

import { useEffect } from 'react';

/**
 * Progressive-enhancement motion on server-rendered DOM. Content is visible
 * without JS; everything here is skipped under `prefers-reduced-motion`.
 */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timers: number[] = [];
    let frame = 0;

    // Scroll reveal: only hide what is still below the fold.
    const pending = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          reveal.unobserve(target);
          target.classList.add('in');
          target.classList.remove('pre');
          // drop the class so its transition no longer overrides hover timing
          timers.push(window.setTimeout(() => target.classList.remove('in'), 1600));
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    pending.forEach((el) => {
      el.classList.add('pre');
      reveal.observe(el);
    });

    // Count-up for the hero figures.
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      counters.forEach((el) => {
        el.textContent = String(Math.round(Number(el.dataset.count) * (1 - (1 - p) ** 3)));
      });
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Pointer effects: spotlight on project plates, magnetic primary buttons.
    const fine = window.matchMedia('(pointer: fine)').matches;
    const hero = document.getElementById('top');
    const readout = hero?.querySelector<HTMLElement>('.cross span');
    const onMove = (e: PointerEvent) => {
      if (hero && readout && hero.contains(e.target as Node)) {
        const box = hero.getBoundingClientRect();
        const hx = Math.round(e.clientX - box.left);
        const hy = Math.round(e.clientY - box.top);
        hero.style.setProperty('--x', `${hx}px`);
        hero.style.setProperty('--y', `${hy}px`);
        readout.dataset.v = `x ${hx}  y ${hy}`;
      }
      const el = (e.target as Element).closest?.<HTMLElement>('.visual, [data-magnetic]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (el.classList.contains('visual')) {
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
      } else {
        el.style.setProperty('--tx', `${(x - r.width / 2) * 0.12}px`);
        el.style.setProperty('--ty', `${(y - r.height / 2) * 0.22}px`);
      }
    };
    const onOut = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>('[data-magnetic]');
      if (!el || el.contains(e.relatedTarget as Node | null)) return;
      el.style.removeProperty('--tx');
      el.style.removeProperty('--ty');
    };
    if (fine) {
      document.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerout', onOut, { passive: true });
    }

    return () => {
      reveal.disconnect();
      pending.forEach((el) => el.classList.remove('pre', 'in'));
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);

  return null;
}
