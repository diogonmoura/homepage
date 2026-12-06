import type { APIRoute } from 'astro';
import { home, now, work, roles, builds, projects, deepDives, statusLabel, notebook, months, entryType, about, LINKEDIN, routes } from '../data/site';

// Full plain text version of the site for language models.
// Generated from src/data/site.ts at build time, so it never drifts from the pages.
const site = 'https://diogonmoura.com';

export const GET: APIRoute = () => {
  const o: string[] = [];
  const h = home.en, w = work.en, a = about.en;
  o.push('# Diogo N. Moura', '', `> ${h.lede}`, '', h.h1, '');
  o.push(`Website: ${site}/ (Portuguese: ${site}${routes.home.pt})`, `LinkedIn: ${LINKEDIN}`, '');

  o.push('## Now', '');
  for (const n of now.en) o.push(`- ${n.k}: ${n.v}. ${n.d}`);
  o.push('');

  o.push(`## Work (${site}${routes.work.en})`, '', w.h1, '', w.lede, '');
  for (const r of roles) o.push(`- ${r.org} (${r.when.en}): ${r.role.en}.${r.en ? ' ' + r.en : ''}`);
  o.push('');

  o.push(`## Builds (${site}${routes.builds.en})`, '', builds.en.h1, '', builds.en.lede, '');
  for (const p of projects) o.push(`- ${p.en[0]} (${statusLabel[p.status as keyof typeof statusLabel].en}, built with ${p.tech}): ${p.en[1]}${'url' in p && p.url ? ` Link: ${p.url}` : ''}`);
  for (const [name, d] of Object.entries(deepDives)) {
    o.push('', `### Deep dive: ${name}`, `Problem: ${d.en.problem}`, 'What it does:', ...d.en.does.map((x) => `- ${x}`), `How it works: ${d.en.how}`, `What I learned: ${d.en.learned}`);
  }
  o.push('');

  o.push(`## Notebook (${site}${routes.notebook.en})`, '', notebook.en.lede, '');
  for (const m of months) {
    o.push(`### ${m.en}`, '');
    for (const e of m.entries) o.push(`- ${entryType[e.type as keyof typeof entryType].en}: ${e.en[0]}. ${e.en[1]}`);
    o.push('');
  }

  o.push(`## About (${site}${routes.about.en})`, '', a.h1, '');
  for (const p of a.body) o.push(p, '');
  for (const c of a.cols) {
    o.push(`### ${c.h}`, '');
    for (const l of c.l) o.push(`- ${l}`);
    o.push('');
  }

  return new Response(o.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
