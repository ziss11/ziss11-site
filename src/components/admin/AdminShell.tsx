'use client';

import { useRef, useState, useTransition } from 'react';
import {
  AlertCircle,
  Briefcase,
  Check,
  ExternalLink,
  FileText,
  FolderGit2,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import Link from 'next/link';
import type { Contact, Experience, Project } from '@/data/content';
import {
  logout,
  saveContactAction,
  saveExperiencesAction,
  saveProjectsAction,
} from '@/app/admin/actions';
import Modal, { closeDialog } from './Modal';
import ResumeUploader from './ResumeUploader';
import Dimline from '@/components/ui/Dimline';

type Tab = 'experience' | 'projects' | 'contact' | 'resume';

type FormField = {
  key: string;
  label: string;
  value: string;
  placeholder?: string;
  hint?: string;
  multiline?: boolean;
};

type Editing =
  | { kind: 'experience'; index: number | null; draft: Record<string, string> }
  | { kind: 'project'; index: number | null; draft: Record<string, string> }
  | null;

const META: Record<Tab, { icon: React.ReactNode; label: string; desc: string; add: string }> = {
  experience: {
    icon: <Briefcase size={16} aria-hidden />,
    label: 'Experience',
    desc: 'Manage the career milestones shown on your timeline.',
    add: 'Add role',
  },
  projects: {
    icon: <FolderGit2 size={16} aria-hidden />,
    label: 'Projects',
    desc: 'The four newest are featured with a large card; the rest form the list.',
    add: 'Add project',
  },
  contact: {
    icon: <Mail size={16} aria-hidden />,
    label: 'Contact',
    desc: 'Update the contact channels visitors use to reach you.',
    add: '',
  },
  resume: {
    icon: <FileText size={16} aria-hidden />,
    label: 'Resume',
    desc: 'Upload the PDF served at /resume.pdf.',
    add: '',
  },
};

export default function AdminShell({
  experiences: initialExp,
  projects: initialProj,
  contact: initialContact,
  hasResume,
}: {
  experiences: Experience[];
  projects: Project[];
  contact: Contact;
  hasResume: boolean;
}) {
  const [tab, setTab] = useState<Tab>('experience');
  const [experiences, setExperiences] = useState<Experience[]>(initialExp);
  const [projects, setProjects] = useState<Project[]>(initialProj);
  const [contact, setContact] = useState<Contact>(initialContact);
  const [editing, setEditing] = useState<Editing>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [pending, startTransition] = useTransition();
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const flash = (msg: string, ok = true) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, ok });
    toastTimer.current = setTimeout(() => setToast(null), ok ? 2400 : 6000);
  };
  const report = (res: { ok: true } | { ok: false; error: string }, msg: string) =>
    flash(res.ok ? msg : `Save failed: ${res.error}`, res.ok);

  // ----- nav -----
  const navItems: { key: Tab; count: number }[] = [
    { key: 'experience', count: experiences.length },
    { key: 'projects', count: projects.length },
    { key: 'contact', count: 3 },
    { key: 'resume', count: hasResume ? 1 : 0 },
  ];

  // ----- list rows -----
  type Row = { title: string; badge?: string; featured?: boolean; meta: string; desc: string; index: number };
  let rows: Row[] = [];
  if (tab === 'experience') {
    rows = experiences.map((e, i) => ({
      title: e.role,
      badge: e.type,
      meta: [e.company, e.period].filter(Boolean).join(', '),
      desc: e.desc,
      index: i,
    }));
  } else if (tab === 'projects') {
    // mirrors the public site: newest first, first four featured
    const featured = new Set(
      [...projects].sort((x, y) => (y.createdAt ?? 0) - (x.createdAt ?? 0)).slice(0, 4)
    );
    rows = projects.map((p, i) => ({
      title: p.title,
      featured: featured.has(p),
      meta: [p.category, p.tech].filter(Boolean).join(' / '),
      desc: p.description,
      index: i,
    }));
  }

  // ----- editing drawer -----
  const openEdit = (index: number | null) => {
    if (tab === 'experience') {
      const e = index == null ? null : experiences[index];
      setEditing({
        kind: 'experience',
        index,
        draft: {
          role: e?.role ?? '',
          company: e?.company ?? '',
          period: e?.period ?? '',
          type: e?.type ?? '',
          desc: e?.desc ?? '',
          tags: e ? e.tech.join(', ') : '',
        },
      });
    } else if (tab === 'projects') {
      const p = index == null ? null : projects[index];
      setEditing({
        kind: 'project',
        index,
        draft: {
          title: p?.title ?? '',
          category: p?.category ?? '',
          description: p?.description ?? '',
          tags: p?.tech ?? '',
          githubUrl: p?.githubUrl ?? '',
          playStoreUrl: p?.playStoreUrl ?? '',
          appStoreUrl: p?.appStoreUrl ?? '',
        },
      });
    }
  };

  const setField = (key: string, value: string) =>
    setEditing((prev) =>
      prev ? { ...prev, draft: { ...prev.draft, [key]: value } } : prev
    );

  const formFields = (): FormField[] => {
    if (!editing) return [];
    const d = editing.draft;
    if (editing.kind === 'experience') {
      return [
        { key: 'role', label: 'Role', value: d.role, placeholder: 'Software Engineer' },
        { key: 'company', label: 'Company', value: d.company, placeholder: '@ Company name' },
        { key: 'period', label: 'Period', value: d.period, placeholder: 'Jul 2024 - Present' },
        { key: 'type', label: 'Type', value: d.type, placeholder: 'Full-time' },
        { key: 'desc', label: 'Description', value: d.desc, placeholder: 'What you did…', multiline: true },
        { key: 'tags', label: 'Tags', value: d.tags, placeholder: 'Flutter, React, CI/CD', hint: 'Comma-separated' },
      ];
    }
    return [
      { key: 'title', label: 'Project name', value: d.title, placeholder: 'Project name' },
      { key: 'category', label: 'Category', value: d.category, placeholder: 'Web / Mobile' },
      { key: 'description', label: 'Description', value: d.description, placeholder: 'What it does…', multiline: true },
      { key: 'tags', label: 'Tags', value: d.tags, placeholder: 'Flutter, Next.js, SaaS', hint: 'Comma-separated' },
      { key: 'playStoreUrl', label: 'Play Store URL', value: d.playStoreUrl, placeholder: 'https://…', hint: 'Optional' },
      { key: 'appStoreUrl', label: 'App Store URL', value: d.appStoreUrl, placeholder: 'https://…', hint: 'Optional' },
      { key: 'githubUrl', label: 'GitHub URL', value: d.githubUrl, placeholder: 'https://…', hint: 'Optional' },
    ];
  };

  const persistExperiences = (next: Experience[], msg: string) => {
    setExperiences(next);
    startTransition(async () => {
      const res = await saveExperiencesAction(next);
      report(res, msg);
    });
  };

  const persistProjects = (next: Project[], msg: string) => {
    setProjects(next);
    startTransition(async () => {
      const res = await saveProjectsAction(next);
      report(res, msg);
    });
  };

  const saveEdit = () => {
    if (!editing) return;
    const d = editing.draft;
    if (editing.kind === 'experience') {
      const item: Experience = {
        role: d.role,
        company: d.company,
        period: d.period,
        type: d.type,
        desc: d.desc,
        tech: d.tags.split(',').map((t) => t.trim()).filter(Boolean),
        side: editing.index != null ? experiences[editing.index].side : 'left',
      };
      const next = [...experiences];
      if (editing.index == null) next.push(item);
      else next[editing.index] = item;
      persistExperiences(next, editing.index == null ? 'Item added' : 'Changes saved');
    } else {
      const item: Project = {
        title: d.title,
        category: d.category,
        tech: d.tags,
        description: d.description,
        githubUrl: d.githubUrl.trim() || undefined,
        playStoreUrl: d.playStoreUrl.trim() || undefined,
        appStoreUrl: d.appStoreUrl.trim() || undefined,
        createdAt:
          editing.index != null
            ? projects[editing.index].createdAt
            : Date.now(),
      };
      const next = [...projects];
      if (editing.index == null) next.push(item);
      else next[editing.index] = item;
      persistProjects(next, editing.index == null ? 'Item added' : 'Changes saved');
    }
    setEditing(null);
  };

  const del = (index: number) => {
    if (tab === 'experience') {
      persistExperiences(experiences.filter((_, i) => i !== index), 'Item deleted');
    } else if (tab === 'projects') {
      persistProjects(projects.filter((_, i) => i !== index), 'Item deleted');
    }
  };

  const saveContact = () => {
    startTransition(async () => {
      const res = await saveContactAction(contact);
      report(res, 'Contact details saved');
    });
  };

  const meta = META[tab];
  const num = String(navItems.findIndex((n) => n.key === tab) + 1).padStart(2, '0');
  const noun = tab === 'experience' ? 'role' : 'project';

  return (
    <div className='shell'>
      <aside className='side'>
        <div className='brand'>
          <span className='brand-mark' aria-hidden>
            AZ
          </span>
          Admin Console
        </div>

        <nav className='tabs' aria-label='Sections'>
          {navItems.map(({ key, count }, i) => (
            <button
              key={key}
              type='button'
              className='tab'
              aria-current={key === tab ? 'page' : undefined}
              onClick={() => setTab(key)}
            >
              <span className='mono' aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              {META[key].icon}
              {META[key].label}
              <span className='mono count'>{count}</span>
            </button>
          ))}
        </nav>

        <div className='side-foot'>
          <Link href='/' target='_blank' rel='noopener noreferrer' className='side-link'>
            <ExternalLink size={16} aria-hidden />
            <span>View live site</span>
          </Link>
          <button type='button' className='side-link' onClick={() => setConfirmLogout(true)}>
            <LogOut size={16} aria-hidden />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className='main'>
        {/* keyed so the panel animates in again on tab change */}
        <div className='panel' key={tab}>
          <header className='page-head'>
            <div>
              <h1>
                <span className='mono' aria-hidden>
                  {num}
                </span>
                {meta.label}
              </h1>
              <p>{meta.desc}</p>
            </div>
            {meta.add && (
              <button type='button' className='btn btn-solid' onClick={() => openEdit(null)}>
                <Plus size={16} aria-hidden />
                {meta.add}
              </button>
            )}
          </header>

          <Dimline label={`FIG. A-${num} / ${meta.label}`} />

          {(tab === 'experience' || tab === 'projects') &&
            (rows.length === 0 ? (
              <div className='empty'>
                <p>Nothing here yet. Add your first {noun} to show it on the site.</p>
                <button type='button' className='btn' onClick={() => openEdit(null)}>
                  {meta.add}
                </button>
              </div>
            ) : (
              <ul className='list' aria-busy={pending}>
                {rows.map((row) => (
                  <li key={row.index} className='item' style={{ '--i': row.index } as React.CSSProperties}>
                    <span className='mono' aria-hidden>
                      {String(row.index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h2>
                        {row.title || 'Untitled'}
                        {row.badge && <span className='tag'>{row.badge}</span>}
                        {row.featured && <span className='tag hot'>Featured</span>}
                      </h2>
                      <p className='item-meta'>{row.meta}</p>
                      <p className='item-desc'>{row.desc}</p>
                    </div>
                    <div className='item-actions'>
                      <button
                        type='button'
                        className='icon-btn'
                        title='Edit'
                        aria-label={`Edit ${row.title}`}
                        onClick={() => openEdit(row.index)}
                      >
                        <Pencil size={16} aria-hidden />
                      </button>
                      <button
                        type='button'
                        className='icon-btn danger'
                        title='Delete'
                        aria-label={`Delete ${row.title}`}
                        onClick={() => setDeleting(row.index)}
                      >
                        <Trash2 size={16} aria-hidden />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ))}

          {tab === 'contact' && (
            <form
              className='form-card'
              onSubmit={(e) => {
                e.preventDefault();
                saveContact();
              }}
            >
              {([
                { key: 'email', label: 'Email', type: 'email', placeholder: 'you@email.com' },
                { key: 'linkedinUrl', label: 'LinkedIn URL', type: 'url', placeholder: 'https://linkedin.com/in/username' },
                { key: 'githubUrl', label: 'GitHub URL', type: 'url', placeholder: 'https://github.com/username' },
              ] as const).map((f) => (
                <div key={f.key} className='field'>
                  <label htmlFor={f.key}>{f.label}</label>
                  <input
                    id={f.key}
                    type={f.type}
                    className='input'
                    value={contact[f.key]}
                    placeholder={f.placeholder}
                    onChange={(e) => setContact((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  />
                </div>
              ))}
              <button type='submit' className='btn btn-solid' disabled={pending}>
                {pending ? 'Saving…' : 'Save contact details'}
              </button>
            </form>
          )}

          {tab === 'resume' && <ResumeUploader hasCustom={hasResume} />}
        </div>
      </main>

      {toast && (
        <p className={toast.ok ? 'note toast' : 'note error toast'} role='status'>
          {toast.ok ? <Check size={16} aria-hidden /> : <AlertCircle size={16} aria-hidden />}
          {toast.msg}
        </p>
      )}

      {editing && (
        <Modal className='dlg-drawer' labelledBy='editor-title' onClose={() => setEditing(null)}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                closeDialog(e);
                saveEdit();
              }}
            >
              <div className='sheet-title'>
                <h2 id='editor-title'>
                  {editing.index == null ? 'Add' : 'Edit'}{' '}
                  {editing.kind === 'experience' ? 'role' : 'project'}
                </h2>
                <button type='button' className='icon-btn' aria-label='Close' onClick={closeDialog}>
                  <X size={16} aria-hidden />
                </button>
              </div>
              <div className='sheet-body'>
                {formFields().map((f) => (
                  <div key={f.key} className='field'>
                    <label htmlFor={`f-${f.key}`}>{f.label}</label>
                    {f.multiline ? (
                      <textarea
                        id={`f-${f.key}`}
                        className='input'
                        rows={4}
                        value={f.value}
                        placeholder={f.placeholder}
                        onChange={(e) => setField(f.key, e.target.value)}
                      />
                    ) : (
                      <input
                        id={`f-${f.key}`}
                        className='input'
                        value={f.value}
                        placeholder={f.placeholder}
                        required={f.key === 'role' || f.key === 'title'}
                        onChange={(e) => setField(f.key, e.target.value)}
                      />
                    )}
                    {f.hint && <small>{f.hint}</small>}
                  </div>
                ))}
              </div>
              <div className='dlg-actions'>
                <button type='button' className='btn' onClick={closeDialog}>
                  Cancel
                </button>
                <button type='submit' className='btn btn-solid'>
                  Save changes
                </button>
              </div>
            </form>
        </Modal>
      )}

      {deleting !== null && (
        <Modal className='dlg-center' labelledBy='delete-title' onClose={() => setDeleting(null)}>
            <div className='sheet-body'>
              <h2 id='delete-title'>Delete this {noun}?</h2>
              <p>
                &quot;{rows.find((r) => r.index === deleting)?.title}&quot; is removed from the live
                site right away. This cannot be undone.
              </p>
              <div className='dlg-actions'>
                <button type='button' className='btn' onClick={closeDialog}>
                  Cancel
                </button>
                <button
                  type='button'
                  className='btn btn-danger'
                  onClick={(e) => {
                    const index = deleting;
                    closeDialog(e);
                    del(index);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
        </Modal>
      )}

      {confirmLogout && (
        <Modal className='dlg-center' labelledBy='logout-title' onClose={() => setConfirmLogout(false)}>
            <form action={logout} className='sheet-body'>
              <h2 id='logout-title'>Sign out?</h2>
              <p>You&apos;ll need your password to sign back into the admin console.</p>
              <div className='dlg-actions'>
                <button type='button' className='btn' onClick={closeDialog}>
                  Cancel
                </button>
                <button type='submit' className='btn btn-danger'>
                  Sign out
                </button>
              </div>
            </form>
        </Modal>
      )}
    </div>
  );
}
