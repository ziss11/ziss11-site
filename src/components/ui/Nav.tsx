'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // whichever section crosses the middle of the viewport is current
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-45% 0px -54% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className='nav'>
      <div className='wrap nav-in'>
        <a href='#top' className='brand' onClick={() => setOpen(false)}>
          <span className='brand-mark' aria-hidden>
            AZ
          </span>
          Abdul Azis
        </a>

        <button
          ref={toggle}
          type='button'
          className='nav-toggle'
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls='nav-links'
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav id='nav-links' aria-label='Primary' className={open ? 'nav-links open' : 'nav-links'}>
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className='nav-link'
              aria-current={active === l.id ? 'true' : undefined}
              style={{ '--i': i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span className='mono' aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              {l.label}
            </a>
          ))}
          <a
            href='/resume.pdf'
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-sm'
            onClick={() => setOpen(false)}
          >
            Résumé (PDF)
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </nav>
      </div>
      <span className='progress' aria-hidden />
    </header>
  );
}
