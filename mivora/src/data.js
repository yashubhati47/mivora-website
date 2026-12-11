// Single source of truth: every figure below is taken from the Mivora DPR & CMA report.
const FY = ['FY 2026', 'FY 2027', 'FY 2028', 'FY 2029', 'FY 2030'];

const company = {
  name: 'Mivora Food and Beverages Private Limited',
  short: 'Mivora',
  tagline: 'Pure. Healthy. Sustainable.',
  incorporated: '27 September 2025',
  cin: 'U11043RJ2025PTC106975',
  pan: 'AATCM9386K',
  udyam: 'RJ-26-0076216 (dated 29/09/2025)',
  directors: [
    { name: 'Yashpal Bhati', role: 'Director', pan: 'FTIPB6608B' },
    { name: 'Khushboo Vagataram Bhati', role: 'Director', pan: 'EFFPB6696H' }
  ],
  registered: 'Bera Roopji Walla, Ward No. 25, Dantowada Road, Bali, District Pali, Rajasthan – 306701',
  plant: 'Plot No. G1-62, Falna-Jadri RIICO Industrial Area, Falna, Tehsil Bali, District Pali, Rajasthan (1,000 sq. mtr. owned)',
  website: 'http://mivorafoodbeverages.com',
  email: 'mivorafoodbeverages@gmail.com',
  employment: '18–20 personnel'
};

const products = [
  { key: '250', size: '250 ml', name: 'Mivora Dew', type: 'PET Bottle', tag: 'A sip of freshness', accent: '#48cae4', cap: '#0096c7',
    use: 'Conferences, meetings, flights & road trips, hotel rooms, school and event kits.',
    bw: 56, bh: 140, nw: 20 },
  { key: '500', size: '500 ml', name: 'Mivora Brook', type: 'PET Bottle', tag: 'Your everyday companion', accent: '#00b4d8', cap: '#0077b6',
    use: 'Retail counters, highway dhabas, gyms, offices, tourists and daily on-the-go hydration.',
    bw: 64, bh: 190, nw: 22 },
  { key: '1000', size: '1 L', name: 'Mivora Stream', type: 'PET Bottle', tag: 'Hydration that keeps flowing', accent: '#0096c7', cap: '#023e8a',
    use: 'Restaurants, hospitality chains, corporate desks, hospitals and household top-ups.',
    bw: 74, bh: 245, nw: 26 },
  { key: '2000', size: '2 L', name: 'Mivora River', type: 'PET Bottle', tag: 'Family-sized purity', accent: '#0077b6', cap: '#03045e',
    use: 'Family dining, small gatherings, shops and institutional kitchens.',
    bw: 92, bh: 290, nw: 30 },
  { key: '20000', size: '20 L', name: 'Mivora Ocean', type: 'Returnable Jar', tag: 'The full-flow bulk jar', accent: '#023e8a', cap: '#0096c7', jar: true,
    use: 'Homes, offices, events and institutions on scheduled jar subscriptions with returnable, washed & refilled jars.',
    bw: 128, bh: 300, nw: 46 }
];

const steps = [
  ['Raw Water Receipt & Source Testing', 'Daily testing of source groundwater for TDS, pH, hardness, turbidity and microbiological parameters.'],
  ['Pre-Treatment & Filtration', 'Multi-grade sand filtration, activated carbon adsorption, micron cartridge filtration and anti-scalant dosing.'],
  ['Reverse Osmosis (8,000 LPH)', 'High-recovery SS-304 brackish water RO system with controlled mineral dosing for a balanced taste and TDS profile.'],
  ['Disinfection & Hygienic Storage', 'Dual-barrier UV sterilisation and food-grade ozone feeding into sterile SS-304 storage tanks.'],
  ['Automated PET Bottle Blowing', 'High-speed servo-driven 4-cavity PET blow moulding from food-grade preforms with oil-free high-pressure air.'],
  ['Monoblock Rinsing, Filling & Capping', 'Enclosed cleanroom 24/24/8 rotary RFC monoblock for zero-contact hygienic bottling, plus a dedicated 20 L jar washing and filling line.'],
  ['Labelling & Laser Coding', 'Automatic BOPP wrap-around hot-melt labelling and CO₂ laser batch / date / MRP coding.'],
  ['Shrink Wrapping & Palletisation', 'Automatic collation and heat-shrink film wrapping into case packs.'],
  ['Laboratory Release & Dispatch', 'In-house chemical and microbiological batch clearance before route-wise distribution.']
];

