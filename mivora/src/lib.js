const D = require('./data');

/* ---------- number formatting ---------- */
const fmt = v => {
  if (typeof v === 'string') return v;
  if (v === 0) return '0.00';
  const s = Math.abs(v).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return v < 0 ? `(${s})` : s;
};

/* ---------- logo (water drop + glass + orange slice, as in the DPR) ---------- */
let lid = 0;
function logo(size = 48) {
  const id = 'lg' + (++lid);
  return `<svg class="logo-svg" width="${size}" height="${size * 1.12}" viewBox="0 0 64 72" role="img" aria-label="Mivora logo">
<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48cae4"/><stop offset="1" stop-color="#0077b6"/></linearGradient>
<linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#90e0ef"/><stop offset="1" stop-color="#00b4d8"/></linearGradient></defs>
<path d="M32 2C32 2 6 30 6 47a26 26 0 0 0 52 0C58 30 32 2 32 2Z" fill="url(#${id})"/>
<path d="M16 38c-3 5-4 8-4 12" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" fill="none"/>
<path d="M21 34h22l-3 27a3 3 0 0 1-3 2.6H27a3 3 0 0 1-3-2.6Z" fill="#fff"/>
<path d="M23.4 44h17.2l-2 16.4a2 2 0 0 1-2 1.8H27.4a2 2 0 0 1-2-1.8Z" fill="url(#${id}w)"/>
<circle cx="43" cy="35" r="7.5" fill="#fb8500"/><circle cx="43" cy="35" r="5.4" fill="#ffb703"/>
<path d="M43 29.6v10.8M37.6 35h10.8M39.2 31.2l7.6 7.6M46.8 31.2l-7.6 7.6" stroke="#fb8500" stroke-width=".9"/>
</svg>`;
}

