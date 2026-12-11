const L = require('./lib');
const { D, table, yearTable, barChart, donut, pageHero, field, form } = L;
const c = D.company;
const P = [];
const add = (file, title, desc, body, extra = {}) => P.push({ file, title, desc, body, ...extra });
const fnav = cur => `<div class="subnav reveal">${[['project-cost.html', 'Project Cost'], ['financials.html', 'Projections'], ['balance-sheet.html', 'Balance Sheet & Cash Flow'], ['debt-dscr.html', 'Debt & DSCR'], ['cma.html', 'CMA']].map(([h, t]) => `<a href="${h}"${h === cur ? ' class="on"' : ''}>${t}</a>`).join('')}</div>`;
const NAVY = '#0b2e4f', AQ = '#0096c7', GR = '#2a9d8f', AM = '#f4a261';
const cta = `<section class="cta-band reveal"><div class="wrap"><div class="cta-box"><div><h2>Questions about the project?</h2><p>Banks, auditors and partners are welcome to visit the plant or request clarifications.</p></div><div class="cta-btns"><a class="btn light" href="plant-visit.html">Book a Plant Visit</a><a class="btn ghost" href="contact.html">Contact Us</a></div></div></div></section>`;

/* ===== PROJECT COST ===== */
add('project-cost.html', 'Project Cost & Means of Finance', 'Total project cost of ₹300 Lacs, cost allocation, means of finance and asset schedule for the Mivora 8,000 LPH plant.', `
${pageHero('Finance', 'Project Cost &amp; Funding', '₹3,00,00,000 (₹300.00 Lacs / ₹3.00 Crore) structured across civil works, water treatment, packaging machinery, utilities, laboratory, pre-operative expenses and working capital margin.', 'Project Cost')}
<section class="section"><div class="wrap">${fnav('project-cost.html')}
<div class="grid4"><div class="glass-card kpi reveal"><span>Total project cost</span><b>₹300 L</b><small>₹3.00 Crore</small></div><div class="glass-card kpi reveal"><span>Fixed capital</span><b>₹265 L</b><small>incl. pre-operative</small></div><div class="glass-card kpi reveal"><span>Working capital margin</span><b>₹35 L</b><small>11.67%</small></div><div class="glass-card kpi reveal"><span>Promoter share</span><b>21.67%</b><small>₹65 Lacs</small></div></div>
<div class="head reveal"><h2>2.1 Project cost allocation</h2></div>
${table(['Sr.', 'Project Cost Component', 'Amount (₹)', '₹ in Lacs', 'Share'], [...D.cost.map((r, i) => [String(i + 1), r[0], r[1], r[2], r[3]]), { tot: ['—', 'TOTAL PROJECT COST', '3,00,00,000', 300, '100.00%'] }], { textCols: [1] })}
<div class="head reveal"><h2>2.2 Means of finance</h2></div>
${table(['Sr.', 'Source of Funds', 'Facility Type', 'Amount (₹)', '₹ in Lacs'], [...D.finance.map((r, i) => [String(i + 1), r[0], r[1], r[2], r[3]]), { tot: ['—', 'TOTAL MEANS OF FINANCE (100.00%)', 'Balanced Structure', '3,00,00,000', 300] }], { textCols: [1, 2] })}
<div class="grid2">
${donut({ title: 'Cost of Project (₹300.00 Lacs)', center: '₹300 L', sub: 'Total Cost', slices: [{ label: 'Plant, RO & Utilities: ₹165L', pct: 55, color: AQ }, { label: 'Building & Site Dev: ₹75L', pct: 25, color: NAVY }, { label: 'Working Capital: ₹35L', pct: 11.7, color: GR }, { label: 'Lab, Furn. & Pre-Op: ₹25L', pct: 8.3, color: AM }] })}
${donut({ title: 'Means of Finance (₹300.00 Lacs)', center: '₹300 L', sub: 'Funding', slices: [{ label: 'Term Loan: ₹200L', pct: 66.67, color: NAVY }, { label: 'Own Equity: ₹65L', pct: 21.67, color: AQ }, { label: 'Cash Credit: ₹35L', pct: 11.67, color: GR }] })}</div>
<p class="center reveal"><a class="btn" href="infrastructure.html">See the machinery schedule</a></p></div></section>${cta}`);

