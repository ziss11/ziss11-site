'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import type { Contact as ContactInfo } from '@/data/content';
import SectionHead from './SectionHead';

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact({ contact }: { contact: ContactInfo }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2500);
  };

  const socials = [
    { url: contact.linkedinUrl, hint: 'Connect on LinkedIn', Icon: Linkedin },
    { url: contact.githubUrl, hint: 'Follow development projects', Icon: Github },
  ].filter((s) => s.url);

  return (
    <section id='contact' className='wrap section contact'>
      <SectionHead
        num='04'
        title="Let's build something great."
        description='Have a project in mind, want to discuss architectures, or just say hello? Reach out.'
      />

      {contact.email && (
        <div className='email-row' data-reveal>
          <a className='email' href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <button type='button' className='btn btn-solid' onClick={copy} data-magnetic>
            {status === 'copied' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            <span aria-live='polite'>
              {status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy email'}
            </span>
          </button>
        </div>
      )}

      <ul className='socials'>
        {socials.map(({ url, hint, Icon }, i) => (
          <li key={url} data-reveal style={{ '--i': i } as React.CSSProperties}>
            <a href={url} target='_blank' rel='noopener noreferrer'>
              <Icon size={20} aria-hidden />
              <span>
                {bare(url)}
                <small>{hint}</small>
              </span>
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
