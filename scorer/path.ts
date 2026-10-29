// The two path helpers the scorer needs, so it runs with no dependencies to
// download.

export function resolve(path: string): string {
  if (path.startsWith('/')) return path;
  const parts = `${Deno.cwd()}/${path}`.split('/');
  const out: string[] = [];
  for (const p of parts) {
    if (p === '..') out.pop();
    else if (p && p !== '.') out.push(p);
  }
  return `/${out.join('/')}`;
}

export const toFileUrl = (absolute: string): URL =>
  new URL(`file://${absolute.split('/').map(encodeURIComponent).join('/')}`);