/* ===== FINANCIALS ===== */
add('financials.html', 'Financial Projections FY 2026–2030', 'Projected revenue, EBITDA and PAT, income and expenditure statement, depreciation and administrative expense schedules for Mivora.', `
${pageHero('Finance', 'Financial Projections', 'A five-year model: FY 2026 (Q4) covers implementation and trial runs, followed by four full years of commercial operations from FY 2027 to FY 2030.', 'Financials')}
<section class="section"><div class="wrap">${fnav('financials.html')}
<div class="grid4"><div class="glass-card kpi reveal"><span>FY 2027 revenue</span><b>₹600 L</b><small>EBITDA ₹182.51 L</small></div><div class="glass-card kpi reveal"><span>FY 2030 revenue</span><b>₹1,265 L</b><small>EBITDA ₹324.78 L</small></div><div class="glass-card kpi reveal"><span>FY 2030 PAT</span><b>₹205.22 L</b><small>16.22% net margin</small></div><div class="glass-card kpi reveal"><span>Gross margin FY 2027</span><b>38.92%</b><small>EBITDA margin 30.42%</small></div></div>
${barChart({ title: 'Projected Revenue, EBITDA & Profit After Tax (₹ in Lacs)', labels: ['FY 2027', 'FY 2028', 'FY 2029', 'FY 2030'], series: [{ name: 'Net Revenue', color: NAVY, values: [600, 690, 1150, 1265] }, { name: 'EBITDA', color: AQ, values: [182.5, 198.4, 302.1, 324.8] }, { name: 'Profit After Tax (PAT)', color: GR, values: [88.1, 105.2, 183.6, 205.2] }], height: 340 })}
<div class="head reveal"><h2>3.1 Projected income &amp; expenditure statement <small>(₹ Lacs)</small></h2></div>${yearTable('Particulars', D.pl)}
<div class="head reveal"><h2>3.3 Fixed assets &amp; depreciation schedule <small>(Income Tax WDV, ₹ Lacs)</small></h2></div>
${table(['Asset Block', 'Rate', 'FY26 Net', 'FY27 Dep', 'FY28 Dep', 'FY29 Dep', 'FY30 Dep'], [...D.dep, { tot: D.depTotal }], { textCols: [1] })}
<div class="head reveal"><h2>3.4 Indirect &amp; administrative expenses <small>(₹ Lacs)</small></h2></div>
${table(['Expense Head', ...D.FY], [...D.admin, { tot: D.adminTotal }])}</div></section>${cta}`);

/* ===== BALANCE SHEET & CASH FLOW ===== */
add('balance-sheet.html', 'Balance Sheet, Cash Flow & Ratios', 'Projected balance sheet, cash flow statement and key financial indicators of Mivora Food and Beverages.', `
${pageHero('Finance', 'Balance Sheet &amp; Cash Flow', 'Net worth grows from ₹59.12 Lacs to ₹641.26 Lacs while leverage falls steadily, with TOL/TNW easing from 3.97 to 0.50.', 'Balance Sheet')}
<section class="section"><div class="wrap">${fnav('balance-sheet.html')}
<div class="head reveal"><h2>3.2 Projected balance sheet <small>(₹ Lacs)</small></h2></div>${yearTable('Particulars', D.bs)}
<div class="head reveal"><h2>3.5 Projected cash flow statement <small>(₹ Lacs)</small></h2></div>${yearTable('Particulars', D.cf)}
<div class="head reveal"><h2>3.7 Key financial indicators &amp; liquidity ratios</h2></div>${table(['Financial Ratio / Indicator', ...D.FY], D.ratios)}
${barChart({ title: 'TOL/TNW De-Leveraging vs Current Ratio', labels: ['FY 2027', 'FY 2028', 'FY 2029', 'FY 2030'], series: [{ name: 'TOL / TNW', color: AM, values: [2.15, 1.16, 0.79, 0.5] }, { name: 'Current Ratio', color: AQ, values: [1.48, 1.68, 1.87, 2.07] }], dec: 2 })}</div></section>${cta}`);

