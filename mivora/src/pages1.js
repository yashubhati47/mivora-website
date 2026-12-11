const L = require('./lib');
const { D, bottle, lineup, table, logo, pageHero, wave, barChart, donut } = L;
const c = D.company;
const P = [];
const add = (file, title, desc, body, extra = {}) => P.push({ file, title, desc, body, ...extra });
const cta = (h = 'Ready to flow with Mivora?', t = 'Request a quote, apply as a distributor or book a plant visit. We reply to every enquiry.') => `<section class="cta-band reveal"><div class="wrap"><div class="cta-box"><div><h2>${h}</h2><p>${t}</p></div><div class="cta-btns"><a class="btn light" href="order.html">Request a Quote</a><a class="btn ghost" href="distributor.html">Become a Distributor</a></div></div></div></section>`;

/* ================= HOME ================= */
add('index.html', 'Pure. Healthy. Sustainable. Packaged Drinking Water', 'Mivora Food & Beverages: packaged drinking water in 250 ml, 500 ml, 1 L, 2 L bottles and 20 L returnable jars, made in Pali, Rajasthan on an 8,000 LPH automated line.', `
<section class="hero"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
<div class="wrap hero-grid"><div class="hero-copy">
<p class="kicker"><span class="dot"></span> Pali, Rajasthan · BIS IS 14543 &amp; FSSAI protocols</p>
<h1>Water, at its <span class="liquid-text">purest</span> flow.</h1>
<p class="lead">Mivora brings hygienic, mineral-balanced packaged drinking water to Rajasthan, from a pocket-sized 250 ml bottle to a 20 L returnable jar, produced on a fully automated 8,000 litres-per-hour RO, UV and ozone line.</p>
<div class="hero-btns"><a class="btn lg" href="products.html">Explore Bottles</a><a class="btn lg ghost" href="order.html">Request a Quote</a></div>
<ul class="hero-tags"><li>RO + UV + Ozone</li><li>SS-304 food-grade tanks</li><li>Batch-coded &amp; lab-released</li></ul></div>
<div class="hero-art"><div class="orb"><div class="ripple r1"></div><div class="ripple r2"></div><div class="ripple r3"></div></div>${lineup({ float: true })}</div></div>${wave()}</section>

<section class="stats"><div class="wrap stat-grid">
<div class="stat reveal"><b data-count="8000" data-suffix="">0</b><span>Litres per hour treatment capacity</span></div>
<div class="stat reveal"><b data-count="5">0</b><span>Pack sizes: 250 ml to 20 L</span></div>
<div class="stat reveal"><b data-count="9">0</b><span>Stage automated process</span></div>
<div class="stat reveal"><b data-count="3.48" data-dec="2" data-suffix="x">0</b><span>Average DSCR (project report)</span></div></div></section>

<section class="section"><div class="wrap split">
<div class="reveal"><p class="kicker">Who we are</p><h2>A new-generation water brand built on hygiene</h2>
<p>${c.name} was incorporated on ${c.incorporated} to establish a modern, hygienic and sustainability-driven packaged drinking water plant at Falna-Jadri RIICO Industrial Area, Bali, District Pali, on an owned plot of about 1,000 sq. mtr.</p>
<p>Guided by <em>“Pure. Healthy. Sustainable.”</em>, our portfolio serves retail outlets, hospitality chains, corporate offices, events and institutional bulk buyers across Pali district and wider Rajasthan.</p>
<a class="btn" href="about.html">Read our story</a></div>
<div class="glass-card feature-card reveal"><div class="mini-logo">${logo(76)}</div><h3>Our promise</h3><ul class="ticks"><li>Daily source-water testing</li><li>Dual-barrier UV + ozone disinfection</li><li>Zero-contact enclosed bottling</li><li>In-house lab batch clearance</li></ul></div></div></section>

<section class="section tinted"><div class="wrap"><div class="head center reveal"><p class="kicker">The range</p><h2>Five sizes. One pure source.</h2><p class="lead">Every Mivora bottle is named after water in motion, from the first dew drop to the open ocean.</p></div>
<div class="prod-grid">${D.products.map((p, i) => `<a class="prod-card reveal" style="--d:${i * 80}ms" href="products.html#p${p.key}"><div class="pc-art">${bottle(p)}</div><div class="pc-body"><span class="chip">${p.type}</span><h3>${p.name}</h3><p class="size">${p.size}</p><p>${p.tag}</p></div></a>`).join('')}</div></div></section>

<section class="section"><div class="wrap"><div class="head center reveal"><p class="kicker">From source to sip</p><h2>Nine stages of purity</h2></div>
<ol class="flow">${D.steps.map((s, i) => `<li class="reveal" style="--d:${i * 60}ms"><span class="n">${i + 1}</span><div><h4>${s[0]}</h4><p>${s[1]}</p></div></li>`).join('')}</ol>
<p class="center reveal"><a class="btn" href="process.html">See the full process</a></p></div></section>

<section class="section tinted"><div class="wrap"><div class="head center reveal"><p class="kicker">Project at a glance</p><h2>Built to last, financed to grow</h2></div>
<div class="grid4">
<div class="glass-card kpi reveal"><span>Total project cost</span><b>₹3.00 Cr</b><small>₹265 L fixed + ₹35 L working capital</small></div>
<div class="glass-card kpi reveal"><span>Means of finance</span><b>₹200 L</b><small>Term loan · ₹35 L CC · ₹65 L promoter</small></div>
<div class="glass-card kpi reveal"><span>Break-even (FY 2027)</span><b>53.44%</b><small>Capacity utilisation</small></div>
<div class="glass-card kpi reveal"><span>FY 2030 revenue</span><b>₹1,265 L</b><small>PAT ₹205.22 L</small></div></div>
<p class="center reveal"><a class="btn" href="financials.html">Explore the numbers</a></p></div></section>
${cta()}`);