const swot = {
  Strengths: ['Owned 1,000 sq. mtr. industrial plot in Falna-Jadri RIICO Area, eliminating lease outflow.', 'High-efficiency 8,000 LPH SS-304 automated line covering both retail PET SKUs and 20 L bulk jars.', 'Strong promoter network and distributor relationships across Pali and the Marwar region.'],
  Weaknesses: ['Significant upfront capital investment in automated bottling and blow-moulding machinery.', 'Continuous power requirement for RO high-pressure pumps, chillers and compressors.', 'Working capital lock-up in distributor credit cycles during initial brand establishment.'],
  Opportunities: ['High year-round bottled water consumption in arid, high-temperature zones of Rajasthan.', 'Growing tourism, highway transit, hospitality and institutional jar subscription demand.', 'Eligibility for Rajasthan Rajnivesh MSME incentives and CGTMSE credit guarantee coverage.'],
  Threats: ['Price volatility in food-grade PET resin preforms, caps and shrink packaging film.', 'Intense competition from regional unorganised players and national beverage brands.', 'Strict compliance requirements under BIS, FSSAI, CGWA groundwater and EPR plastic norms.']
};

const cost = [
  ['Land Development, Boundary Wall, Internal Roads & Drainage', '25,00,000', 25.00, '8.33%'],
  ['Factory Building & Civil Works (Cleanroom & PEB Shed)', '50,00,000', 50.00, '16.67%'],
  ['Water Treatment Plant (8,000 LPH RO, Filtration, Disinfection & SS Tanks)', '45,00,000', 45.00, '15.00%'],
  ['Bottle/Jar Blowing, Rinsing, Filling, Capping & Packaging Line', '1,00,00,000', 100.00, '33.33%'],
  ['Utilities, Electricals, Compressors & Power Backup Provision', '20,00,000', 20.00, '6.67%'],
  ['Laboratory, QC Equipment & Sanitation Systems (BIS Standard)', '7,50,000', 7.50, '2.50%'],
  ['Material Handling, Storage Racks, Office & Furniture', '7,50,000', 7.50, '2.50%'],
  ['Installation, Commissioning & Pre-Operative Expenses', '10,00,000', 10.00, '3.33%'],
  ['Initial Working Capital Margin', '35,00,000', 35.00, '11.67%']
];

const finance = [
  ['Term Loan (Bank Finance @ 10.00% p.a., 60 Months)', 'Secured Term Debt', '2,00,00,000', 200],
  ['Working Capital / Cash Credit (@ 10.00% p.a.)', 'Revolving CC Limit', '35,00,000', 35],
  ['Own Contribution (Promoter Equity & Margin)', 'Share Capital / Margin', '65,00,000', 65]
];

const machinery = [
  ['Land Development & Civil Site', 'Boundary wall, internal RCC paved roads, storm-water drainage, borewell & raw water sump', 25.00],
  ['Factory Building & Cleanroom', 'PEB/RCC manufacturing hall, 3 mm anti-bacterial epoxy flooring, aluminium-glass cleanroom partitions', 50.00],
  ['8,000 LPH Water Treatment Plant', 'SS-304 8,000 LPH RO system, multi-grade & carbon filters, micron housing, UV, ozone generator & SS-304 storage tanks', 45.00],
  ['Bottling, Jar & Packaging Line', '4-cavity servo PET blow moulder with auto-loader & moulds (250 ml, 500 ml, 1 L, 2 L), 24/24/8 RFC monoblock, 20 L jar washing/filling unit, BOPP wrap-around labeller, shrink wrapper, CO₂ laser batch coder & conveyors', 100.00],
  ['Utilities, Compressors & Backup', 'High-pressure booster compressor (20 HP), low-pressure screw compressor (50 HP), refrigerated air dryers, 5 TR water chiller, electrical panel & DG backup', 20.00],
  ['QC Laboratory & Sanitation', 'BIS IS 14543 compliant microbiological & chemical lab (incubator, autoclave, laminar airflow, glassware, CIP sanitation)', 7.50],
  ['Material Handling, Office & IT', 'SS storage racks, pallets, office cabins, staff lockers, 3 workstations, GST ERP software & 16-channel CCTV', 7.50],
  ['Pre-Operative & Commissioning', 'Erection & commissioning charges, trial production, BIS/FSSAI licensing & interest during construction', 10.00]
];