/* ===== DEBT & DSCR ===== */
add('debt-dscr.html', 'Debt Service, DSCR & Break-Even', 'Term loan repayment schedule, average DSCR 3.48x, break-even analysis and sensitivity stress test for Mivora.', `
${pageHero('Finance', 'Debt, DSCR &amp; Break-Even', 'A ₹200.00 Lacs term loan at 10.00% p.a. with a 6-month moratorium, 60 monthly instalments, an average DSCR of 3.48x and break-even at 53.44% capacity in FY 2027.', 'Debt & DSCR')}
<section class="section"><div class="wrap">${fnav('debt-dscr.html')}
<div class="grid4"><div class="glass-card kpi reveal"><span>Term loan</span><b>₹200 L</b><small>10.00% p.a. · 60 months</small></div><div class="glass-card kpi reveal"><span>Average DSCR</span><b>3.48x</b><small>Benchmark 1.50x</small></div><div class="glass-card kpi reveal"><span>Moratorium</span><b>6 months</b><small>Interest serviced monthly</small></div><div class="glass-card kpi reveal"><span>Break-even FY 2027</span><b>53.44%</b><small>Falls to 41.91% by FY 2030</small></div></div>
<div class="head reveal"><h2>3.6 Term loan repayment &amp; DSCR <small>(₹ Lacs)</small></h2></div>
${table(D.loan.head, [...D.loan.rows, { tot: ['ANNUAL DSCR (A / B) | AVG DSCR: 3.48x', D.loan.dscr[0], ...D.loan.dscr.slice(1).map(v => v.toFixed(2) + 'x'), '—'] }])}
${barChart({ title: 'Annual DSCR Performance (Avg. 3.48x)', labels: ['FY 2027', 'FY 2028', 'FY 2029', 'FY 2030'], series: [{ name: 'DSCR', color: AQ, values: [3.04, 2.7, 3.97, 4.21] }], line: 1.5, unit: 'x', dec: 2 })}
<div class="head reveal"><h2>3.8 Break-even analysis</h2></div>${table(D.breakeven.head, D.breakeven.rows)}
<div class="head reveal"><h2>Sensitivity stress-test</h2><p>Base FY 2027: PBT ₹125.91 Lacs · DSCR 3.04x</p></div>
<div class="grid3">${D.sensitivity.map(s => `<div class="glass-card sens reveal"><span class="chip">${s.t}</span><h3>${s.h}</h3><p>${s.d}</p><b class="big">${s.dscr}</b><small>DSCR</small></div>`).join('')}</div></div></section>${cta}`);

/* ===== CMA ===== */
add('cma.html', 'CMA Data & Working Capital Assessment', 'Credit Monitoring Arrangement data, Tandon and Nayak Committee MPBF assessment, notes and statutory compliance for Mivora.', `
${pageHero('Finance', 'CMA &amp; Bank Norms', 'Working capital and fund-flow analysis with MPBF assessed under Tandon Committee and Nayak Committee norms. The proposed ₹35 Lacs cash credit sits well within MPBF.', 'CMA')}
<section class="section"><div class="wrap">${fnav('cma.html')}
<div class="head reveal"><h2>4.1 CMA working capital &amp; fund flow analysis <small>(₹ Lacs)</small></h2></div>${table(['CMA Particulars', ...D.FY], D.cma.fund)}
<div class="head reveal"><h2>4.2 Working capital assessment: Tandon &amp; Nayak norms <small>(₹ Lacs)</small></h2></div>${table(['MPBF Assessment Particulars', ...D.FY], D.cma.mpbf)}
<div class="head center reveal"><p class="kicker">Section 5</p><h2>Notes, assumptions &amp; statutory compliance</h2></div>
<ol class="notes">${D.notes.map(n => `<li class="reveal"><b>${n[0]}:</b> ${n[1]}</li>`).join('')}</ol></div></section>${cta}`);