/* ---------- bottles ---------- */
let bid = 0;
function bottle(p, opts = {}) {
  const id = 'bt' + (++bid); const cx = 80, base = 332;
  const { bw, bh, nw } = p; const top = base - bh; const jar = !!p.jar;
  const nh = jar ? 24 : 20, sh = jar ? 46 : Math.round(bh * 0.2);
  const bl = cx - bw / 2, br = cx + bw / 2, nl = cx - nw / 2, nr = cx + nw / 2;
  const y1 = top + nh, y2 = y1 + sh;
  const d = `M${nl} ${top}L${nl} ${y1}C${nl} ${y1 + sh * .5} ${bl} ${y1 + sh * .45} ${bl} ${y2}L${bl} ${base - 14}Q${bl} ${base} ${bl + 14} ${base}L${br - 14} ${base}Q${br} ${base} ${br} ${base - 14}L${br} ${y2}C${br} ${y1 + sh * .45} ${nr} ${y1 + sh * .5} ${nr} ${y1}L${nr} ${top}Z`;
  const bodyH = base - y2; const ly = y2 + bodyH * .2, lh = bodyH * (jar ? .5 : .46);
  const fs = Math.max(7, Math.min(bw * .17, 17)), fs2 = fs * .9;
  const wv = 'M-80 0q20-9 40 0t40 0' + 't40 0'.repeat(10) + 'V400H-80Z';
  const waterTop = y1 + (jar ? 10 : 4) + (opts.low ? 40 : 0);
  const logoS = Math.max(.28, bw / 190);
  return `<svg class="bottle${opts.float ? ' float' : ''}" viewBox="0 0 160 344" role="img" aria-label="${p.name} ${p.size} ${p.type}" data-key="${p.key}">
<defs><clipPath id="${id}c"><path d="${d}"/></clipPath>
<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#caf0f8"/><stop offset=".5" stop-color="${p.accent}"/><stop offset="1" stop-color="#0077b6"/></linearGradient></defs>
<ellipse cx="${cx + 4}" cy="${base + 6}" rx="${bw * .62}" ry="6" fill="#023e8a" opacity=".16"/>
${jar ? `<path d="M${nl - 1} ${y1 - 2}C${nl - 38} ${y1 - 8} ${nl - 40} ${y1 + 34} ${bl + 12} ${y2 - 2}" fill="none" stroke="#0077b6" stroke-opacity=".55" stroke-width="9" stroke-linecap="round"/><path d="M${nl - 1} ${y1 - 2}C${nl - 38} ${y1 - 8} ${nl - 40} ${y1 + 34} ${bl + 12} ${y2 - 2}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>` : ''}
<path d="${d}" fill="#e8f9ff" fill-opacity=".55"/>
<g clip-path="url(#${id}c)"><g transform="translate(0 ${waterTop})"><path class="wv" d="${wv}" fill="url(#${id}g)" opacity=".95"/><path class="wv wv2" d="${wv}" transform="translate(0 5)" fill="#fff" opacity=".18"/></g>
<rect x="${bl - 2}" y="${ly}" width="${bw + 4}" height="${lh}" fill="#fff" fill-opacity=".94"/>
<rect x="${bl - 2}" y="${ly}" width="${bw + 4}" height="${lh * .1}" fill="${p.cap}"/><rect x="${bl - 2}" y="${ly + lh * .9}" width="${bw + 4}" height="${lh * .1}" fill="${p.accent}"/>
<g transform="translate(${cx - 20 * logoS} ${ly + lh * .14}) scale(${logoS})"><path d="M20 2C20 2 4 19 4 29a16 16 0 0 0 32 0C36 19 20 2 20 2Z" fill="${p.cap}"/><path d="M13 32h14l-2 12H15Z" fill="#fff"/><circle cx="28" cy="25" r="4.5" fill="#fb8500"/></g>
<text x="${cx}" y="${ly + lh * .66}" text-anchor="middle" font-family="Poppins,Segoe UI,sans-serif" font-weight="800" font-size="${fs}" fill="${p.cap}" letter-spacing=".5">MIVORA</text>
<text x="${cx}" y="${ly + lh * .86}" text-anchor="middle" font-family="Poppins,Segoe UI,sans-serif" font-weight="700" font-size="${fs2}" fill="#fb8500">${p.size.toUpperCase()}</text>
</g>
<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2"/>
<rect x="${bl + 9}" y="${y2 + 8}" width="6" height="${bodyH * .6}" rx="3" fill="#fff" opacity=".4"/>
<rect x="${nl - 4}" y="${top + 9}" width="${nw + 8}" height="3.5" rx="1.7" fill="#fff" opacity=".8"/>
<rect x="${nl - 3}" y="${top - 15}" width="${nw + 6}" height="${jar ? 19 : 17}" rx="5" fill="${p.cap}"/><rect x="${nl - 3}" y="${top - 15}" width="${nw + 6}" height="5" rx="2.5" fill="#fff" opacity=".28"/>
</svg>`;
}
const lineup = (opts = {}) => `<div class="lineup">${D.products.map(p => `<a class="lineup-item" href="products.html#p${p.key}">${bottle(p, opts)}<span class="lbl"><b>${p.size}</b>${p.name.replace('Mivora ', '')}</span></a>`).join('')}</div>`;

/* ---------- tables ---------- */
function table(head, rows, opts = {}) {
  const num = i => i > 0 && !opts.textCols?.includes(i);
  const th = head.map((h, i) => `<th${num(i) ? ' class="num"' : ''}>${h}</th>`).join('');
  const tr = rows.map(r => {
    if (!Array.isArray(r) && r.sec) return `<tr class="sec"><td colspan="${head.length}">${r.sec}</td></tr>`;
    let cls = '', cells = r;
    if (!Array.isArray(r)) { const k = Object.keys(r)[0]; cls = k; cells = r[k]; }
    return `<tr class="${cls}">${cells.map((c, i) => `<td${num(i) ? ' class="num' + (typeof c === 'number' && c < 0 ? ' neg' : '') + '"' : ''}>${fmt(c)}</td>`).join('')}</tr>`;
  }).join('');
  return `<div class="table-wrap reveal"><table class="dt"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}
