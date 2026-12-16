import type { Experience as ExperienceItem } from '@/data/content';
import SectionHead from './SectionHead';

export default function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  return (
    <section id='experience' className='wrap section'>
      <div className='career'>
        <SectionHead
          num='03'
          title='Professional roadmap'
          description='Roles where I engineered production-grade software across web and mobile, and guided developer operations.'
        />
        <ol className='timeline'>
          <li className='spine' aria-hidden>
            <i />
          </li>
          {experiences.map((exp) => (
            <li key={`${exp.company}-${exp.period}`} className='job' data-reveal>
              <p className='job-when'>
                <span>{exp.period}</span>
                <span>{exp.type}</span>
              </p>
              <h3>{exp.role}</h3>
              <p className='job-co'>{exp.company}</p>
              <p className='job-desc'>{exp.desc}</p>
              <ul className='chips'>
                {exp.tech.map((t, i) => (
                  <li key={t} style={{ '--c': i } as React.CSSProperties}>
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