const pl = {
  rows: [
    { sec: '1. INCOME' },
    ['Domestic Revenue (Net of GST & Returns)', 0, 600, 690, 1150, 1265],
    { sec: '2. COST OF GOODS SOLD (COGS)' },
    ['Opening Stock', 0, 0, 11.51, 13.23, 22.05],
    ['(+) Purchases (Preforms, Caps, Labels, Shrink Film, Chemicals)', 0, 276, 317.4, 563.5, 619.85],
    ['(+) Direct Labour & Freight / Transport', 0, 42, 48.3, 80.5, 88.55],
    ['(+) Power & Fuel (Production)', 0, 36, 41.4, 69, 75.9],
    ['(+) Other Prime Manufacturing Costs', 0, 24, 27.6, 46, 50.6],
    ['(−) Closing Stock (7 Days Inventory)', 0, 11.51, 13.23, 22.05, 24.26],
    { tot: ['GROSS PROFIT', 0, 233.51, 257.02, 399.82, 432.31] },
    { it: ['Gross Profit Margin (%)', '—', '38.92%', '37.25%', '34.77%', '34.17%'] },
    ['Indirect & Administrative Expenses (Schedule 3.4)', 0, 51, 58.65, 97.75, 107.53],
    { tot: ['EBITDA (OPERATING PROFIT)', 0, 182.51, 198.37, 302.07, 324.78] },
    { it: ['EBITDA Margin (%)', '—', '30.42%', '28.75%', '26.27%', '25.67%'] },
    ['Interest on Cash Credit (₹35.00 Lacs @ 10.00% p.a.)', 0.88, 3.5, 3.5, 3.5, 3.5],
    ['Interest on Term Loan (₹200.00 Lacs @ 10.00% p.a.)', 5, 19.1, 15.46, 11.28, 6.66],
    ['Depreciation (Schedule 3.3 — WDV Method)', 0, 34, 29.15, 25, 21.45],
    { tot: ['PROFIT BEFORE TAX (PBT)', -5.88, 125.91, 150.26, 262.29, 293.17] },
    ['Provision for Income Tax', 0, 37.77, 45.08, 78.69, 87.95],
    { tot: ['PROFIT AFTER TAX (PAT)', -5.88, 88.14, 105.18, 183.6, 205.22] },
    { it: ['Net Profit Margin (PAT to Sales %)', '—', '14.69%', '15.24%', '15.97%', '16.22%'] }
  ]
};

const bs = {
  rows: [
    { sec: 'LIABILITIES' },
    ['Secured Term Loan (Bank Finance)', 200, 172.57, 132.65, 88.56, 39.85],
    { b: ['A. Total Term Liabilities', 200, 172.57, 132.65, 88.56, 39.85] },
    ['Cash Credit / Working Capital Limit', 35, 35, 35, 35, 35],
    ['Sundry Creditors (90 Days Purchases)', 0, 68.05, 78.26, 138.95, 152.84],
    ['Provisions (Income Tax & Statutory)', 0, 37.77, 45.08, 78.69, 87.95],
    ['Other Current Liabilities', 0, 2.5, 3.1, 4.8, 5.4],
    { b: ['B. Total Current Liabilities', 35, 143.32, 161.44, 257.44, 281.19] },
    { b: ['TOTAL OUTSIDE LIABILITIES (A + B)', 235, 315.89, 294.09, 346, 321.04] },
    ['Share Capital / Own Contribution', 65, 65, 65, 65, 65],
    ['Reserves & Surplus (Accumulated P&L)', -5.88, 82.26, 187.44, 371.04, 576.26],
    { b: ['C. Total Net Worth', 59.12, 147.26, 252.44, 436.04, 641.26] },
    { tot: ['TOTAL LIABILITIES (A + B + C)', 294.12, 463.15, 546.53, 782.04, 962.3] },
    { sec: 'ASSETS' },
    ['Gross Fixed Assets Block', 265, 265, 231, 201.85, 176.85],
    ['(−) Depreciation for the Year', 0, 34, 29.15, 25, 21.45],
    { b: ['A. Net Fixed Assets Block', 265, 231, 201.85, 176.85, 155.4] },
    { b: ['B. Non-Current Investments & Reserves', 0, 20, 85, 145, 250] },
    ['Cash & Bank Balance', 29.12, 41.3, 74.99, 150.79, 217.56],
    ['Stock in Hand (Raw Material, Preforms & Finished Goods)', 0, 11.51, 13.23, 22.05, 24.26],
    ['Sundry Debtors & Receivables (90 Days Sales)', 0, 147.95, 170.14, 283.56, 311.92],
    ['Loans, Advances & Security Deposits', 0, 7.8, 8.95, 16.5, 18.2],
    ['Other Current Assets & Advance Tax', 0, 3.59, 4.37, 7.29, 8.96],
    { b: ['C. Total Current Assets', 29.12, 212.15, 271.68, 480.19, 580.9] },
    { tot: ['TOTAL ASSETS (A + B + C)', 294.12, 463.15, 546.53, 782.04, 962.3] }
  ]
};