const yearTable = (first, data) => table([first, ...D.FY], data.rows || data);

/* ---------- charts ---------- */
function barChart({ title, labels, series, line, unit = '', height = 300, dec = 1 }) {
  const W = 640, H = height, L = 46, B = 52, T = 34, R = 14;
  const max = Math.max(...series.flatMap(s => s.values), line || 0) * 1.15;
  const gw = (W - L - R) / labels.length; const bw = Math.min(42, (gw - 18) / series.length);
  const y = v => T + (H - T - B) * (1 - v / max);
  let g = ''; for (let i = 0; i <= 4; i++) { const v = max * i / 4; g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="ax">${v >= 100 ? Math.round(v) : v.toFixed(1)}</text>`; }
  let bars = '';
  labels.forEach((lb, i) => {
    const x0 = L + gw * i + (gw - bw * series.length) / 2;
    series.forEach((s, j) => {
      const x = x0 + j * bw, v = s.values[i], yy = y(v);
      bars += `<rect class="cbar" style="--d:${(i * series.length + j) * 70}ms" x="${x}" y="${yy}" width="${bw - 3}" height="${H - B - yy}" rx="5" fill="${s.color}"><title>${s.name}: ${v}${unit}</title></rect><text x="${x + (bw - 3) / 2}" y="${yy - 6}" text-anchor="middle" class="val">${v.toFixed(dec)}${unit}</text>`;
    });
    bars += `<text x="${L + gw * i + gw / 2}" y="${H - B + 20}" text-anchor="middle" class="ax">${lb}</text>`;
  });
  const ln = line ? `<line x1="${L}" x2="${W - R}" y1="${y(line)}" y2="${y(line)}" stroke="#e63946" stroke-dasharray="6 5" stroke-width="1.6"/><text x="${W - R}" y="${y(line) - 6}" text-anchor="end" class="ax" fill="#e63946">Benchmark ${line}x</text>` : '';
  const lg = series.length > 1 || series[0].name ? `<div class="legend">${series.map(s => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>` : '';
  return `<figure class="chart reveal"><figcaption>${title}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}">${g}${bars}${ln}</svg>${lg}</figure>`;
}
function donut({ title, center, sub, slices }) {
  const R = 70, C = 2 * Math.PI * R; let off = 0;
  const arcs = slices.map((s, i) => { const len = C * s.pct / 100; const el = `<circle class="arc" style="--d:${i * 120}ms" r="${R}" cx="100" cy="100" fill="none" stroke="${s.color}" stroke-width="30" stroke-dasharray="${len - 2} ${C - len + 2}" stroke-dashoffset="${-off}" transform="rotate(-90 100 100)"><title>${s.label}: ${s.pct}%</title></circle>`; off += len; return el; }).join('');
  return `<figure class="chart donut reveal"><figcaption>${title}</figcaption><div class="donut-row"><svg viewBox="0 0 200 200" role="img" aria-label="${title}">${arcs}<text x="100" y="98" text-anchor="middle" class="dc">${center}</text><text x="100" y="116" text-anchor="middle" class="ds">${sub}</text></svg>
<ul class="legend v">${slices.map(s => `<li><i style="background:${s.color}"></i>${s.label} <b>${s.pct}%</b></li>`).join('')}</ul></div></figure>`;
}

/* ---------- navigation / layout ---------- */
const NAV = [
  ['Home', 'index.html'], ['About', 'about.html'], ['Products', 'products.html'], ['Process', 'process.html'], ['Plant', 'infrastructure.html'],
  ['Finance', null, [['Project Cost & Funding', 'project-cost.html'], ['Financial Projections', 'financials.html'], ['Balance Sheet & Cash Flow', 'balance-sheet.html'], ['Debt, DSCR & Break-Even', 'debt-dscr.html'], ['CMA & Bank Norms', 'cma.html']]],
  ['Quality', 'quality.html'],
  ['Connect', null, [['Request a Quote', 'order.html'], ['Become a Distributor', 'distributor.html'], ['20 L Jar Subscription', 'jar-subscription.html'], ['Careers', 'careers.html'], ['Book a Plant Visit', 'plant-visit.html'], ['Feedback', 'feedback.html']]]
];
function header(cur) {
  const items = NAV.map(([t, h, sub]) => {
    if (!sub) return `<li><a href="${h}"${cur === h ? ' class="active" aria-current="page"' : ''}>${t}</a></li>`;
    const on = sub.some(s => s[1] === cur);
    return `<li class="has-sub"><button class="sub-btn${on ? ' active' : ''}" aria-expanded="false">${t}<svg width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg></button><ul class="sub">${sub.map(([st, sh]) => `<li><a href="${sh}"${cur === sh ? ' class="active"' : ''}>${st}</a></li>`).join('')}</ul></li>`;
  }).join('');
  return `<header class="site-header" id="top"><div class="wrap bar">
<a class="brand" href="index.html" aria-label="Mivora home">${logo(38)}<span><b>MIVORA</b><small>Food &amp; Beverages</small></span></a>
<nav id="nav" aria-label="Main"><ul>${items}<li class="cta-li"><a class="btn sm" href="contact.html">Contact</a></li></ul></nav>
<button class="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false"><span></span><span></span><span></span></button></div></header>`;
}
const wave = (cls = '') => `<div class="waves ${cls}" aria-hidden="true"><svg viewBox="0 24 150 28" preserveAspectRatio="none"><defs><path id="gw" d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"/></defs><g class="parallax"><use href="#gw" x="48" y="0"/><use href="#gw" x="48" y="3"/><use href="#gw" x="48" y="5"/><use href="#gw" x="48" y="7"/></g></svg></div>`;

function footer() {
  const c = D.company;
  return `<footer class="site-footer">${wave('foot')}<div class="foot-body"><div class="wrap grid">
<div><a class="brand light" href="index.html">${logo(44)}<span><b>MIVORA</b><small>Food &amp; Beverages Pvt. Ltd.</small></span></a><p class="muted">${c.tagline} Packaged drinking water manufactured on an 8,000 LPH automated RO, UV &amp; ozone line in Pali, Rajasthan.</p>
<form class="news" data-form="newsletter" novalidate><label class="sr" for="nl">Email</label><input id="nl" name="email" type="email" placeholder="Your email for updates" autocomplete="email"><input class="hp" type="text" name="website_url" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn sm" type="submit">Subscribe</button><p class="form-msg" role="status"></p></form></div>
<div><h4>Explore</h4><ul><li><a href="about.html">About Mivora</a></li><li><a href="products.html">Products &amp; Bottles</a></li><li><a href="process.html">Our Process</a></li><li><a href="infrastructure.html">Plant &amp; Machinery</a></li><li><a href="quality.html">Quality &amp; Compliance</a></li></ul></div>
<div><h4>Finance</h4><ul><li><a href="project-cost.html">Project Cost &amp; Funding</a></li><li><a href="financials.html">Financial Projections</a></li><li><a href="balance-sheet.html">Balance Sheet &amp; Cash Flow</a></li><li><a href="debt-dscr.html">Debt, DSCR &amp; Break-Even</a></li><li><a href="cma.html">CMA &amp; Bank Norms</a></li></ul></div>
<div><h4>Connect</h4><ul><li><a href="order.html">Request a Quote</a></li><li><a href="distributor.html">Become a Distributor</a></li><li><a href="jar-subscription.html">20 L Jar Subscription</a></li><li><a href="careers.html">Careers</a></li><li><a href="plant-visit.html">Book a Plant Visit</a></li><li><a href="feedback.html">Feedback</a></li><li><a href="contact.html">Contact</a></li></ul></div>
</div><div class="wrap addr"><div><b>Registered Office</b><br>${c.registered}</div><div><b>Plant</b><br>${c.plant}</div><div><b>Email</b><br><a href="mailto:${c.email}">${c.email}</a><br><b>Web</b> ${c.website.replace('http://', '')}</div></div>
<div class="wrap legal"><span>© 2026 ${c.name}. CIN ${c.cin} · Udyam ${c.udyam.split(' ')[0]}</span><span><a href="admin.html">Admin</a></span></div></div></footer>`;
}

function pageHero(kicker, title, sub, crumb) {
  return `<section class="page-hero"><div class="blob b1"></div><div class="blob b2"></div><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> <span>/</span> <span>${crumb || title}</span></nav><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lead">${sub}</p></div>${wave()}</section>`;
}

function layout({ file, title, desc, body, bodyClass = '', noindex }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title} | Mivora Food &amp; Beverages</title><meta name="description" content="${desc}">
<meta name="theme-color" content="#0077b6">${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${title} | Mivora"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Quicksand:wght@500;600;700&display=swap">
<script src="js/boot.js"></script><link rel="stylesheet" href="css/style.css"></head>
<body class="${bodyClass}"><a class="skip" href="#main">Skip to content</a>
<canvas id="bubbles" aria-hidden="true"></canvas>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter></svg>
<div class="tide" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 40c120 40 240 40 360 0s240-40 360 0 240 40 360 0 240-40 360 0v80H0z"/></svg><div class="fill"></div></div>
${header(file)}
<main id="main">${body}</main>
${footer()}
<button class="to-top" aria-label="Back to top"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<script src="js/main.js" defer></script></body></html>`;
}

/* ---------- form helpers ---------- */
const field = (name, label, o = {}) => {
  const req = o.req ? ' required' : ''; const star = o.req ? '<em>*</em>' : '';
  const cls = 'field' + (o.full ? ' full' : '');
  if (o.type === 'select') return `<div class="${cls}"><label for="f-${name}">${label}${star}</label><select id="f-${name}" name="${name}"${req}><option value="">Select…</option>${o.options.map(x => `<option>${x}</option>`).join('')}</select><span class="err"></span></div>`;
  if (o.type === 'textarea') return `<div class="${cls} full"><label for="f-${name}">${label}${star}</label><textarea id="f-${name}" name="${name}" rows="${o.rows || 4}" maxlength="${o.max || 2000}"${req}${o.ph ? ` placeholder="${o.ph}"` : ''}></textarea><span class="err"></span></div>`;
  if (o.type === 'check') return `<div class="field full check"><label><input type="checkbox" name="${name}" value="true"${req}><span>${label}</span></label><span class="err"></span></div>`;
  if (o.type === 'rating') return `<div class="field full"><label>${label}${star}</label><div class="stars" role="radiogroup">${[5, 4, 3, 2, 1].map(n => `<input type="radio" id="s${n}" name="${name}" value="${n}"><label for="s${n}" title="${n} stars">★</label>`).join('')}</div><span class="err"></span></div>`;
  return `<div class="${cls}"><label for="f-${name}">${label}${star}</label><input id="f-${name}" name="${name}" type="${o.type || 'text'}"${req}${o.ph ? ` placeholder="${o.ph}"` : ''}${o.min != null ? ` min="${o.min}"` : ''}${o.max ? ` max="${o.max}"` : ''}${o.auto ? ` autocomplete="${o.auto}"` : ''}><span class="err"></span></div>`;
};
const form = (type, fields, btn = 'Submit') => `<form class="liquid-form" data-form="${type}" novalidate><div class="fgrid">${fields.join('')}</div><input class="hp" type="text" name="website_url" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn lg" type="submit"><span>${btn}</span></button><p class="form-msg" role="status"></p></form>`;

module.exports = { D, fmt, logo, bottle, lineup, table, yearTable, barChart, donut, layout, pageHero, wave, field, form };
