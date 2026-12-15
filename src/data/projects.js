import raw from './projects.json';

// Index numbers come from the order in projects.json (01, 02, ...).
export const projects = raw.map((p, i) => ({
  ...p,
  index: String(i + 1).padStart(2, '0'),
  links: (p.links || []).filter((l) => l.url),
}));

export const getProject = (slug) => projects.find((p) => p.slug === slug);
