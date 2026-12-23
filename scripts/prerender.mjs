import { SITE_URL } from './site-url.mjs';
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
await build({ entryPoints: ['src/entry-server.tsx'], outfile: 'node_modules/.KHOMAY CLAD-ssr.cjs', bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', define: { __SITE_URL__: JSON.stringify(SITE_URL) }, external: ['react', 'react-dom', 'react-dom/server'], loader: { '.css': 'empty' } });
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try {
  const { render, indexableRoutes, routeAliases, getSeo, getStructuredData, siteUrl } = (await import('../node_modules/.KHOMAY CLAD-ssr.cjs')).default;
  let template = await readFile('dist/index.html', 'utf8');
  template = template.replace(/<title>.*?<\/title>/g, '').replace(/<meta (?:name="description"|property="og:[^"]+")[^>]*>/g, '');
  for (const route of [...indexableRoutes, '/404']) {
    const seo = getSeo(route);
    const head = `<title>${escape(seo.title)}</title><meta name="description" content="${escape(seo.description)}"><meta name="robots" content="${seo.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}"><link rel="canonical" href="${seo.canonical}"><meta property="og:title" content="${escape(seo.title)}"><meta property="og:description" content="${escape(seo.description)}"><meta property="og:url" content="${seo.canonical}"><meta property="og:image" content="${seo.image}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(seo.title)}"><meta name="twitter:description" content="${escape(seo.description)}"><meta name="twitter:image" content="${seo.image}"><script id="site-schema" type="application/ld+json">${JSON.stringify(getStructuredData(route)).replace(/</g, '\\u003c')}</script>`;
    const html = template.replace('</head>', head + '</head>').replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);
    const file = route === '/404' ? 'dist/404.html' : path.join('dist', route, 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  for (const [from, to] of Object.entries(routeAliases)) {
    const file = path.join('dist', from, 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${siteUrl}${to}"><title>Redirecting | KHOMAY CLAD</title></head><body><a href="${to}">Continue to KHOMAY CLAD</a></body></html>`);
  }
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexableRoutes.map(route => `<url><loc>${getSeo(route).canonical}</loc></url>`).join('')}</urlset>`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
  console.log(`Prerendered ${indexableRoutes.length} searchable pages, redirects, sitemap and 404.`);
} finally { /* No preview server is needed for static rendering. */ }