const dep = [
  ['Land Development & Boundary', '0.00%', 25, 0, 0, 0, 0],
  ['Factory Building & Civil Works', '10.00%', 50, 5, 4.5, 4.05, 3.65],
  ['Plant, RO Machinery & Utilities', '15.00%', 165, 24.75, 21.04, 17.88, 15.2],
  ['QC Lab, Furniture, IT & Pre-Op', '17.00%', 25, 4.25, 3.61, 3.07, 2.6]
];
const depTotal = ['TOTAL DEPRECIATION / WDV', '—', 265, 34, 29.15, 25, 21.45];

const admin = [
  ['Salaries & Staff Welfare (Admin, QC & Supervisory)', 0, 13.08, 15.04, 25.07, 27.58],
  ['Electricity & Utility Charges (Admin & Lighting)', 0, 10.33, 11.88, 19.8, 21.78],
  ['Sales Promotion, Marketing & Sundry Expenses', 0, 7.99, 9.19, 15.31, 16.84],
  ['Business Administration & Compliance Expenses', 0, 4.36, 5.01, 8.36, 9.19],
  ['Repairs & Plant Maintenance', 0, 2.47, 2.84, 4.73, 5.2],
  ['Accounting, Audit, Legal & BIS/FSSAI Renewal Fees', 0, 4.27, 4.91, 8.18, 9],
  ['Insurance Charges (Plant, Building & Stock)', 0, 2.33, 2.68, 4.47, 4.92],
  ['Travelling, Conveyance, Printing & Bank Charges', 0, 6.17, 7.1, 11.83, 13.02]
];
const adminTotal = ['TOTAL INDIRECT EXPENSES', 0, 51, 58.65, 97.75, 107.53];

const cf = {
  rows: [
    { sec: 'A. CASH FLOW FROM OPERATING ACTIVITIES' },
    ['Net Profit Before Tax', -5.88, 125.91, 150.26, 262.29, 293.17],
    ['(+) Depreciation & Financial Charges', 5.88, 56.6, 48.11, 39.78, 31.61],
    ['(−) Increase in Receivables, Stock & Other CA', 0, -170.85, -25.84, -132.71, -33.94],
    ['(+) Increase in Sundry Creditors & Provisions', 0, 108.32, 18.12, 96, 23.75],
    ['(−) Income Tax Paid', 0, -37.77, -45.08, -78.69, -87.95],
    { b: ['Net Cash Flow from Operating Activities (A)', 0, 82.21, 145.57, 186.67, 226.64] },
    { sec: 'B. CASH FLOW FROM INVESTING ACTIVITIES' },
    ['Capital Expenditure (Fixed Assets) & Investments', -265, -20, -65, -60, -105],
    { sec: 'C. CASH FLOW FROM FINANCING ACTIVITIES' },
    ['Promoter Capital & Cash Credit Inflow', 100, 0, 0, 0, 0],
    ['Term Loan Disbursement / (Principal Repayment)', 200, -27.43, -39.92, -44.09, -48.71],
    ['(−) Interest Paid (Term Loan + Cash Credit)', -5.88, -22.6, -18.96, -14.78, -10.16],
    { b: ['Net Cash Flow from Financing Activities (C)', 294.12, -50.03, -58.88, -58.87, -58.87] },
    ['Net Increase in Cash & Equivalents (A + B + C)', 29.12, 12.18, 21.69, 67.8, 62.77],
    ['Opening Cash & Bank Balance', 0, 29.12, 41.3, 74.99, 150.79],
    { tot: ['CLOSING CASH & BANK BALANCE', 29.12, 41.3, 74.99, 150.79, 217.56] }
  ]
};

