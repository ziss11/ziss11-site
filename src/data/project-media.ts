/**
 * Optional per-project extras, keyed by the exact project title from the CMS.
 * Add `image` (a file in /public) to replace the abstract placeholder plate,
 * and `role` to show your role on the card. Nothing is shown until you add it.
 */
export interface ProjectMedia {
  image?: { src: string; alt: string };
  role?: string;
}

export const PROJECT_MEDIA: Record<string, ProjectMedia> = {
  // 'Omnisource': { image: { src: '/projects/omnisource.png', alt: 'Omnisource dashboard' }, role: '' },
};

export type PlateKind = 'layers' | 'sync' | 'gateway' | 'feed' | 'blank';

/** Which abstract drawing a featured project gets while it has no screenshot. */
export function plateFor(title: string): PlateKind {
  const t = title.toLowerCase();
  if (t.includes('siap')) return 'layers';
  if (t.includes('omnisource')) return 'sync';
  if (t.includes('baharkam')) return 'gateway';
  if (t.includes('humas')) return 'feed';
  return 'blank';
}
