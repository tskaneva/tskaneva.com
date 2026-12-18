import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../dist/', import.meta.url);
const site = 'https://tskaneva.com';
const pages = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name === 'index.html') pages.push(path);
  }
}

walk(root.pathname);
if (pages.length === 0) throw new Error('No generated pages to verify');

// Source files behind each section, used for <lastmod> (last git commit touching them).
const sectionSources = {
  '': ['src/content/pages', 'src/data/publications-en.yaml', 'src/data/publications-bg.yaml', 'src/components/pages/HomePage.astro'],
  'research/': ['src/content/projects', 'src/content/laboratories', 'src/data/research-areas-en.yaml', 'src/data/research-areas-bg.yaml', 'src/components/pages/ResearchPage.astro'],
  'publications/': ['src/data/publications-en.yaml', 'src/data/publications-bg.yaml', 'src/components/pages/PublicationsPage.astro'],
  'teaching/': ['src/content/teaching', 'src/data/students-en.yaml', 'src/data/students-bg.yaml', 'src/components/pages/TeachingPage.astro'],
  'contact/': ['src/components/pages/ContactPage.astro', 'src/config/site.ts'],
};

function lastModified(section) {
  const sources = sectionSources[section];
  if (!sources) return undefined;
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...sources], {
      cwd: new URL('..', import.meta.url).pathname,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
  } catch {
    return undefined; // No git history (e.g. shallow CI checkout): omit <lastmod>.
  }
}

const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const entries = [];
for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  const route = relative(root.pathname, path).replace(/index\.html$/, '');
  const expected = new URL(route, `${site}/`).toString();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/i)?.[1];
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/i)?.[1];
  if (canonical !== expected || ogUrl !== expected) {
    throw new Error(`Incorrect canonical or Open Graph URL for /${route} (canonical: ${canonical}, expected: ${expected})`);
  }
  if (!expected.endsWith('/')) throw new Error(`Canonical URL must end with a slash: ${expected}`);
  if (!ogImage || !ogImage.startsWith(site)) throw new Error(`Missing local Open Graph image for /${route}`);
  const imagePath = join(root.pathname, new URL(ogImage).pathname);
  if (!existsSync(imagePath)) throw new Error(`Open Graph image does not exist: ${ogImage}`);

  // Every internal link must use the trailing-slash form, otherwise Cloudflare answers with a redirect.
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/gi)) {
    if (!href.endsWith('/') && !/\.[a-z0-9]+$/i.test(href)) {
      throw new Error(`Internal link without trailing slash on /${route}: ${href}`);
    }
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    JSON.parse(json);
  }

  const section = route.replace(/^bg\//, '').replace(/^bg$/, '');
  entries.push({ url: expected, section, lastmod: lastModified(section) });
}

for (const icon of ['favicon.ico', 'apple-touch-icon.png']) {
  if (!existsSync(join(root.pathname, icon))) throw new Error(`Missing ${icon}`);
}

const known = new Set(entries.map((entry) => entry.url));
const localized = (locale, section) => new URL(`${locale === 'bg' ? 'bg/' : ''}${section}`, `${site}/`).toString();

entries.sort((a, b) => a.url.localeCompare(b.url));
const urlXml = entries.map(({ url, section, lastmod }) => {
  const alternates = [['en', localized('en', section)], ['bg', localized('bg', section)], ['x-default', localized('en', section)]]
    .filter(([, href]) => known.has(href));
  return [
    '  <url>',
    `    <loc>${escapeXml(url)}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    ...(alternates.length === 3
      ? alternates.map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(href)}"/>`)
      : []),
    '  </url>',
  ].join('\n');
});

writeFileSync(join(root.pathname, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlXml.join('\n')}\n</urlset>\n`);
const robots = readFileSync(join(root.pathname, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${site}/sitemap.xml`)) throw new Error('robots.txt does not reference sitemap.xml');
console.log(`Verified canonical URLs, internal links, JSON-LD, Open Graph images, icons and robots.txt for ${pages.length} pages; generated sitemap.xml.`);

// security.txt (RFC 9116) must not expire; warn a month ahead so it gets renewed.
const securityTxtPath = join(root.pathname, '.well-known', 'security.txt');
if (existsSync(securityTxtPath)) {
  const expires = new Date(readFileSync(securityTxtPath, 'utf8').match(/^Expires:\s*(\S+)/m)?.[1] ?? '');
  if (Number.isNaN(expires.getTime())) throw new Error('security.txt has no valid Expires field');
  const daysLeft = Math.floor((expires.getTime() - Date.now()) / 86_400_000);
  if (daysLeft < 30) console.warn(`WARNING: .well-known/security.txt expires in ${daysLeft} days; update the Expires date.`);
}
