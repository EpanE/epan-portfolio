// Generates a sanitized CV PDF (public/cv.pdf) from src/data/content.ts.
// No phone number, street address, city or referee details are included.
// Usage: node scripts/build-cv.mjs   (needs Microsoft Edge or Chrome installed)
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  profile, experience, projects, skills, certifications, education, leadership,
} from '../src/data/content.ts';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ul = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(profile.name)} - CV</title>
<style>
@page { size: A4; margin: 14mm; }
body { font: 10pt/1.4 Arial, Helvetica, sans-serif; color: #111; }
h1 { font-size: 20pt; margin: 0; } h2 { font-size: 11pt; border-bottom: 1px solid #888; margin: 12pt 0 4pt; text-transform: uppercase; }
h3 { font-size: 10pt; margin: 6pt 0 0; } p { margin: 2pt 0; } ul { margin: 2pt 0 4pt; padding-left: 14pt; } li { margin: 0; }
.row { display: flex; justify-content: space-between; } .m { color: #444; }
</style></head><body>
<h1>${esc(profile.name)}</h1>
<p>${esc(profile.title)} | ${esc(profile.location)} | ${esc(profile.email)} | ${esc(profile.linkedin.replace('https://www.', ''))}</p>
<h2>Career objective</h2><p>${esc(profile.summary)} ${esc(profile.about)}</p>
<h2>Experience</h2>
${experience.map((j) => `<h3 class="row"><span>${esc(j.role)} - ${esc(j.org)}</span><span class="m">${esc(j.dates)}</span></h3>${ul(j.bullets)}<p class="m">Tech: ${esc(j.tech.join(', '))}</p>`).join('')}
<h2>Projects</h2>
${projects.map((p) => `<h3>${esc(p.title)} <span class="m">(${esc(p.meta)})</span></h3>${ul(p.details)}`).join('')}
<h2>Skills</h2>
${skills.map((s) => `<p><b>${esc(s.group)}:</b> ${esc(s.items)}</p>`).join('')}
<h2>Certifications</h2>${ul(certifications)}
<h2>Education</h2>
${education.map((e) => `<h3 class="row"><span>${esc(e.title)}</span><span class="m">${esc(e.dates)}</span></h3><p>${esc(e.org)}${e.note ? ' - ' + esc(e.note) : ''}</p>`).join('')}
<h2>Leadership and volunteering</h2>
${leadership.map((l) => `<h3 class="row"><span>${esc(l.role)}, ${esc(l.org)}</span><span class="m">${esc(l.dates)}</span></h3>${ul(l.bullets)}`).join('')}
<h2>References</h2><p>Available on request.</p>
</body></html>`;

const dir = join(tmpdir(), 'cv-build');
mkdirSync(dir, { recursive: true });
const htmlPath = join(dir, 'cv.html');
writeFileSync(htmlPath, html, 'utf8');

const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const browser = browsers.find(existsSync);
if (!browser) throw new Error('Edge/Chrome not found');

const out = resolve('public/cv.pdf');
execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
  `--print-to-pdf=${out}`, pathToFileURL(htmlPath).href,
], { stdio: 'inherit' });
console.log('wrote', out);
