import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Give directly requested pages their own metadata before JavaScript loads.
// Their content is rendered by the same React app as the homepage.
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const pages = [
  { path: 'projects', title: 'Projects | Indra Suthar', description: 'Explore Indra Suthar’s full-stack applications, developer tools, and generative AI projects. View live demos, source code, and technologies.', type: 'CollectionPage' },
  { path: 'contact', title: 'Contact | Indra Suthar', description: 'Get in touch with Indra Suthar about software engineering, full-stack development, and AI projects. Find email, LinkedIn, and contact details.', type: 'ContactPage' },
];
for (const page of pages) {
  const url = `https://indrasuthar.tech/${page.path}`;
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(page.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(page.title)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${escape(page.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(page.description)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${escape(page.description)}`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': page.type, name: page.title, url, about: { '@id': 'https://indrasuthar.tech/#person' } })}</script>`);
  const directory = new URL(`../dist/${page.path}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}
console.log('Created /projects and /contact HTML entries with page-specific metadata.');
