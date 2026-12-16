import { Database, Gauge, Layers, Zap } from 'lucide-react';

const FOCUS = [
  {
    title: 'Performance Engineering',
    desc: 'Profiling critical paths, optimizing memory and render cycles, and eliminating bottlenecks across the stack.',
    Icon: Zap,
  },
  {
    title: 'Scalable Systems',
    desc: 'Designing APIs and services that stay fast and reliable as traffic and complexity grow.',
    Icon: Gauge,
  },
  {
    title: 'Data & Sync Architecture',
    desc: 'Architecting resilient data layers, from relational schemas to offline-first sync with conflict resolution.',
    Icon: Database,
  },
  {
    title: 'Clean Architecture',
    desc: 'Strict layer boundaries separating UI, business logic, and data access for testable, maintainable codebases.',
    Icon: Layers,
  },
];

export default function About() {
  return (
    <section id='about' className='wrap section principles'>
      <div data-reveal>
        <h2>Development principles</h2>
        <p className='lead'>
          I translate complex business requirements into robust software products, obsessing over{' '}
          <strong>native efficiency</strong>, <strong>frame-budget rendering</strong>, and{' '}
          <strong>offline resilience</strong>.
        </p>
      </div>
      <ul className='principle-grid'>
        {FOCUS.map(({ title, desc, Icon }, i) => (
          <li key={title} data-reveal style={{ '--i': i % 2 } as React.CSSProperties}>
            <Icon size={22} aria-hidden />
            <h3>{title}</h3>
            <p>{desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
