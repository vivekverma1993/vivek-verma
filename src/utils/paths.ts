/** Join Astro `base` with a site path so username and project Pages both work. */
export function withBase(path = '/'): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\//, '');
  if (!normalizedPath) return normalizedBase;
  return `${normalizedBase}${normalizedPath}`;
}