/* ================= ABOUT ================= */
add('about.html', 'About Us', 'Entity profile, promoters, vision and SWOT of Mivora Food and Beverages Private Limited.', `
${pageHero('Our story', 'About Mivora', 'A modern, hygienic and sustainability-driven packaged drinking water company rooted in Pali, Rajasthan.')}
<section class="section"><div class="wrap split"><div class="reveal"><h2>Vision &amp; strategic scope</h2>
<p><b>${c.name}</b> was incorporated on ${c.incorporated} to establish a packaged drinking water manufacturing plant at <b>Plot No. G1-62, Falna-Jadri RIICO Industrial Area, Bali, District Pali, Rajasthan</b> on an owned industrial plot of approximately 1,000 sq. mtr.</p>
<p>The project is engineered around an <b>8,000 LPH</b> automated Reverse Osmosis, UV and Ozonation treatment facility integrated with high-speed PET blow-moulding, rinsing, filling, capping, labelling and shrink-wrapping lines. The portfolio spans <b>250 ml, 500 ml, 1 L and 2 L PET bottles</b> alongside <b>20 L returnable jars</b> for retail, hospitality, corporate, event and institutional buyers.</p></div>
<div class="reveal"><div class="glass-card values"><div><h4>Pure</h4><p>Multi-barrier treatment and lab-cleared batches.</p></div><div><h4>Healthy</h4><p>Controlled mineral dosing for balanced taste and TDS.</p></div><div><h4>Sustainable</h4><p>Returnable 20 L jars and EPR-registered plastic handling.</p></div></div></div></div></section>

<section class="section tinted"><div class="wrap"><div class="head reveal"><p class="kicker">Entity profile</p><h2>Company particulars</h2></div>
<div class="table-wrap reveal"><table class="dt kv"><tbody>
<tr><th>Name of the Entity</th><td>${c.name}</td></tr><tr><th>Constitution &amp; Incorporation</th><td>Private Limited Company · Incorporated on 27/09/2025</td></tr>
<tr><th>CIN &amp; PAN</th><td>CIN: ${c.cin} · PAN: ${c.pan}</td></tr><tr><th>MSME Udyam Registration</th><td>${c.udyam}</td></tr>
<tr><th>Promoters / Directors</th><td>${c.directors.map((d, i) => `${i + 1}. <b>${d.name}</b> (${d.role}, PAN ${d.pan})`).join('<br>')}</td></tr>
<tr><th>Registered Office</th><td>${c.registered}</td></tr><tr><th>Manufacturing / Plant Address</th><td>${c.plant}</td></tr>
<tr><th>Proposed Capacity &amp; SKUs</th><td>8,000 LPH water treatment &amp; bottling line · 250 ml, 500 ml, 1 L, 2 L PET bottles &amp; 20 L jars</td></tr>
<tr><th>Proposed Direct Employment</th><td>${c.employment} (plant operations, QC lab, packaging line, stores, dispatch &amp; administration)</td></tr>
<tr><th>Digital Presence</th><td>${c.website} · <a href="mailto:${c.email}">${c.email}</a></td></tr></tbody></table></div></div></section>

<section class="section"><div class="wrap"><div class="head center reveal"><p class="kicker">Strategic position</p><h2>SWOT analysis</h2></div>
<div class="swot">${Object.entries(D.swot).map(([k, v], i) => `<div class="glass-card swot-card s${i} reveal"><h3><span class="swot-i">${k[0]}</span>${k}${i < 2 ? ' <small>(Internal)</small>' : ' <small>(External)</small>'}</h3><ul class="ticks">${v.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div></section>

<section class="section tinted"><div class="wrap"><div class="head center reveal"><p class="kicker">Leadership</p><h2>Promoters &amp; Directors</h2></div><div class="grid2 narrow">
${c.directors.map(d => `<div class="glass-card person reveal"><div class="avatar">${d.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</div><h3>${d.name}</h3><p>${d.role}, Mivora Food and Beverages Pvt. Ltd.</p></div>`).join('')}</div></div></section>
${cta()}`);

/* ================= PRODUCTS ================= */
add('products.html', 'Products & Bottle Sizes', 'Mivora Dew 250 ml, Brook 500 ml, Stream 1 L, River 2 L and Ocean 20 L returnable jar: packaged drinking water for every need.', `
${pageHero('The range', 'Bottles &amp; Jars', 'Five sizes, each named after water in motion, from a single dew drop to the open ocean.', 'Products')}
<section class="section"><div class="wrap"><div class="size-compare reveal">${lineup()}<p class="muted center">Relative sizes: 250 ml · 500 ml · 1 L · 2 L · 20 L jar</p></div></div></section>
${D.products.map((p, i) => `<section class="section ${i % 2 ? 'tinted' : ''}" id="p${p.key}"><div class="wrap split ${i % 2 ? 'rev' : ''}">
<div class="prod-stage reveal"><div class="orb sm"><div class="ripple r1"></div><div class="ripple r2"></div></div>${bottle(p, { float: true })}</div>
<div class="reveal"><span class="chip">${p.type}</span><h2>${p.name} <small>${p.size}</small></h2><p class="lead">${p.tag}.</p><p><b>Ideal for:</b> ${p.use}</p>
<ul class="spec"><li><span>Volume</span><b>${p.size}</b></li><li><span>Format</span><b>${p.type}</b></li><li><span>Treatment</span><b>RO · UV · Ozone</b></li><li><span>Batch coding</span><b>CO₂ laser (batch/date/MRP)</b></li><li><span>Label</span><b>BOPP wrap-around</b></li><li><span>Packaging</span><b>${p.jar ? 'Returnable jar, washed &amp; refilled' : 'Shrink-wrapped case packs'}</b></li></ul>
<div class="hero-btns"><a class="btn" href="order.html">Request a quote</a>${p.jar ? '<a class="btn ghost" href="jar-subscription.html">Subscribe to jars</a>' : ''}</div></div></div></section>`).join('')}
<section class="section"><div class="wrap"><div class="head center reveal"><p class="kicker">Who we serve</p><h2>Built for every kind of thirst</h2></div><div class="grid4">
${[['Retail outlets', 'Counters, kirana and highway stores'], ['Hospitality', 'Hotels, restaurants and tourism hubs'], ['Corporate', 'Offices, factories and institutions'], ['Events', 'Weddings, conferences and gatherings']].map(x => `<div class="glass-card kpi reveal"><b style="font-size:1.25rem">${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div></div></section>
${cta()}`);

/* ================= PROCESS ================= */
add('process.html', 'Manufacturing Process', 'The nine-stage automated treatment and packaging workflow at the Mivora plant under BIS IS 14543 and FSSAI hygiene protocols.', `
${pageHero('How we make it', 'Our Nine-Stage Process', 'A continuous automated workflow under strict BIS (IS 14543) and FSSAI hygienic protocols, from raw groundwater to route-wise dispatch.', 'Process')}
<section class="section"><div class="wrap"><div class="timeline">${D.steps.map((s, i) => `<div class="tl-item ${i % 2 ? 'r' : ''} reveal"><div class="tl-dot"><span>${i + 1}</span></div><div class="glass-card"><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('')}</div></div></section>
<section class="section tinted"><div class="wrap"><div class="head center reveal"><p class="kicker">Two lines, one plant</p><h2>Retail PET &amp; returnable jars</h2></div><div class="grid2">
<div class="glass-card reveal"><h3>PET bottle line</h3><p>Preform → 4-cavity servo blow-moulding (250 ml, 500 ml, 1 L, 2 L moulds) → 24/24/8 rotary RFC monoblock → BOPP labelling → CO₂ laser coding → shrink wrapping.</p></div>
<div class="glass-card reveal"><h3>20 L jar line</h3><p>Returned jars are washed and sanitised on a dedicated jar washing and filling unit, filled with treated water and capped for hygienic delivery.</p></div></div></div></section>
${cta()}`);

/* ================= INFRASTRUCTURE ================= */
add('infrastructure.html', 'Plant & Machinery', 'Technical machinery, utilities and infrastructure schedule of the Mivora 8,000 LPH packaged drinking water plant in Falna-Jadri RIICO Area.', `
${pageHero('Inside the plant', 'Plant &amp; Machinery', 'An owned 1,000 sq. mtr. site with a cleanroom, an SS-304 water treatment train and a fully automated bottling line.', 'Plant')}
<section class="section"><div class="wrap"><div class="grid4">
<div class="glass-card kpi reveal"><span>Plot area</span><b>1,000 m²</b><small>Owned · Falna-Jadri RIICO</small></div><div class="glass-card kpi reveal"><span>Treatment capacity</span><b>8,000 LPH</b><small>RO · UV · Ozone</small></div>
<div class="glass-card kpi reveal"><span>Blow moulder</span><b>4-cavity</b><small>Servo PET</small></div><div class="glass-card kpi reveal"><span>Employment</span><b>18–20</b><small>Direct personnel</small></div></div></div></section>
<section class="section tinted"><div class="wrap"><div class="head reveal"><p class="kicker">Technical configuration</p><h2>Machinery &amp; infrastructure schedule</h2></div>
<div class="mach-grid">${D.machinery.map((m, i) => `<div class="glass-card mach reveal"><span class="lacs">₹${m[2].toFixed(2)} L</span><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join('')}</div>
${table(['Asset Head', 'Technical Configuration & Scope of Supply', 'Amount (₹ Lacs)'], [...D.machinery.map(m => [m[0], m[1], m[2]]), { tot: ['TOTAL FIXED CAPITAL BLOCK (EXCLUDING ₹35.00 LACS WORKING CAPITAL MARGIN)', '', 265] }], { textCols: [1] })}</div></section>
<section class="section"><div class="wrap split"><div class="reveal"><p class="kicker">Utilities</p><h2>Powered for continuous flow</h2><p>RO high-pressure pumps, chillers and compressors run continuously, so the plant is provisioned with a 20 HP high-pressure booster compressor, a 50 HP low-pressure screw compressor, refrigerated air dryers, a 5 TR water chiller, a dedicated electrical panel and DG backup.</p></div>
<div class="glass-card reveal"><h3>Safety &amp; hygiene</h3><ul class="ticks"><li>3 mm anti-bacterial epoxy flooring</li><li>Aluminium-glass cleanroom partitions</li><li>CIP sanitation systems</li><li>16-channel CCTV coverage</li></ul></div></div></section>
${cta()}`);

/* ================= QUALITY ================= */
add('quality.html', 'Quality & Compliance', 'BIS IS 14543, FSSAI, CGWA, RSPCB, Legal Metrology and EPR compliance plus in-house lab testing at Mivora.', `
${pageHero('Trust, tested', 'Quality &amp; Compliance', 'Every batch is chemically and microbiologically cleared in our in-house laboratory before it leaves the plant.', 'Quality')}
<section class="section"><div class="wrap split"><div class="reveal"><h2>In-house QC laboratory</h2><p>A BIS IS 14543 compliant microbiological and chemical lab, equipped with an incubator, autoclave, laminar airflow cabinet, glassware and CIP sanitation, supports every stage of production.</p>
<ul class="ticks"><li>Daily source water testing: TDS, pH, hardness, turbidity, microbiology</li><li>Controlled mineral dosing after RO</li><li>Laser-coded batch / date / MRP traceability</li><li>Release only after lab clearance</li></ul></div>
<div class="glass-card reveal"><h3>Testing parameters</h3><div class="params"><span>TDS</span><span>pH</span><span>Hardness</span><span>Turbidity</span><span>Microbiology</span><span>Chemical</span></div></div></div></section>
<section class="section tinted"><div class="wrap"><div class="head center reveal"><p class="kicker">Regulatory roadmap</p><h2>Registrations before commercial dispatch</h2></div>
<div class="grid3">${D.compliance.map((x, i) => `<div class="glass-card reveal"><span class="step-n">${i + 1}</span><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
<p class="center muted reveal">Status: planned prior to commercial dispatch, as stated in the Detailed Project Report.</p></div></section>
<section class="section"><div class="wrap center reveal"><h2>Noticed something?</h2><p class="lead">Your feedback or complaint goes straight to our quality team.</p><a class="btn" href="feedback.html">Share feedback</a></div></section>`);

module.exports = P;