const loan = {
  head: ['Particulars (₹ Lacs)', 'FY 2026', 'FY 2027', 'FY 2028', 'FY 2029', 'FY 2030', 'FY 2031'],
  rows: [
    ['Opening Term Loan Principal', 0, 200, 172.57, 132.65, 88.56, 39.85],
    ['(+) Disbursement', 200, 0, 0, 0, 0, 0],
    ['(+) Interest @ 10.00% p.a.', 5, 19.1, 15.46, 11.28, 6.66, 1.68],
    ['(−) Principal Repaid During Year', 0, 27.43, 39.92, 44.09, 48.71, 39.85],
    { tot: ['CLOSING PRINCIPAL BALANCE', 200, 172.57, 132.65, 88.56, 39.85, 0] },
    ['Net Cash Accrual + TL Interest (A)', -0.88, 141.24, 149.79, 219.88, 233.33, '—'],
    ['Total Debt Service (Principal + Interest) (B)', 5, 46.53, 55.38, 55.37, 55.37, '—']
  ],
  dscr: ['Morat.', 3.04, 2.7, 3.97, 4.21]
};

const ratios = [
  ['Tangible Net Worth (TNW) (₹ Lacs)', '59.12', '147.26', '252.44', '436.04', '641.26'],
  ['Total Outside Liabilities (TOL) (₹ Lacs)', '235.00', '315.89', '294.09', '346.00', '321.04'],
  ['TOL / TNW Ratio', '3.97', '2.15', '1.16', '0.79', '0.50'],
  ['Debt-Equity Ratio (Term Loan / TNW)', '3.38', '1.17', '0.53', '0.20', '0.06'],
  ['Current Ratio (Current Assets / Current Liabilities)', '0.83', '1.48', '1.68', '1.87', '2.07'],
  ['Quick Ratio ((Current Assets − Stock) / CL)', '0.83', '1.40', '1.60', '1.78', '1.98'],
  ['Interest Coverage Ratio (EBITDA / Total Interest)', '—', '8.08', '10.46', '20.44', '31.97'],
  ['Fixed Asset Turnover Ratio (Sales / Net Block)', '—', '2.60', '3.42', '6.50', '8.14']
];

const breakeven = {
  head: ['Break-Even Particulars (₹ Lacs)', 'FY 2027', 'FY 2028', 'FY 2029', 'FY 2030'],
  rows: [
    { b: ['A. Gross Operating Revenue', '600.00', '690.00', '1,150.00', '1,265.00'] },
    ['B. Total Variable Costs (Purchases + 65% Labour/Power + 60% Prime)', '329.59', '389.38', '685.15', '760.29'],
    { b: ['C. Contribution (A − B)', '270.41', '300.62', '464.85', '504.71'] },
    ['P/V Ratio (Contribution %)', '45.07%', '43.57%', '40.42%', '39.90%'],
    ['D. Fixed & Semi-Fixed Overheads (Incl. Interest & Depreciation)', '144.50', '150.36', '202.56', '211.54'],
    { tot: ['BREAK-EVEN SALES (D / P/V Ratio)', '320.61', '345.10', '501.14', '530.18'] },
    { tot: ['BREAK-EVEN CAPACITY UTILIZATION (%)', '53.44%', '50.01%', '43.58%', '41.91%'] }
  ]
};

const sensitivity = [
  { t: 'Scenario I', h: '+5% Revenue Growth', d: 'Revenue increases to ₹630.00 Lacs → PBT rises to ₹155.91 Lacs (+23.83%), boosting DSCR to 3.49x.', dscr: '3.49x' },
  { t: 'Scenario II', h: '−5% Revenue Reduction', d: 'Revenue moderates to ₹570.00 Lacs → PBT stands at ₹95.91 Lacs, maintaining a comfortable DSCR of 2.58x.', dscr: '2.58x' },
  { t: 'Scenario III', h: '+5% COGS Escalation', d: 'COGS rises by ₹18.32 Lacs → PBT stands at ₹107.59 Lacs, sustaining a strong DSCR of 2.75x.', dscr: '2.75x' }
];

