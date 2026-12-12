export const production = 'https://www.aristurtle.gr';
export const isPreview = (site: URL | undefined) =>
  site?.origin !== production || import.meta.env.BASE_URL !== '/';

export function canonicalUrl(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const relative = path.slice(base.length).replace(/^\/+|\/+$/g, '');
  return production + '/' + (relative ? relative + '/' : '');
}
