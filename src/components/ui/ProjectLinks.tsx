'use client';

import { useEffect, useRef } from 'react';
import type { Project } from '@/data/content';
import { ExternalLink, Github, Play, Smartphone, X } from 'lucide-react';

export function projectOptions(p: Project) {
  return [
    { url: p.playStoreUrl, label: 'Google Play Store', Icon: Play },
    { url: p.appStoreUrl, label: 'App Store (iOS)', Icon: Smartphone },
    { url: p.githubUrl, label: 'Source Code (GitHub)', Icon: Github },
  ].filter((o): o is typeof o & { url: string } => Boolean(o.url));
}

/** Native <dialog>: focus trap, Esc and focus restore come from the browser. */
export default function ProjectLinks({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className='links-dialog'
      aria-labelledby='links-title'
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      style={{ margin: 'auto' }}
    >
      <div className='plate-head'>
        <h3 id='links-title'>{project.title}</h3>
        <button
          type='button'
          className='btn btn-sm'
          aria-label='Close'
          onClick={() => ref.current?.close()}
        >
          <X size={15} aria-hidden />
        </button>
      </div>
      <ul>
        {projectOptions(project).map(({ url, label, Icon }) => (
          <li key={label}>
            <a href={url} target='_blank' rel='noopener noreferrer'>
              <Icon size={18} aria-hidden />
              <span style={{ flex: 1 }}>{label}</span>
              <ExternalLink size={14} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