const cma = {
  fund: [
    ['Long Term Sources (Net Worth + Term Loan)', '259.12', '319.83', '385.09', '524.60', '681.11'],
    ['Long Term Uses (Net Fixed Assets + Investments)', '265.00', '251.00', '286.85', '321.85', '405.40'],
    { tot: ['NET WORKING CAPITAL (NWC = CA − CL)', '(5.88)', '68.83', '110.24', '222.75', '299.71'] },
    ['NWC as % of Total Current Assets', '(20.19%)', '32.44%', '40.58%', '46.39%', '51.59%'],
    ['Gross Cash Accruals (PAT + Depreciation)', '(5.88)', '122.14', '134.33', '208.60', '226.67'],
    ['Raw & Packaging Inventory Holding (Days)', '—', '7 Days', '7 Days', '7 Days', '7 Days'],
    ['Sundry Debtors Collection Period (Days)', '—', '90 Days', '90 Days', '90 Days', '90 Days'],
    ['Sundry Creditors Payment Period (Days)', '—', '90 Days', '90 Days', '90 Days', '90 Days']
  ],
  mpbf: [
    ['1. Total Current Assets (TCA)', 29.12, 212.15, 271.68, 480.19, 580.9],
    ['2. Other Current Liabilities (Excl. Bank CC)', 0, 108.32, 126.44, 222.44, 246.19],
    { b: ['3. Working Capital Gap (WCG = TCA − OCL)', 29.12, 103.83, 145.24, 257.75, 334.71] },
    { sec: 'Tandon Committee Method I & Method II' },
    ['Method I: Margin @ 25% of WCG', 7.28, 25.96, 36.31, 64.44, 83.68],
    { b: ['MPBF as per Tandon Method I (WCG − 25% WCG)', 21.84, 77.87, 108.93, 193.31, 251.03] },
    ['Method II: Margin @ 25% of TCA', 7.28, 53.04, 67.92, 120.05, 145.23],
    { b: ['MPBF as per Tandon Method II (WCG − 25% TCA)', 21.84, 50.79, 77.32, 137.7, 189.48] },
    { sec: 'Nayak Committee Turnover Method (MSME Norm)' },
    ['Projected Gross Turnover', 0, 600, 690, 1150, 1265],
    ['Working Capital Requirement (25% of Turnover)', 0, 150, 172.5, 287.5, 316.25],
    ['Borrower Margin Required (5% of Turnover)', 0, 30, 34.5, 57.5, 63.25],
    { b: ['MPBF as per Nayak Committee (20% of Turnover)', 0, 120, 138, 230, 253] },
    { tot: ['PROPOSED CASH CREDIT FACILITY (WELL WITHIN MPBF)', 35, 35, 35, 35, 35] }
  ]
};

const compliance = [
  ['BIS Certification (IS 14543)', 'Packaged drinking water standard: mandatory before commercial dispatch.'],
  ['FSSAI Central/State Manufacturing License', 'Food-safety licence covering hygienic manufacture and labelling.'],
  ['CGWA / State Groundwater NOC', 'Permission for abstraction of groundwater for the plant.'],
  ['RSPCB Consent to Establish & Operate', 'Rajasthan State Pollution Control Board consent.'],
  ['Legal Metrology Registration', 'Declarations of net quantity and packaged commodity rules.'],
  ['Plastic Waste EPR Registration', 'Extended Producer Responsibility for plastic packaging.']
];

const notes = [
  ['Project Outlay & Funding Consistency', 'The total project cost is maintained at ₹3,00,00,000 (₹300.00 Lacs), comprising ₹265.00 Lacs in fixed assets/pre-operative costs and ₹35.00 Lacs in initial working capital margin, funded by ₹200.00 Lacs Term Loan, ₹35.00 Lacs Cash Credit and ₹65.00 Lacs Promoter Contribution.'],
  ['Depreciation & Taxation', 'Depreciation is computed on the Written Down Value (WDV) method in accordance with rates prescribed under the Income Tax Act. Corporate tax provisions reflect prevailing Indian tax norms, with the fiscal year ending March 31.'],
  ['Debt Servicing & Moratorium', 'The Term Loan of ₹200.00 Lacs carries an indicative interest rate of 10.00% p.a. with a 6-month moratorium (Q4 FY 2026 and Q1 FY 2027) followed by 60 monthly instalments. An average DSCR of 3.48x confirms strong debt-servicing capability.'],
  ['Regulatory & Quality Compliance', 'Prior to commercial dispatch, the company will complete mandatory registrations including BIS Certification (IS 14543), FSSAI Central/State Manufacturing License, CGWA/State Groundwater NOC, RSPCB Consent to Establish & Operate, Legal Metrology, and Plastic Waste EPR registration.'],
  ['Basis of Projections', 'Financial projections are compiled from promoter inputs, technical capacity estimates for an 8,000 LPH line, and prevailing regional market realisations in Pali district and Rajasthan.']
];

module.exports = { FY, company, products, steps, swot, cost, finance, machinery, pl, bs, dep, depTotal, admin, adminTotal, cf, loan, ratios, breakeven, sensitivity, cma, compliance, notes };
