'use strict';
// Minimal zero-dependency SMTP mailer (implicit TLS on 465, STARTTLS on 587, or plain for local testing).
const net = require('net');
const tls = require('tls');
const https = require('https');
const http = require('http');

const cfg = () => ({
  host: process.env.SMTP_HOST, port: parseInt(process.env.SMTP_PORT || '465', 10),
  user: process.env.SMTP_USER, pass: process.env.SMTP_PASS,
  from: process.env.MAIL_FROM || process.env.SMTP_USER,
  to: process.env.NOTIFY_TO || process.env.SMTP_USER,
  secure: (process.env.SMTP_SECURE || '').toLowerCase()   // '' = auto, 'none' = plain (testing only)
});
const resendOn = () => !!process.env.RESEND_API_KEY;
const enabled = () => { if (resendOn()) return true; const c = cfg(); return !!(c.host && c.user && c.pass && c.to); };

// HTTPS email API (Resend) - works on hosts that block SMTP ports, such as Render's free plan
function resendSend({ to, replyTo, subject, text }) {
  return new Promise((resolve, reject) => {
    const url = new URL(process.env.RESEND_URL || 'https://api.resend.com/emails');
    const payload = JSON.stringify({ from: process.env.MAIL_FROM || 'Mivora Website <onboarding@resend.dev>', to, subject, text, ...(replyTo ? { reply_to: replyTo } : {}) });
    const lib = url.protocol === 'http:' ? http : https;
    const req = lib.request(url, { method: 'POST', timeout: 20000, headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) } }, res => {
      let b = ''; res.on('data', d => b += d); res.on('end', () => res.statusCode < 300 ? resolve() : reject(new Error('Resend ' + res.statusCode + ': ' + b.slice(0, 200))));
    });
    req.on('timeout', () => req.destroy(new Error('Resend timeout'))); req.on('error', reject); req.end(payload);
  });
}
const clean = s => String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').trim();
const b64 = s => Buffer.from(s, 'utf8').toString('base64');
const subj = s => '=?UTF-8?B?' + b64(clean(s)) + '?=';
const addr = s => (String(s).match(/<([^>]+)>/) || [null, String(s)])[1].trim();

function smtpSend(c, message, rcpt) {
  return new Promise((resolve, reject) => {
    let sock, buf = '', waiting = null, done = false;
    const fail = e => { if (!done) { done = true; try { sock && sock.destroy(); } catch {} reject(e); } };
    const timer = setTimeout(() => fail(new Error('SMTP timeout')), 20000);
    const attach = s => {
      sock = s; s.setEncoding('utf8');
      s.on('data', d => {
        buf += d; let m;
        while ((m = buf.match(/^(?:\d{3}-.*\r?\n)*\d{3} .*\r?\n/))) {
          const block = m[0]; buf = buf.slice(block.length);
          if (waiting) { const w = waiting; waiting = null; w(block); }
        }
      });
      s.on('error', fail); s.on('close', () => { if (!done && waiting) fail(new Error('SMTP connection closed')); });
    };
    const read = () => new Promise(r => { waiting = r; });
    const cmd = async (line, ok) => {
      if (line !== null) sock.write(line + '\r\n');
      const r = await read(); const code = parseInt(r.slice(0, 3), 10);
      if (!ok.includes(code)) throw new Error('SMTP ' + code + ' after "' + (line || 'connect').slice(0, 20) + '": ' + r.trim().slice(0, 120));
      return r;
    };
    (async () => {
      const implicit = c.secure !== 'none' && (c.port === 465 || c.secure === 'ssl');
      await new Promise((res, rej) => {
        const s = implicit ? tls.connect({ host: c.host, port: c.port, servername: c.host }, res) : net.connect({ host: c.host, port: c.port }, res);
        attach(s); s.once('error', rej);
      });
      await cmd(null, [220]);
      let ehlo = await cmd('EHLO mivora.local', [250]);
      if (!implicit && c.secure !== 'none' && /STARTTLS/i.test(ehlo)) {
        await cmd('STARTTLS', [220]);
        const raw = sock; buf = '';
        await new Promise((res, rej) => { const t = tls.connect({ socket: raw, servername: c.host }, res); t.once('error', rej); attach(t); });
        ehlo = await cmd('EHLO mivora.local', [250]);
      }
      if (c.user && c.secure !== 'none') {
        await cmd('AUTH LOGIN', [334]); await cmd(b64(c.user), [334]); await cmd(b64(c.pass), [235]);
      }
      await cmd('MAIL FROM:<' + addr(c.from) + '>', [250]);
      for (const r of rcpt) await cmd('RCPT TO:<' + addr(r) + '>', [250, 251]);
      await cmd('DATA', [354]);
      await cmd(message.replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..') + '\r\n.', [250]);
      try { sock.write('QUIT\r\n'); } catch {}
      done = true; clearTimeout(timer); sock.end(); resolve();
    })().catch(e => { clearTimeout(timer); fail(e); });
  });
}

function build(c, { to, replyTo, subject, text }) {
  const body = b64(text).replace(/(.{76})/g, '$1\n');
  return [
    'From: Mivora Website <' + addr(c.from) + '>', 'To: ' + to.map(clean).join(', '),
    replyTo ? 'Reply-To: ' + clean(replyTo) : null, 'Subject: ' + subj(subject),
    'Date: ' + new Date().toUTCString(), 'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '', body
  ].filter(x => x !== null).join('\n');
}

const pretty = k => k.replace(/([A-Z])/g, ' $1').replace(/^./, x => x.toUpperCase());
async function notify(rec) {
  if (!enabled()) return false;
  const c = cfg(); const d = rec.data || {}; if (resendOn() && !c.to) throw new Error('Set NOTIFY_TO to your email address');
  const lines = Object.entries(d).map(([k, v]) => pretty(k) + ': ' + (typeof v === 'object' ? Object.entries(v).map(([a, b]) => a + ' x ' + b).join(', ') : v));
  const who = d.name || d.email || '';
  const text = ['New ' + rec.label + ' received on the Mivora website', '', 'Reference: ' + rec.id, 'Received: ' + new Date(rec.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' (IST)', '', ...lines, '', 'Reply to this email to answer the visitor directly' + (d.email ? '' : ' (no email was given, so use the phone number above)') + '.', 'View all submissions at /admin on your website.'].join('\n');
  const subject = '[Mivora] New ' + rec.label + (who ? ' from ' + who : '');
  if (resendOn()) { await resendSend({ to: c.to.split(',').map(x => x.trim()), replyTo: d.email, subject, text }); return true; }
  await smtpSend(c, build(c, { to: [c.to], replyTo: d.email, subject, text }), c.to.split(',').map(s => s.trim()));
  return true;
}
module.exports = { notify, enabled };
