'use strict';
/**
 * Mivora Food & Beverages - zero-dependency Node.js backend.
 *  - serves the static site from /public (clean URLs, gzip, security headers)
 *  - JSON APIs: /api/company /api/products /api/financials /api/health
 *  - form endpoint: POST /api/forms/:type  (validated, rate limited, honeypot)
 *  - admin APIs (token protected): list / update status / delete / CSV export / stats
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const data = require('./src/data');
const mailer = require('./src/mailer');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'submissions.json');
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'mivora-admin-2026';
if (!process.env.ADMIN_TOKEN) console.warn('[warn] ADMIN_TOKEN not set - using the default token. Set ADMIN_TOKEN before going live.');

fs.mkdirSync(DATA_DIR, { recursive: true });
let db = [];
try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch { db = []; }
let writing = Promise.resolve();
function persist() {
  writing = writing.then(() => new Promise(res => {
    const tmp = DB_FILE + '.tmp';
    fs.writeFile(tmp, JSON.stringify(db, null, 2), err => err ? res() : fs.rename(tmp, DB_FILE, () => res()));
  }));
  return writing;
}

/* ---------------- form schemas ---------------- */
// rule syntax: req | email | phone | int | min:n | max:n | in:a,b,c | date | bool
const SCHEMAS = {
  contact: { label: 'Contact Enquiry', fields: { name: 'req|max:80', email: 'req|email', phone: 'phone', subject: 'req|max:120', message: 'req|max:2000' } },
  quote: { label: 'Bulk Order / Quote', fields: { name: 'req|max:80', company: 'max:120', email: 'req|email', phone: 'req|phone', customerType: 'req|in:Retail Outlet,Hotel / Restaurant,Corporate Office,Event / Wedding,Institution / School / Hospital,Distributor,Other', city: 'req|max:80', deliveryDate: 'date', message: 'max:2000' }, items: ['250', '500', '1000', '2000', '20000'] },
  distributor: { label: 'Distributor Application', fields: { name: 'req|max:80', firm: 'req|max:120', email: 'req|email', phone: 'req|phone', city: 'req|max:80', district: 'req|max:80', experience: 'req|in:New to the trade,1-3 years,3-5 years,5+ years', storage: 'max:40', vehicles: 'max:40', message: 'max:2000' } },
  jar: { label: '20 L Jar Subscription', fields: { name: 'req|max:80', phone: 'req|phone', email: 'email', address: 'req|max:300', city: 'req|max:80', jars: 'req|int|min:1|max:500', plan: 'req|in:Daily,Alternate days,Weekly,Monthly', startDate: 'date', consent: 'req|bool' } },
  career: { label: 'Career Application', fields: { name: 'req|max:80', email: 'req|email', phone: 'req|phone', position: 'req|in:Plant Operator,QC Chemist / Microbiologist,Machine Technician,Packaging Line Staff,Store & Dispatch,Sales Executive,Accounts & Admin,Driver / Delivery,Other', experience: 'req|in:Fresher,1-3 years,3-5 years,5+ years', education: 'max:120', resume: 'max:300', message: 'max:2000' } },
  feedback: { label: 'Feedback', fields: { name: 'max:80', email: 'email', rating: 'req|int|min:1|max:5', category: 'req|in:Product Quality,Taste,Packaging,Delivery,Service,Suggestion,Complaint', message: 'req|max:2000' } },
  visit: { label: 'Plant Visit Booking', fields: { name: 'req|max:80', organisation: 'max:120', email: 'req|email', phone: 'req|phone', visitDate: 'req|date', people: 'req|int|min:1|max:60', purpose: 'req|in:Buyer / Distributor,Bank / Auditor,Student / Educational,Inspection / Compliance,Other', message: 'max:1000' } },
  newsletter: { label: 'Newsletter', fields: { email: 'req|email' } }
};

