import { SKILL_GROUPS } from '@/data/content';
import SectionHead from './SectionHead';

export default function Skills() {
  return (
    <section id='stack' className='wrap section'>
      <SectionHead
        num='02'
        title='Technical toolkit'
        description='Professional competencies spanning the entire mobile development and shipping pipeline.'
      />
      <div className='stack'>
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} data-reveal>
            <h3>{group.label}</h3>
            <ul className='chips'>
              {group.items.map((item, i) => (
                <li key={item} style={{ '--c': i } as React.CSSProperties}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