/* ===== FORM PAGES ===== */
const side = (title, items) => `<aside class="glass-card form-side reveal"><h3>${title}</h3><ul class="ticks">${items.map(i => `<li>${i}</li>`).join('')}</ul><p class="muted">Prefer email? <a href="mailto:${c.email}">${c.email}</a></p></aside>`;
const formPage = (file, title, desc, kicker, h, sub, fm, sd) => add(file, title, desc, `${pageHero(kicker, h, sub, title)}<section class="section"><div class="wrap form-layout"><div class="glass-card form-card reveal">${fm}</div>${sd}</div></section>`);
const sizes = [['250', 'Mivora Dew', '250 ml'], ['500', 'Mivora Brook', '500 ml'], ['1000', 'Mivora Stream', '1 L'], ['2000', 'Mivora River', '2 L'], ['20000', 'Mivora Ocean', '20 L jar']];

formPage('order.html', 'Request a Quote / Bulk Order', 'Request a quote or place a bulk order for Mivora bottled water in 250 ml, 500 ml, 1 L, 2 L and 20 L jar sizes.', 'Connect', 'Request a Quote', 'Tell us what you need. Pick sizes and quantities and our team will respond with a tailored quote.',
  form('quote', [field('name', 'Full name', { req: 1, auto: 'name' }), field('company', 'Company / Business', { auto: 'organization' }), field('email', 'Email', { type: 'email', req: 1, auto: 'email' }), field('phone', 'Phone', { type: 'tel', req: 1, auto: 'tel' }),
    field('customerType', 'Customer type', { type: 'select', req: 1, options: ['Retail Outlet', 'Hotel / Restaurant', 'Corporate Office', 'Event / Wedding', 'Institution / School / Hospital', 'Distributor', 'Other'] }), field('city', 'City / Town', { req: 1 }),
    `<div class="field full"><label>Quantity needed (cases / jars)<em>*</em></label><div class="qty-grid">${sizes.map(s => `<label class="qty"><span><b>${s[1]}</b><small>${s[2]}</small></span><input type="number" min="0" max="100000" inputmode="numeric" name="items.${s[0]}" placeholder="0"></label>`).join('')}</div><span class="err" data-for="items"></span></div>`,
    field('deliveryDate', 'Preferred delivery date', { type: 'date' }), field('message', 'Additional notes', { type: 'textarea', full: 1, rows: 3 })], 'Send quote request'),
  side('What happens next', ['We review your request within one business day', 'A tailored quote and delivery plan is shared', 'Route-wise distribution across Pali &amp; Rajasthan', 'Batch-coded, lab-cleared stock only']));

formPage('distributor.html', 'Become a Distributor', 'Apply to become a Mivora distributor in Pali district and across Rajasthan.', 'Connect', 'Become a Distributor', 'Join the Mivora network and bring pure, branded packaged water to your territory.',
  form('distributor', [field('name', 'Full name', { req: 1 }), field('firm', 'Firm / Trade name', { req: 1 }), field('email', 'Email', { type: 'email', req: 1 }), field('phone', 'Phone', { type: 'tel', req: 1 }), field('city', 'City / Town', { req: 1 }), field('district', 'District of operation', { req: 1 }),
    field('experience', 'Distribution experience', { type: 'select', req: 1, options: ['New to the trade', '1-3 years', '3-5 years', '5+ years'] }), field('storage', 'Storage space (sq. ft.)'), field('vehicles', 'Delivery vehicles available'), field('message', 'Tell us about your network', { type: 'textarea', full: 1, rows: 4 })], 'Submit application'),
  side('Why partner with Mivora', ['Five SKUs, from 250 ml to 20 L jars', 'Brand backed by BIS / FSSAI-aligned processes', 'Hospitality, retail and institutional demand', 'Eligible for MSME-backed supply chain growth']));

