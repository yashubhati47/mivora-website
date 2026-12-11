// Generates static HTML pages into /public from src/pages*.js
const fs = require('fs'); const path = require('path');
const L = require('./src/lib');
const pages = [...require('./src/pages1'), ...require('./src/pages2')];
const out = path.join(__dirname, 'public'); fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(path.join(out, 'img'), { recursive: true });
const esc = s => s.replace(/&(?!amp;|#)/g, '&amp;');
for (const p of pages) {
  fs.writeFileSync(path.join(out, p.file), L.layout({ file: p.file, title: esc(p.title), desc: p.desc.replace(/"/g, '&quot;'), body: p.body, bodyClass: p.bodyClass, noindex: p.noindex }));
}
fs.writeFileSync(path.join(out, 'img/favicon.svg'), L.logo(64).replace('<svg class="logo-svg"', '<svg xmlns="http://www.w3.org/2000/svg"'));
const base = 'http://mivorafoodbeverages.com/';
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p => !p.noindex).map(p => `<url><loc>${base}${p.file === 'index.html' ? '' : p.file}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nDisallow: /admin.html\nDisallow: /api/\nSitemap: ${base}sitemap.xml\n`);
console.log(`Built ${pages.length} pages → public/`);
