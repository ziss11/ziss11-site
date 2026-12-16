'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/content';
import { PROJECT_MEDIA, plateFor } from '@/data/project-media';
import ProjectLinks, { projectOptions } from './ProjectLinks';
import ProjectPlate from './ProjectPlate';
import SectionHead from './SectionHead';

const FEATURED = 4;

function Chips({ tech }: { tech: string }) {
  return (
    <ul className='chips'>
      {tech
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t, i) => (
          <li key={t} style={{ '--c': i } as React.CSSProperties}>
            {t}
          </li>
        ))}
    </ul>
  );
}

function OpenButton({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  if (projectOptions(project).length === 0) return null;
  return (
    <button
      type='button'
      className='btn btn-sm'
      aria-haspopup='dialog'
      aria-label={`View links for ${project.title}`}
      onClick={() => onOpen(project)}
    >
      View links
      <ArrowUpRight size={14} aria-hidden />
    </button>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const featured = projects.slice(0, FEATURED);
  const rest = projects.slice(FEATURED);

  return (
    <section id='work' className='wrap section'>
      <SectionHead
        num='01'
        title='Selected projects'
        description='Production applications built with architectural integrity, shipped to App Store and Google Play.'
      />

      {projects.length === 0 && <p className='fig'>Projects are being updated.</p>}

      <div className='featured'>
        {featured.map((p, i) => {
          const media = PROJECT_MEDIA[p.title];
          const kind = plateFor(p.title);
          const fig = `FIG. ${String(i + 2).padStart(2, '0')}`;
          return (
            <article
              key={p.title}
              className={`project${i < 2 ? ' wide' : ''}${i === 1 ? ' flip' : ''}`}
              data-reveal
              style={{ '--i': i > 1 ? i - 2 : 0 } as React.CSSProperties}
            >
              <div className='project-body'>
                <p className='project-meta'>{p.category}</p>
                <h3>{p.title}</h3>
                <p className='project-desc'>{p.description}</p>
                {media?.role && <p className='project-role'>Role: {media.role}</p>}
                <Chips tech={p.tech} />
                <OpenButton project={p} onOpen={setActive} />
              </div>
              <div className='visual'>
                {media?.image ? (
                  <Image
                    src={media.image.src}
                    alt={media.image.alt}
                    fill
                    sizes='(max-width: 900px) 100vw, 700px'
                  />
                ) : (
                  <>
                    <ProjectPlate kind={kind} />
                    <p className='fig'>
                      {fig} / {kind === 'layers' ? 'Clean system architecture' : 'Abstract schematic'}
                    </p>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {rest.length > 0 && (
        <ul className='minor'>
          {rest.map((p) => (
            <li key={p.title} className='row' data-reveal>
              <div>
                <h3>{p.title}</h3>
                <p className='project-meta'>{p.category}</p>
              </div>
              <div>
                <p className='project-desc'>{p.description}</p>
                <Chips tech={p.tech} />
              </div>
              <OpenButton project={p} onOpen={setActive} />
            </li>
          ))}
        </ul>
      )}

      {active && <ProjectLinks project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