formPage('jar-subscription.html', '20 L Jar Subscription', 'Subscribe to scheduled Mivora Ocean 20 L returnable jar delivery for home, office or events.', 'Connect', '20 L Jar Subscription', 'Never run out. Schedule returnable Mivora Ocean jars at the cadence that suits you.',
  form('jar', [field('name', 'Full name', { req: 1 }), field('phone', 'Phone', { type: 'tel', req: 1 }), field('email', 'Email', { type: 'email' }), field('city', 'City / Town', { req: 1 }), field('address', 'Delivery address', { type: 'textarea', req: 1, rows: 3, max: 300 }),
    field('jars', 'Jars per delivery', { type: 'number', req: 1, min: 1, max: 500 }), field('plan', 'Delivery plan', { type: 'select', req: 1, options: ['Daily', 'Alternate days', 'Weekly', 'Monthly'] }), field('startDate', 'Preferred start date', { type: 'date' }),
    field('consent', 'I agree to return empty jars for washing and refilling at each delivery.', { type: 'check', req: 1 })], 'Start my subscription'),
  side('How jars work', ['Returnable jars are washed on a dedicated line', 'Filled with RO + UV + ozone treated water', 'Delivered on your schedule', 'Swap empties at every delivery']));

formPage('careers.html', 'Careers', 'Join the Mivora team: plant operations, QC lab, packaging, stores, dispatch and administration roles in Pali, Rajasthan.', 'Join us', 'Careers at Mivora', 'We plan 18–20 direct roles across plant operations, QC lab, packaging line, stores, dispatch and administration.',
  form('career', [field('name', 'Full name', { req: 1 }), field('email', 'Email', { type: 'email', req: 1 }), field('phone', 'Phone', { type: 'tel', req: 1 }),
    field('position', 'Position of interest', { type: 'select', req: 1, options: ['Plant Operator', 'QC Chemist / Microbiologist', 'Machine Technician', 'Packaging Line Staff', 'Store & Dispatch', 'Sales Executive', 'Accounts & Admin', 'Driver / Delivery', 'Other'] }),
    field('experience', 'Experience', { type: 'select', req: 1, options: ['Fresher', '1-3 years', '3-5 years', '5+ years'] }), field('education', 'Highest qualification'), field('resume', 'Resume link (Drive / LinkedIn)', { type: 'url', full: 1 }), field('message', 'Why Mivora?', { type: 'textarea', full: 1, rows: 4 })], 'Apply now'),
  side('Open areas', ['Plant operations &amp; RO treatment', 'QC laboratory', 'Packaging line &amp; machine maintenance', 'Stores, dispatch &amp; delivery', 'Sales, accounts &amp; administration']));

formPage('plant-visit.html', 'Book a Plant Visit', 'Book a visit to the Mivora packaged drinking water plant in Falna-Jadri RIICO Industrial Area, Bali, Pali.', 'Connect', 'Book a Plant Visit', 'See the cleanroom, RO train and bottling line for yourself at Falna-Jadri RIICO Industrial Area.',
  form('visit', [field('name', 'Full name', { req: 1 }), field('organisation', 'Organisation'), field('email', 'Email', { type: 'email', req: 1 }), field('phone', 'Phone', { type: 'tel', req: 1 }), field('visitDate', 'Preferred date', { type: 'date', req: 1 }), field('people', 'Number of visitors', { type: 'number', req: 1, min: 1, max: 60 }),
    field('purpose', 'Purpose of visit', { type: 'select', req: 1, options: ['Buyer / Distributor', 'Bank / Auditor', 'Student / Educational', 'Inspection / Compliance', 'Other'] }), field('message', 'Anything we should prepare?', { type: 'textarea', full: 1, rows: 3, max: 1000 })], 'Request visit'),
  `<aside class="glass-card form-side reveal"><h3>Plant location</h3><p>${c.plant}</p><h3>Hygiene note</h3><p class="muted">Visitors follow cleanroom hygiene protocols: gowning and hand-sanitisation before entering production areas.</p></aside>`);

