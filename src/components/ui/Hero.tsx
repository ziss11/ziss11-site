import { ArrowUpRight } from 'lucide-react';
import TechRadar from './TechRadar';
import TitleBlock from './TitleBlock';

export default function Hero() {
  return (
    <section id='top' className='wrap'>
      {/* pointer crosshair, positioned by Motion.tsx */}
      <div className='cross' aria-hidden>
        <b />
        <i />
        <span data-v='' />
      </div>
      <div className='hero'>
        <div className='hero-title'>
          <span className='fig hero-fig'>FIG. 01 / Software Engineer</span>
          <h1>
            Building software that <span className='mark'>feels native</span> and ships on time.
          </h1>
        </div>

        <div className='hero-copy'>
          <p>
            I design and build high-performance software across web and mobile, specializing in
            Flutter, React, Next.js, and clean, scalable architecture.
          </p>
          <div className='actions'>
            <a href='#work' className='btn btn-solid' data-magnetic>
              Explore Projects
              <ArrowUpRight size={16} aria-hidden />
            </a>
            <a href='#contact' className='btn' data-magnetic>
              Let&apos;s Talk
            </a>
          </div>
          <TitleBlock />
        </div>

        <figure className='radar-plate'>
          <div className='plate-head'>
            <h2>Proficiency across stack</h2>
          </div>
          <TechRadar />
          <figcaption className='fig'>Live engine proficiencies</figcaption>
        </figure>
      </div>

      <dl className='stats'>
        <div>
          <dt>Shipping production software</dt>
          <dd>
            <span data-count='5'>5</span>+ Years
          </dd>
        </div>
        <div>
          <dt>Full-stack platform depth</dt>
          <dd>Web &amp; Mobile</dd>
        </div>
        <div>
          <dt>Fluid rendering benchmark</dt>
          <dd>
            <span data-count='60'>60</span>fps UI
          </dd>
        </div>
      </dl>
    </section>
  );
}