function check(v, rule) {
  const rules = rule.split('|'); const req = rules.includes('req');
  const empty = v === undefined || v === null || String(v).trim() === '';
  if (empty) return req ? 'This field is required' : null;
  const s = String(v).trim();
  for (const r of rules) {
    if (r === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return 'Enter a valid email address';
    if (r === 'phone' && !/^\+?[0-9][0-9\s-]{8,14}$/.test(s)) return 'Enter a valid phone number';
    if (r === 'int' && !/^-?\d+$/.test(s)) return 'Enter a whole number';
    if (r === 'date' && (isNaN(Date.parse(s)) || !/^\d{4}-\d{2}-\d{2}$/.test(s))) return 'Enter a valid date';
    if (r === 'bool' && !['true', 'on', '1', 'yes'].includes(s.toLowerCase())) return 'Please accept to continue';
    if (r.startsWith('min:') && Number(s) < Number(r.slice(4))) return 'Minimum is ' + r.slice(4);
    if (r.startsWith('max:')) { const m = Number(r.slice(4)); if (rules.includes('int') ? Number(s) > m : s.length > m) return 'Maximum is ' + m; }
    if (r.startsWith('in:') && !r.slice(3).split(',').includes(s)) return 'Please choose a valid option';
  }
  return null;
}
function clean(s) { return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim(); }

function validate(type, body) {
  const sc = SCHEMAS[type]; const errors = {}; const out = {};
  for (const [f, rule] of Object.entries(sc.fields)) {
    const e = check(body[f], rule);
    if (e) errors[f] = e; else if (body[f] !== undefined && String(body[f]).trim() !== '') out[f] = clean(body[f]);
  }
  if (sc.items) {
    const items = {}; let total = 0;
    for (const k of sc.items) {
      const n = parseInt(body.items && body.items[k], 10);
      if (n > 0) { if (n > 100000) errors.items = 'Quantity too large'; items[k] = n; total += n; }
    }
    if (!total) errors.items = 'Add a quantity for at least one size';
    out.items = items;
  }
  return { errors, out };
}

/* ---------------- helpers ---------------- */
const hits = new Map();
function limited(ip, max, windowMs) {
  const now = Date.now(); const arr = (hits.get(ip) || []).filter(t => now - t < windowMs);
  arr.push(now); hits.set(ip, arr); return arr.length > max;
}
setInterval(() => { const n = Date.now(); for (const [k, v] of hits) if (!v.some(t => n - t < 3600e3)) hits.delete(k); }, 600e3).unref();

const SEC = {
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'self'"
};
function send(res, code, body, headers = {}, req) {
  const h = { ...SEC, ...headers };
  const ct = h['Content-Type'] || '';
  if (req && /gzip/.test(req.headers['accept-encoding'] || '') && /text|json|javascript|svg|xml/.test(ct) && Buffer.byteLength(body) > 1024) {
    body = zlib.gzipSync(body); h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding';
  }
  h['Content-Length'] = Buffer.byteLength(body);
  res.writeHead(code, h); res.end(body);
}
const json = (res, code, obj, req) => send(res, code, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, req);
function readBody(req, limit = 50 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(Object.assign(new Error('Payload too large'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString() || '{}')); } catch { reject(Object.assign(new Error('Invalid JSON'), { code: 400 })); } });
    req.on('error', reject);
  });
}
function authed(req) {
  const t = String(req.headers['x-admin-token'] || '');
  const a = Buffer.from(t), b = Buffer.from(ADMIN_TOKEN);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
const csvCell = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';

/* ---------------- API ---------------- */
async function api(req, res, url) {
  const p = url.pathname; const ip = req.socket.remoteAddress || 'x';
  if (p === '/api/health') return json(res, 200, { ok: true, time: new Date().toISOString() }, req);
  if (p === '/api/company') return json(res, 200, data.company, req);
  if (p === '/api/products') return json(res, 200, data.products.map(({ bw, bh, nw, ...x }) => x), req);
  if (p === '/api/financials') return json(res, 200, { years: data.FY, incomeStatement: data.pl.rows, balanceSheet: data.bs.rows, cashFlow: data.cf.rows, ratios: data.ratios, breakEven: data.breakeven, cma: data.cma }, req);

  let m = p.match(/^\/api\/forms\/([a-z]+)$/);
  if (m) {
    if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'Method not allowed' }, req);
    if (!SCHEMAS[m[1]]) return json(res, 404, { ok: false, error: 'Unknown form' }, req);
    if (limited('f' + ip, 15, 3600e3)) return json(res, 429, { ok: false, error: 'Too many submissions. Please try again later.' }, req);
    let body; try { body = await readBody(req); } catch (e) { return json(res, e.code || 400, { ok: false, error: e.message }, req); }
    if (body.website_url) return json(res, 200, { ok: true, id: 'MIV-OK' }, req); // honeypot: silently accept
    const { errors, out } = validate(m[1], body);
    if (Object.keys(errors).length) return json(res, 422, { ok: false, error: 'Please correct the highlighted fields.', errors }, req);
    const id = 'MIV-' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase();
    const rec = { id, type: m[1], label: SCHEMAS[m[1]].label, status: 'new', createdAt: new Date().toISOString(), data: out };
    db.push(rec);
    await persist();
    mailer.notify(rec).then(ok => ok && console.log('[mail] notification sent for', id)).catch(e => console.error('[mail] failed for', id, '-', e.message));
    return json(res, 201, { ok: true, id }, req);
  }

  if (p.startsWith('/api/admin/')) {
    if (limited('a' + ip, 120, 60e3)) return json(res, 429, { ok: false, error: 'Slow down' }, req);
    if (!authed(req)) return json(res, 401, { ok: false, error: 'Unauthorised' }, req);
    if (p === '/api/admin/ping') return json(res, 200, { ok: true }, req);
    if (p === '/api/admin/stats') {
      const byType = {}; let fresh = 0;
      for (const s of db) { byType[s.type] = (byType[s.type] || 0) + 1; if (s.status === 'new') fresh++; }
      return json(res, 200, { total: db.length, new: fresh, byType, labels: Object.fromEntries(Object.entries(SCHEMAS).map(([k, v]) => [k, v.label])) }, req);
    }
    if (p === '/api/admin/submissions') {
      const t = url.searchParams.get('type'); const st = url.searchParams.get('status');
      let list = db.filter(s => (!t || s.type === t) && (!st || s.status === st)).slice().reverse();
      return json(res, 200, { total: list.length, items: list.slice(0, 500) }, req);
    }
    if (p === '/api/admin/export.csv') {
      const t = url.searchParams.get('type'); const list = db.filter(s => !t || s.type === t);
      const keys = [...new Set(list.flatMap(s => Object.keys(s.data)))];
      const lines = [['id', 'type', 'status', 'createdAt', ...keys].map(csvCell).join(',')];
      for (const s of list) lines.push([s.id, s.type, s.status, s.createdAt, ...keys.map(k => typeof s.data[k] === 'object' ? JSON.stringify(s.data[k]) : s.data[k])].map(csvCell).join(','));
      return send(res, 200, lines.join('\n'), { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="mivora-' + (t || 'all') + '.csv"' }, req);
    }
    m = p.match(/^\/api\/admin\/submissions\/([\w-]+)$/);
    if (m) {
      const i = db.findIndex(s => s.id === m[1]);
      if (i < 0) return json(res, 404, { ok: false, error: 'Not found' }, req);
      if (req.method === 'DELETE') { db.splice(i, 1); await persist(); return json(res, 200, { ok: true }, req); }
      if (req.method === 'PATCH') {
        let body; try { body = await readBody(req, 2048); } catch (e) { return json(res, e.code || 400, { ok: false, error: e.message }, req); }
        if (!['new', 'in-progress', 'done'].includes(body.status)) return json(res, 422, { ok: false, error: 'Bad status' }, req);
        db[i].status = body.status; await persist(); return json(res, 200, { ok: true }, req);
      }
    }
  }
  return json(res, 404, { ok: false, error: 'Not found' }, req);
}

/* ---------------- static ---------------- */
function serveStatic(req, res, url) {
  let rel; try { rel = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'Bad request', { 'Content-Type': 'text/plain' }); }
  if (rel.includes('\0')) return send(res, 400, 'Bad request', { 'Content-Type': 'text/plain' });
  if (rel.endsWith('/')) rel += 'index.html';
  let file = path.join(PUBLIC, path.normalize(rel));
  if (!file.startsWith(PUBLIC + path.sep) && file !== PUBLIC) return send(res, 403, 'Forbidden', { 'Content-Type': 'text/plain' });
  if (!path.extname(file)) file += '.html';
  fs.readFile(file, (err, buf) => {
    if (err) {
      return fs.readFile(path.join(PUBLIC, '404.html'), (e2, nf) => send(res, 404, e2 ? 'Not found' : nf, { 'Content-Type': 'text/html; charset=utf-8' }, req));
    }
    const ext = path.extname(file).toLowerCase();
    const cache = ext === '.html' ? 'no-cache' : 'public, max-age=3600';
    send(res, 200, buf, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache }, req);
  });
}

console.log(mailer.enabled() ? '[mail] email notifications ON' : '[mail] email notifications OFF (set SMTP_HOST, SMTP_USER, SMTP_PASS to enable)');
http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', { 'Content-Type': 'text/plain' });
    serveStatic(req, res, url);
  } catch (e) {
    console.error(e); if (!res.headersSent) json(res, 500, { ok: false, error: 'Server error' });
  }
}).listen(PORT, () => console.log(`Mivora website running → http://localhost:${PORT}   (admin: /admin)`));