formPage('feedback.html', 'Feedback & Complaints', 'Share feedback, suggestions or complaints about Mivora products and service.', 'Your voice', 'Feedback', 'Rate your experience, report a concern or suggest an improvement. We read everything.',
  form('feedback', [field('rating', 'Overall rating', { type: 'rating', req: 1 }), field('category', 'Category', { type: 'select', req: 1, options: ['Product Quality', 'Taste', 'Packaging', 'Delivery', 'Service', 'Suggestion', 'Complaint'] }), field('name', 'Name (optional)'), field('email', 'Email (optional)', { type: 'email' }), field('message', 'Your message', { type: 'textarea', req: 1, full: 1, rows: 5 })], 'Send feedback'),
  side('Quality first', ['Batch codes help us trace any concern', 'Quote the batch code printed on your bottle', 'Complaints are reviewed by the QC lab']));

formPage('contact.html', 'Contact Us', 'Contact Mivora Food and Beverages: registered office, plant address, email and enquiry form.', 'Say hello', 'Contact Mivora', 'Questions, partnerships or press. Send us a message and we will get back to you.',
  form('contact', [field('name', 'Full name', { req: 1 }), field('email', 'Email', { type: 'email', req: 1 }), field('phone', 'Phone', { type: 'tel' }), field('subject', 'Subject', { req: 1 }), field('message', 'Message', { type: 'textarea', req: 1, full: 1, rows: 5 })], 'Send message'),
  `<aside class="glass-card form-side reveal"><h3>Registered office</h3><p>${c.registered}</p><h3>Plant</h3><p>${c.plant}</p><h3>Email &amp; web</h3><p><a href="mailto:${c.email}">${c.email}</a><br>${c.website.replace('http://', '')}</p><h3>Directors</h3><p>${c.directors.map(d => d.name).join(' · ')}</p></aside>`);

/* ===== ADMIN ===== */
add('admin.html', 'Admin Dashboard', 'Mivora admin dashboard for form submissions.', `
${pageHero('Staff only', 'Admin Dashboard', 'View, filter, update and export every form submission received through the website.', 'Admin')}
<section class="section"><div class="wrap">
<div class="glass-card admin-login" id="login"><h3>Sign in</h3><p class="muted">Enter the admin token configured on the server (<code>ADMIN_TOKEN</code>).</p><form id="loginForm"><input type="password" id="token" placeholder="Admin token" autocomplete="current-password" required><button class="btn" type="submit">Unlock</button></form><p class="form-msg" id="loginMsg"></p></div>
<div id="dash" hidden><div class="admin-stats" id="stats"></div>
<div class="admin-bar"><select id="ftype"><option value="">All forms</option></select><select id="fstatus"><option value="">Any status</option><option>new</option><option>in-progress</option><option>done</option></select><button class="btn sm" id="refresh">Refresh</button><button class="btn sm ghost" id="csv">Export CSV</button><button class="btn sm ghost" id="logout">Sign out</button></div>
<div class="table-wrap"><table class="dt" id="subs"><thead><tr><th>Received</th><th>Form</th><th class="t">Details</th><th>Status</th><th></th></tr></thead><tbody></tbody></table></div></div></div></section>`, { noindex: true, bodyClass: 'admin-page' });

/* ===== 404 ===== */
add('404.html', 'Page Not Found', 'The page you are looking for has drifted away.', `
${pageHero('Error 404', 'This page drifted away', 'The link you followed does not lead anywhere. Let us get you back to calmer waters.', 'Not found')}
<section class="section"><div class="wrap center"><a class="btn lg" href="index.html">Back to home</a></div></section>`, { noindex: true });

module.exports = P;
