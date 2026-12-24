export interface GuideFeaturedImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface GuideComparisonTable {
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideChartPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface GuideChartSpec {
  title: string;
  subtitle: string;
  caption: string;
  primaryLabel: string;
  secondaryLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  data: GuideChartPoint[];
}

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideEnrichment {
  status: 'published' | 'draft';
  lastReviewedDate: string;
  featuredImage: GuideFeaturedImage;
  inArticleImage?: GuideFeaturedImage;
  conceptSteps: string[];
  comparisonTable: GuideComparisonTable;
  chart: GuideChartSpec;
  howToUseCalculator: {
    calculatorId: string;
    calculatorLabel: string;
    steps: string[];
  };
  risksAndLimitations: string[];
  extraFaqs: Array<{ q: string; a: string }>;
  sources: GuideSource[];
  disclaimer: string;
}

const DEFAULT_DISCLAIMER =
  'Educational Notice: This guide and its worked examples are for informational and educational learning purposes only. Illustrative figures use stated mathematical assumptions and do not represent guaranteed returns, bank offers, tax advice, or medical diagnosis. Verify current rates, tax slabs, and regulations with official authorities or a qualified professional before acting.';

const OFFICIAL_SOURCES = {
  sebi: { label: 'SEBI Investor Education Portal', url: 'https://investor.sebi.gov.in/' },
  amfi: { label: 'AMFI Mutual Fund Basics', url: 'https://www.amfiindia.com/' },
  rbi: { label: 'Reserve Bank of India (RBI)', url: 'https://www.rbi.org.in/' },
  cbicGst: { label: 'CBIC GST Portal (India)', url: 'https://www.gst.gov.in/' },
  incomeTax: { label: 'Income Tax Department of India', url: 'https://www.incometax.gov.in/' },
  dicgc: { label: 'DICGC Deposit Insurance', url: 'https://www.dicgc.org.in/' },
  who: { label: 'World Health Organization (BMI)', url: 'https://www.who.int/' },
  nist: { label: 'NIST Weights & Measures (SI Units)', url: 'https://www.nist.gov/pml/owm' },
};

function computeSip(monthly: number, annualRate: number, years: number) {
  const i = annualRate / 12 / 100;
  const n = years * 12;
  const value = monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  return { invested: monthly * n, value: Math.round(value) };
}

function computeEmi(principal: number, annualRate: number, years: number) {
  const r = annualRate / 12 / 100;
  const n = years * 12;
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return { emi: Math.round(emi), total: Math.round(emi * n), interest: Math.round(emi * n - principal) };
}

export const GUIDE_ENRICHMENTS: Record<string, GuideEnrichment> = {
  'sip-investment-guide': {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: '/images/guides/sip-investment-guide.webp',
      alt: 'Indian investor tracking monthly SIP mutual fund growth at a bright modern desk',
      caption: 'Consistent monthly SIP installments compound gradually at first, then accelerate sharply in later years.',
      width: 1200,
      height: 675,
    },
    conceptSteps: [
      'Choose a fixed monthly amount (₹)',
      'Units bought at that day’s NAV',
      'Returns compound every month',
      'Longer horizon grows wealth share',
    ],
    comparisonTable: {
      title: '₹5,000/Month SIP Growth Over Time (Illustrative 12% p.a.)',
      caption: 'Computed using the standard annuity-due monthly compounding formula.',
      headers: ['Tenure', 'Total Invested', 'Estimated Gain', 'Future Value'],
      rows: [5, 10, 15, 20].map(y => {
        const s = computeSip(5000, 12, y);
        return [`${y} Years`, `₹${s.invested.toLocaleString('en-IN')}`, `₹${(s.value - s.invested).toLocaleString('en-IN')}`, `₹${s.value.toLocaleString('en-IN')}`];
      }),
    },
    chart: {
      title: 'Invested Capital vs Illustrative Future Value',
      subtitle: 'Monthly SIP of ₹5,000 at an assumed 12% annual return',
      caption: 'Illustrative projection only—actual mutual fund returns fluctuate with markets.',
      primaryLabel: 'Total Invested',
      secondaryLabel: 'Future Value',
      valuePrefix: '₹',
      data: [5, 10, 15, 20].map(y => {
        const s = computeSip(5000, 12, y);
        return { label: `${y} Yrs`, value: s.invested, secondaryValue: s.value };
      }),
    },
    howToUseCalculator: {
      calculatorId: 'sip-calculator',
      calculatorLabel: 'SIP Calculator',
      steps: [
        'Open the DigiQuant SIP Calculator from the button below.',
        'Enter your comfortable monthly SIP amount in ₹ (for example, ₹5,000).',
        'Set a conservative expected annual return rate (%) and time horizon in years.',
        'Inspect the Invested vs Wealth Gain chart to test shorter vs longer periods.',
      ],
    },
    risksAndLimitations: [
      'Equity mutual fund SIPs carry market risk; principal value can decline during downturns.',
      'Returns shown in calculators assume a constant annual rate, whereas real market returns vary year to year.',
      'Capital gains tax and exit loads can reduce your final net redemption value.',
    ],
    extraFaqs: [
      { q: 'What is the minimum amount to start a SIP in India?', a: 'Many mutual fund schemes allow SIPs starting from ₹100 to ₹500 per month, depending on the specific fund house offer document.' },
      { q: 'Is SIP better than a Fixed Deposit?', a: 'They serve different goals: FDs offer predictable capital protection for short-term needs, while equity SIPs aim for higher long-term inflation-beating growth with market volatility.' },
    ],
    sources: [OFFICIAL_SOURCES.sebi, OFFICIAL_SOURCES.amfi],
    disclaimer: DEFAULT_DISCLAIMER,
  },

  'mutual-fund-guide': {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: '/images/guides/mutual-fund-guide.webp',
      alt: 'Editorial photograph of modern portfolio planning desk representing diversified mutual fund investing',
      caption: 'Diversification spreads risk across dozens of stocks, bonds, or money-market instruments inside a single fund.',
      width: 1200,
      height: 675,
    },
    conceptSteps: [
      'Investors pool money into a scheme',
      'Fund manager invests per mandate',
      'Daily NAV tracks portfolio value',
      'Units redeemed at prevailing NAV',
    ],
    comparisonTable: {
      title: 'Major Mutual Fund Types at a Glance',
      caption: 'Match fund volatility to your actual investment horizon.',
      headers: ['Category', 'Primary Assets', 'Typical Horizon', 'Risk Profile'],
      rows: [
        ['Equity Fund', 'Company stocks', '5–7+ Years', 'High'],
        ['Hybrid Fund', 'Stocks + Bonds', '3–5 Years', 'Moderate'],
        ['Debt Fund', 'Govt & Corp Bonds', '1–3 Years', 'Low to Moderate'],
        ['Index Fund', 'Benchmark constituents', '5+ Years', 'High (Passive)'],
      ],
    },
    chart: {
      title: '₹5,00,000 Lumpsum Illustration Across Assumed Rates (10 Years)',
      subtitle: 'Effect of annual return rate on 10-year compounding',
      caption: 'Mathematical comparison only; not a forecast of any specific fund.',
      primaryLabel: 'Projected Value (10 Yrs)',
      valuePrefix: '₹',
      data: [6, 8, 10, 12].map(r => ({
        label: `${r}% p.a.`,
        value: Math.round(500000 * Math.pow(1 + r / 100, 10)),
      })),
    },
    howToUseCalculator: {
      calculatorId: 'lumpsum-calculator',
      calculatorLabel: 'Lumpsum Calculator',
      steps: [
        'Open the DigiQuant Lumpsum Calculator.',
        'Enter your one-time investment amount in ₹.',
        'Test multiple assumed annual rates (e.g. 8%, 10%, 12%) to see conservative vs optimistic ranges.',
        'Compare the outcome with monthly investing using the SIP Calculator.',
      ],
    },
    risksAndLimitations: [
      'Mutual funds are subject to market, interest-rate, and credit risks depending on category.',
      'Past performance does not guarantee future returns.',
      'Expense ratios and applicable capital gains taxes lower net investor returns.',
    ],
    extraFaqs: [
      { q: 'Are mutual funds regulated in India?', a: 'Yes. Mutual funds in India are regulated by the Securities and Exchange Board of India (SEBI).' },
      { q: 'What is the difference between Growth and IDCW options?', a: 'Growth retains all profits inside the NAV to compound automatically; IDCW (Income Distribution cum Capital Withdrawal) pays out periodic distributions from the scheme.' },
    ],
    sources: [OFFICIAL_SOURCES.sebi, OFFICIAL_SOURCES.amfi],
    disclaimer: DEFAULT_DISCLAIMER,
  },

  'car-loan-emi-guide': {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: '/images/guides/car-loan-emi-guide.webp',
      alt: 'Modern family car and loan planning keys representing smart car loan EMI budgeting in India',
      caption: 'Longer car loan tenures reduce the monthly EMI but raise total interest paid on a depreciating vehicle.',
      width: 1200,
      height: 675,
    },
    conceptSteps: [
      'Subtract down payment from on-road price',
      'Ask for bank reducing balance APR',
      'Pick shortest comfortable tenure',
      'Factor fuel, insurance & servicing',
    ],
    comparisonTable: {
      title: '₹8,00,000 Car Loan at 9% p.a. — Impact of Tenure',
      caption: 'Reducing-balance calculation across common Indian car loan tenures.',
      headers: ['Tenure', 'Monthly EMI', 'Total Interest', 'Total Payable'],
      rows: [3, 4, 5, 7].map(y => {
        const e = computeEmi(800000, 9, y);
        return [`${y} Years`, `₹${e.emi.toLocaleString('en-IN')}`, `₹${e.interest.toLocaleString('en-IN')}`, `₹${e.total.toLocaleString('en-IN')}`];
      }),
    },
    chart: {
      title: 'Total Interest Paid on ₹8 Lakh Car Loan (9% p.a.)',
      subtitle: 'Comparing 3, 4, 5, and 7-year loan tenures',
      caption: 'Stretching tenure from 3 to 7 years more than doubles cumulative interest.',
      primaryLabel: 'Total Interest Paid',
      valuePrefix: '₹',
      data: [3, 4, 5, 7].map(y => ({ label: `${y} Years`, value: computeEmi(800000, 9, y).interest })),
    },
    howToUseCalculator: {
      calculatorId: 'car-emi-calculator',
      calculatorLabel: 'Car Loan EMI Calculator',
      steps: [
        'Enter your loan amount after subtracting your down payment.',
        'Choose Bank Reducing Rate (or Flat Rate if testing a dealer quote).',
        'Enter the annual interest rate (%) and compare 3, 4, and 5-year tenures.',
        'Review the monthly amortization table to track remaining principal.',
      ],
    },
    risksAndLimitations: [
      'Cars lose resale value over time, so heavy financing can create negative equity early in the loan.',
      'Processing fees, hypothecation charges, and optional add-ons raise effective borrowing cost.',
    ],
    extraFaqs: [
      { q: 'Does a 7-year car loan make financial sense?', a: 'Usually it increases total interest sharply and risks keeping you paying off an aging vehicle; 3 to 5 years is generally more balanced.' },
      { q: 'Should I bundle car insurance into the loan?', a: 'Adding annual insurance into a multi-year loan forces you to pay interest on insurance premiums; paying upfront is typically cheaper.' },
    ],
    sources: [OFFICIAL_SOURCES.rbi],
    disclaimer: DEFAULT_DISCLAIMER,
  },

  'home-loan-guide': {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: '/images/guides/home-loan-guide.webp',
      alt: 'Modern Indian family residence in warm natural sunlight symbolizing home loan ownership',
      caption: 'Over 15–25 year tenures, total interest can rival the borrowed principal unless managed with disciplined prepayments.',
      width: 1200,
      height: 675,
    },
    conceptSteps: [
      'Save down payment + stamp duty',
      'Check affordable EMI (≤35–40% income)',
      'Verify floating rate & KFS terms',
      'Prepay principal early to save lakhs',
    ],
    comparisonTable: {
      title: '₹40,00,000 Home Loan at 8.5% p.a. — Tenure Comparison',
      caption: 'Monthly reducing-balance installments for Indian housing loans.',
      headers: ['Tenure', 'Monthly EMI', 'Total Interest', 'Total Repaid'],
      rows: [10, 15, 20, 25].map(y => {
        const e = computeEmi(4000000, 8.5, y);
        return [`${y} Years`, `₹${e.emi.toLocaleString('en-IN')}`, `₹${e.interest.toLocaleString('en-IN')}`, `₹${e.total.toLocaleString('en-IN')}`];
      }),
    },
    chart: {
      title: 'Principal vs Cumulative Interest (₹40L @ 8.5%)',
      subtitle: 'How tenure drives total borrowing cost',
      caption: 'At 20 years, total interest (₹43.31L) surpasses the original ₹40L loan.',
      primaryLabel: 'Principal',
      secondaryLabel: 'Total Interest',
      valuePrefix: '₹',
      data: [10, 15, 20, 25].map(y => ({
        label: `${y} Yrs`,
        value: 4000000,
        secondaryValue: computeEmi(4000000, 8.5, y).interest,
      })),
    },
    howToUseCalculator: {
      calculatorId: 'home-loan-emi-calculator',
      calculatorLabel: 'Home Loan EMI Calculator',
      steps: [
        'Enter your sanctioned housing loan amount in ₹.',
        'Input the offered annual interest rate (%) and tenure in years.',
        'Inspect the Principal vs Interest chart and monthly schedule.',
        'Switch to the Loan Prepayment Calculator to measure savings from extra payments.',
      ],
    },
    risksAndLimitations: [
      'Floating interest rates move up and down with external benchmark resets (such as RBI repo rate changes).',
      'Stamp duty, registration, maintenance, and interiors add substantial upfront costs beyond down payment.',
    ],
    extraFaqs: [
      { q: 'What happens if interest rates rise on a floating home loan?', a: 'Lenders typically extend the remaining loan tenure while keeping your EMI constant, or allow you to request a higher EMI to finish on schedule.' },
      { q: 'Should I check affordability before house-hunting?', a: 'Yes—knowing your comfortable EMI budget upfront prevents overstretching household finances.' },
    ],
    sources: [OFFICIAL_SOURCES.rbi],
    disclaimer: DEFAULT_DISCLAIMER,
  },

  'gst-calculation-guide': {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: '/images/guides/gst-calculation-guide.webp',
      alt: 'Indian retail business counter preparing GST tax invoices with a calculator',
      caption: 'Intra-state GST bills divide the total tax equally into Central GST (CGST) and State GST (SGST).',
      width: 1200,
      height: 675,
    },
    conceptSteps: [
      'Identify taxable base vs MRP total',
      'Confirm official HSN/SAC GST slab',
      'Apply Exclusive or Inclusive formula',
      'Split CGST/SGST (same state) or IGST',
    ],
    comparisonTable: {
      title: '₹10,000 Base Amount Across Standard GST Slabs (Exclusive)',
      caption: 'Intra-state supply splits total GST equally into CGST and SGST.',
      headers: ['GST Slab', 'CGST (50%)', 'SGST (50%)', 'Total GST', 'Final Bill'],
      rows: [5, 12, 18, 28].map(r => {
        const tax = (10000 * r) / 100;
        return [`${r}%`, `₹${tax / 2}`, `₹${tax / 2}`, `₹${tax}`, `₹${(10000 + tax).toLocaleString('en-IN')}`];
      }),
    },
    chart: {
      title: 'Total Tax Added on ₹10,000 Base Price',
      subtitle: 'Comparison of 5%, 12%, 18%, and 28% GST slabs',
      caption: 'Excludes any applicable GST compensation cess.',
      primaryLabel: 'Total GST Amount',
      valuePrefix: '₹',
      data: [5, 12, 18, 28].map(r => ({ label: `${r}% Slab`, value: (10000 * r) / 100 })),
    },
    howToUseCalculator: {
      calculatorId: 'gst-calculator',
      calculatorLabel: 'GST Calculator',
      steps: [
        'Enter your base price or final invoice value in ₹.',
        'Select GST Exclusive (to add tax) or GST Inclusive (to extract tax from MRP).',
        'Tap 5%, 12%, 18%, or 28% (or type a custom rate).',
        'Read exact CGST, SGST, and net invoice totals immediately.',
      ],
    },
    risksAndLimitations: [
      'GST rates and HSN/SAC classifications can be revised by the GST Council.',
      'Composition scheme dealers and certain exempt services follow separate invoicing rules.',
    ],
    extraFaqs: [
      { q: 'What is the shortcut formula for removing 18% GST?', a: 'Divide the GST-inclusive total by 1.18 to get the exact taxable base value.' },
      { q: 'Can unregistered buyers claim Input Tax Credit (ITC)?', a: 'No. Only eligible GST-registered businesses meeting statutory conditions can claim ITC.' },
    ],
    sources: [OFFICIAL_SOURCES.cbicGst],
    disclaimer: DEFAULT_DISCLAIMER,
  },

  'income-tax-guide': {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: '/images/guides/income-tax-guide.webp',
      alt: 'Salaried professional reviewing Indian income tax regime documents and receipts at a clean wooden desk',
      caption: 'Compare your real eligible deductions under both regimes before selecting your filing option for the financial year.',
      width: 1200,
      height: 675,
    },
    conceptSteps: [
      'Separate fixed salary from total CTC',
      'List all eligible exemptions/deductions',
      'Compute tax under New & Old regimes',
      'Choose lower lawful tax liability',
    ],
    comparisonTable: {
      title: 'Structural Comparison: New Regime vs Old Regime',
      caption: 'Always verify current Financial Year slab rates on incometax.gov.in.',
      headers: ['Feature', 'New Tax Regime', 'Old Tax Regime'],
      rows: [
        ['Default Status', 'Default option', 'Optional (opt-in)'],
        ['Slab Structure', 'Lower progressive rates', 'Higher progressive rates'],
        ['80C / 80D / HRA Claims', 'Generally not allowed', 'Allowed with valid proofs'],
        ['Best Suited For', 'Few or no deductions', 'High HRA + 80C + Home Loan claims'],
      ],
    },
    chart: {
      title: 'Illustrative Annual CTC Breakdown (₹12,00,000 Example)',
      subtitle: 'Why gross monthly CTC differs from bank take-home pay',
      caption: 'Illustrative breakdown only; exact PF, tax, and allowances vary by employer.',
      primaryLabel: 'Annual Component',
      valuePrefix: '₹',
      data: [
        { label: 'Est. Take-Home', value: 960000 },
        { label: 'PF / Retirals', value: 144000 },
        { label: 'Est. Tax & Prof. Tax', value: 96000 },
      ],
    },
    howToUseCalculator: {
      calculatorId: 'salary-calculator',
      calculatorLabel: 'Salary / In-Hand Calculator',
      steps: [
        'Enter your annual CTC amount in ₹.',
        'Adjust PF contribution (%) and estimated tax/deduction percentage.',
        'Check your estimated monthly take-home pay and annual deduction summary.',
      ],
    },
    risksAndLimitations: [
      'Income tax slabs, standard deduction limits, and rebate thresholds change via Union Budgets.',
      'This guide covers general salaried concepts only—not business, NRI, or capital gains tax filing.',
    ],
    extraFaqs: [
      { q: 'Can salaried employees switch regimes every year?', a: 'Eligible individuals without business/professional income can generally choose between regimes each year when filing their ITR.' },
      { q: 'What documents prove deductions under the Old Regime?', a: 'Rent receipts/PAN of landlord (HRA), insurance premium receipts (80D), investment proofs (80C), and lender interest certificates.' },
    ],
    sources: [OFFICIAL_SOURCES.incomeTax],
    disclaimer: DEFAULT_DISCLAIMER,
  },
};

function buildDefaultEnrichment(slug: string, title: string, calcId: string, calcLabel: string, caption: string, table: GuideComparisonTable, chart: GuideChartSpec, steps: string[], risks: string[], extraFaqs: Array<{ q: string; a: string }>, sources: GuideSource[]): GuideEnrichment {
  return {
    status: 'published',
    lastReviewedDate: '2026-12-23',
    featuredImage: {
      src: `/images/guides/${slug}.webp`,
      alt: `Editorial photograph illustrating ${title}`,
      caption,
      width: 1200,
      height: 675,
    },
    conceptSteps: steps,
    comparisonTable: table,
    chart,
    howToUseCalculator: {
      calculatorId: calcId,
      calculatorLabel: calcLabel,
      steps: [
        `Open the DigiQuant ${calcLabel} using the button below.`,
        'Review the pre-loaded baseline values to see how the formula responds.',
        'Replace them with your own actual figures and compare multiple scenarios.',
      ],
    },
    risksAndLimitations: risks,
    extraFaqs,
    sources,
    disclaimer: DEFAULT_DISCLAIMER,
  };
}

Object.assign(GUIDE_ENRICHMENTS, {
  'fd-and-rd-guide': buildDefaultEnrichment(
    'fd-and-rd-guide', 'FD & RD Maturity Guide', 'fd-calculator', 'FD Calculator',
    'Verified quarterly-compounding comparison for ₹2L FD vs ₹5,000/mo RD at 7% p.a.',
    {
      title: 'FD vs RD Side-by-Side Comparison', caption: 'Both earn quarterly compounding at most Indian banks.',
      headers: ['Feature', 'Fixed Deposit (FD)', 'Recurring Deposit (RD)'],
      rows: [
        ['Deposit Pattern', 'One-time lump sum', 'Fixed monthly installment'],
        ['Compounding', 'Quarterly (typical)', 'Quarterly (typical)'],
        ['Example Total In', '₹2,00,000 once', '₹1,80,000 (₹5k × 36 mo)'],
        ['Example Maturity (7%)', '₹2,82,956 (5 yrs)', '₹2,00,686 (3 yrs)'],
      ],
    },
    {
      title: 'Invested vs Maturity Amount (7% p.a.)', subtitle: 'Quarterly compounding comparison',
      caption: 'Illustrative bank rates; verify exact rates on your bank website.',
      primaryLabel: 'Total Deposited', secondaryLabel: 'Maturity Value', valuePrefix: '₹',
      data: [
        { label: 'FD (5 Yrs)', value: 200000, secondaryValue: 282956 },
        { label: 'RD (3 Yrs)', value: 180000, secondaryValue: 200686 },
      ],
    },
    ['Choose FD for lump sum or RD for monthly saving', 'Select cumulative vs payout mode', 'Check premature withdrawal terms', 'Account for tax on interest'],
    ['FD/RD interest is taxable at your income tax slab rate.', 'Premature withdrawal may trigger a small interest rate penalty.'],
    [
      { q: 'Are bank FDs insured in India?', a: 'Eligible deposits are covered by DICGC insurance up to statutory limits per depositor per bank.' },
      { q: 'Does TDS apply on FD interest?', a: 'Banks may deduct TDS when annual interest crosses statutory threshold limits unless eligible exemption forms are submitted.' },
    ],
    [OFFICIAL_SOURCES.rbi, OFFICIAL_SOURCES.dicgc]
  ),
  'compound-interest-guide': buildDefaultEnrichment(
    'compound-interest-guide', 'Compound Interest Guide', 'compound-interest-calculator', 'Compound Interest Calculator',
    'Higher compounding frequency produces slightly greater effective annual returns on the same nominal rate.',
    {
      title: '₹1,00,000 at 10% p.a. for 5 Years', caption: 'Exact comparison across compounding frequencies.',
      headers: ['Method', 'Frequency/Yr', 'Final Value', 'Interest Earned'],
      rows: [
        ['Simple Interest', '—', '₹1,50,000', '₹50,000'],
        ['Annual Compound', '1', '₹1,61,051', '₹61,051'],
        ['Quarterly Compound', '4', '₹1,63,862', '₹63,862'],
        ['Monthly Compound', '12', '₹1,64,531', '₹64,531'],
      ],
    },
    {
      title: '₹1,00,000 Growth After 5 Years (10% p.a.)', subtitle: 'Simple vs Compound frequencies',
      caption: 'Monthly compounding earns ₹14,531 more than Simple Interest over 5 years.',
      primaryLabel: 'Final Value', valuePrefix: '₹',
      data: [
        { label: 'Simple', value: 150000 },
        { label: 'Annual', value: 161051 },
        { label: 'Quarterly', value: 163862 },
        { label: 'Monthly', value: 164531 },
      ],
    },
    ['Start with principal P', 'Add periodic interest earned', 'Earn interest on interest next cycle', 'Time multiplies total gain'],
    ['Compounding also accelerates high-interest debt if unpaid.', 'Inflation and taxes reduce real compounded purchasing power.'],
    [
      { q: 'What is the difference between nominal rate and APY?', a: 'APY (Effective Annual Yield) reflects the actual yearly growth after including compounding frequency.' },
      { q: 'Where does the Rule of 72 work best?', a: 'It provides a close mental estimate for steady annual compound rates between 6% and 12%.' },
    ],
    [OFFICIAL_SOURCES.rbi, OFFICIAL_SOURCES.sebi]
  ),
  'personal-loan-guide': buildDefaultEnrichment(
    'personal-loan-guide', 'Personal Loan Guide', 'personal-loan-emi-calculator', 'Personal Loan EMI Calculator',
    'Always evaluate all-in APR and Key Fact Statement charges before accepting an unsecured personal loan.',
    {
      title: '₹5,00,000 Personal Loan at 12% p.a.', caption: 'Comparing repayment cost across 2, 3, and 5 years.',
      headers: ['Tenure', 'Monthly EMI', 'Total Interest', 'Total Repaid'],
      rows: [2, 3, 5].map(y => {
        const e = computeEmi(500000, 12, y);
        return [`${y} Years`, `₹${e.emi.toLocaleString('en-IN')}`, `₹${e.interest.toLocaleString('en-IN')}`, `₹${e.total.toLocaleString('en-IN')}`];
      }),
    },
    {
      title: 'Interest Cost by Tenure (₹5L @ 12% p.a.)', subtitle: 'Shorter tenure reduces total cost steeply',
      caption: 'Excludes processing fees and GST on fees.',
      primaryLabel: 'Total Interest', valuePrefix: '₹',
      data: [2, 3, 5].map(y => ({ label: `${y} Years`, value: computeEmi(500000, 12, y).interest })),
    },
    ['Check credit score & eligibility', 'Read Key Fact Statement (APR)', 'Compare total rupee repayment', 'Plan timely auto-debit EMIs'],
    ['Missed EMIs trigger late fees and damage your credit score.', 'App-based instant loans often carry higher effective APR than bank loans.'],
    [
      { q: 'Does a personal loan need collateral?', a: 'No—personal loans are unsecured and evaluated based on income and credit history.' },
      { q: 'How can I check if refinancing saves money?', a: 'Compare remaining interest savings against the new processing fee plus any foreclosure charges.' },
    ],
    [OFFICIAL_SOURCES.rbi]
  ),
  'bike-and-tractor-emi-guide': buildDefaultEnrichment(
    'bike-and-tractor-emi-guide', 'Bike & Tractor Loan EMI Guide', 'bike-emi-calculator', 'Bike EMI Calculator',
    'A 10% showroom flat rate over 24 months corresponds to roughly 18.16% effective bank reducing balance interest.',
    {
      title: 'Flat Rate vs Reducing Rate (₹1,00,000, 24 Months)', caption: 'Direct comparison at the same quoted 10% rate.',
      headers: ['Method', 'Monthly EMI', 'Total Interest', 'Effective APR'],
      rows: [
        ['10% Bank Reducing', '₹4,614', '₹10,748', '10.00% p.a.'],
        ['10% Showroom Flat', '₹5,000', '₹20,000', '~18.16% p.a.'],
      ],
    },
    {
      title: 'Total Interest on ₹1,00,000 (24 Months)', subtitle: '10% Reducing vs 10% Flat Rate',
      caption: 'Flat rate charges interest on the full original loan throughout the tenure.',
      primaryLabel: 'Total Interest', valuePrefix: '₹',
      data: [
        { label: '10% Reducing', value: 10748 },
        { label: '10% Flat', value: 20000 },
      ],
    },
    ['Ask whether quote is Flat or Reducing', 'Compare total rupees repaid', 'Check documentation & RC charges', 'Collect NOC after closing loan'],
    ['Low-down-payment showroom schemes may bundle extra processing fees.', 'Missing vehicle EMIs can affect credit scores and repossession rights.'],
    [
      { q: 'Is flat rate ever better than reducing rate?', a: 'Only if the total rupee repayment (principal + interest + fees) is actually lower than competing bank offers.' },
      { q: 'Do tractor loans support seasonal payments?', a: 'Some agricultural lenders offer half-yearly or harvest-linked repayment schedules—verify with your bank.' },
    ],
    [OFFICIAL_SOURCES.rbi]
  ),
  'emergency-fund-guide': buildDefaultEnrichment(
    'emergency-fund-guide', 'Emergency Fund Guide', 'emergency-fund-calculator', 'Emergency Fund Calculator',
    'Target 6 months of essential household expenses (9–12 months for variable or single-income earners).',
    {
      title: 'Target Reserve for ₹40,000/Month Essential Bills', caption: 'Adjust months of coverage based on job stability.',
      headers: ['Coverage', 'Target Amount', 'Best For'],
      rows: [
        ['3 Months', '₹1,20,000', 'Starter safety goal'],
        ['6 Months', '₹2,40,000', 'Dual-income salaried households'],
        ['9 Months', '₹3,60,000', 'Single-income households'],
        ['12 Months', '₹4,80,000', 'Freelancers & business owners'],
      ],
    },
    {
      title: 'Emergency Buffer Targets (₹40,000/mo Essentials)', subtitle: 'Scaled by months of income protection',
      caption: 'Keep in instant-access bank savings or sweep-in FDs.',
      primaryLabel: 'Target Reserve', valuePrefix: '₹',
      data: [3, 6, 9, 12].map(m => ({ label: `${m} Months`, value: 40000 * m })),
    },
    ['List only mandatory monthly bills', 'Exclude discretionary spending', 'Multiply by 6–12 months', 'Park in safe liquid accounts'],
    ['Do not invest emergency reserves in volatile equity stocks.', 'Inflation raises living costs—recheck your target every year.'],
    [
      { q: 'Should EMIs be included in essential expenses?', a: 'Yes—mandatory loan EMIs must be counted so you never default during an emergency.' },
      { q: 'When should I use my emergency fund?', a: 'Strictly for true unexpected crises such as job loss, urgent healthcare, or essential repairs.' },
    ],
    [OFFICIAL_SOURCES.rbi, OFFICIAL_SOURCES.dicgc]
  ),
  'retirement-planning-guide': buildDefaultEnrichment(
    'retirement-planning-guide', 'Retirement Planning Guide', 'retirement-corpus-calculator', 'Retirement Corpus Calculator',
    'Even steady 6% inflation triples monthly expenses over a 20-year horizon.',
    {
      title: 'Impact of 6% Inflation on ₹50,000/Month Lifestyle', caption: 'Compound expense escalation over time.',
      headers: ['Years Away', 'Future Monthly Cost', 'Multiplier'],
      rows: [0, 10, 15, 20, 25].map(y => {
        const f = Math.round(50000 * Math.pow(1.06, y));
        return [`${y} Years`, `₹${f.toLocaleString('en-IN')}`, `${Math.pow(1.06, y).toFixed(2)}×`];
      }),
    },
    {
      title: 'Future Monthly Expense Needed (6% Inflation)', subtitle: 'Starting from ₹50,000/month today',
      caption: 'Illustrative projection assuming constant 6% annual inflation.',
      primaryLabel: 'Monthly Expense', valuePrefix: '₹',
      data: [0, 10, 15, 20, 25].map(y => ({ label: `Yr ${y}`, value: Math.round(50000 * Math.pow(1.06, y)) })),
    },
    ['Estimate current monthly bills', 'Inflate bills to retirement age', 'Project required post-retirement corpus', 'Automate Step-Up SIPs early'],
    ['Medical inflation often exceeds general household inflation.', 'Sequence-of-returns risk matters sharply right around retirement age.'],
    [
      { q: 'Should I assume equity returns after retirement?', a: 'Many retirees gradually shift a portion of corpus into lower-volatility debt instruments to stabilize withdrawals.' },
      { q: 'Is EPF alone enough for retirement?', a: 'Depending on lifestyle and longevity, EPF alone may fall short—supplementing with dedicated investments helps close the gap.' },
    ],
    [OFFICIAL_SOURCES.sebi, OFFICIAL_SOURCES.amfi]
  ),
  'inflation-and-purchasing-power-guide': buildDefaultEnrichment(
    'inflation-and-purchasing-power-guide', 'Inflation & Purchasing Power Guide', 'inflation-calculator', 'Inflation Calculator',
    'At 6% annual inflation, ₹1,00,000 today buys roughly ₹31,180 worth of goods after 20 years.',
    {
      title: 'Real Buying Power of ₹1,00,000 at 6% Annual Inflation', caption: 'Present-value erosion assuming constant 6% inflation.',
      headers: ['Year', 'Nominal Cash', 'Real Buying Power', '% Lost'],
      rows: [0, 5, 10, 20].map(y => {
        const pv = Math.round(100000 / Math.pow(1.06, y));
        return [`Year ${y}`, '₹1,00,000', `₹${pv.toLocaleString('en-IN')}`, `${(100 - pv / 1000).toFixed(0)}%`];
      }),
    },
    {
      title: 'Erosion of ₹1,00,000 Purchasing Power (6% Inflation)', subtitle: 'What idle cash buys in today’s rupees',
      caption: 'Mathematical illustration only.',
      primaryLabel: 'Real Value (Today’s ₹)', valuePrefix: '₹',
      data: [0, 5, 10, 20].map(y => ({ label: `Year ${y}`, value: Math.round(100000 / Math.pow(1.06, y)) })),
    },
    ['Check current cost of goal', 'Apply conservative inflation rate', 'Compare post-tax return vs inflation', 'Adjust savings rate yearly'],
    ['Headline inflation differs from personal healthcare or education inflation.', 'Future inflation rates are uncertain and fluctuate across economic cycles.'],
    [
      { q: 'Why is real return more important than headline return?', a: 'Because only return earned ABOVE inflation and taxes genuinely grows your lifestyle purchasing power.' },
      { q: 'Does inflation hurt borrowers or savers more?', a: 'Inflation erodes idle cash savers, while fixed-rate borrowers repay future EMIs with slightly less-valuable rupees.' },
    ],
    [OFFICIAL_SOURCES.rbi]
  ),
  'credit-card-payoff-guide': buildDefaultEnrichment(
    'credit-card-payoff-guide', 'Credit Card Payoff Guide', 'credit-card-payoff-calculator', 'Credit Card Payoff Calculator',
    'Paying a fixed ₹5,000/month on ₹50,000 debt at 36% APR takes 13 months and ₹10,338 in interest.',
    {
      title: 'Paying Off ₹50,000 at 36% APR — Payment Speed Comparison', caption: 'Higher fixed monthly payments slash both time and interest.',
      headers: ['Monthly Payment', 'Months to Clear', 'Interest Paid'],
      rows: [
        ['₹3,000 / mo', '23 Months', '₹19,938'],
        ['₹5,000 / mo', '13 Months', '₹10,338'],
        ['₹10,000 / mo', '6 Months', '₹5,050'],
      ],
    },
    {
      title: 'Total Interest on ₹50,000 Card Debt (36% APR)', subtitle: 'Comparing ₹3k, ₹5k, and ₹10k monthly payments',
      caption: 'Excludes GST on interest and late fees.',
      primaryLabel: 'Total Interest', valuePrefix: '₹',
      data: [
        { label: '₹3k/mo', value: 19938 },
        { label: '₹5k/mo', value: 10338 },
        { label: '₹10k/mo', value: 5050 },
      ],
    },
    ['Stop new revolving spending', 'Check exact annual APR on statement', 'Commit a fixed aggressive payment', 'Track balance drop monthly'],
    ['Card interest and processing charges attract applicable GST in India.', 'High utilization ratios can temporarily lower credit scores.'],
    [
      { q: 'Should I break an FD to clear 36% card debt?', a: 'Mathematically, paying off 36% debt saves far more than a ~7% FD earns—just keep a small emergency cash buffer.' },
      { q: 'How does the interest-free grace period work?', a: 'It applies only when the previous billing cycle Total Amount Due is paid in full on time.' },
    ],
    [OFFICIAL_SOURCES.rbi]
  ),
  'cagr-vs-xirr-guide': buildDefaultEnrichment(
    'cagr-vs-xirr-guide', 'CAGR vs XIRR Guide', 'cagr-calculator', 'CAGR Calculator',
    'CAGR works for single lump-sum investments; XIRR works for monthly SIPs and irregular cash flows.',
    {
      title: 'CAGR vs XIRR: Quick Selection Guide', caption: 'Both express annualized percentage returns.',
      headers: ['Criteria', 'CAGR', 'XIRR'],
      rows: [
        ['Cash Flows', '1 buy + 1 end value', 'Unlimited dated inflows/outflows'],
        ['Best For', 'Lump sum, FD, property', 'SIP, STP, active stock trades'],
        ['Date Handling', 'Total years only', 'Exact calendar dates'],
      ],
    },
    {
      title: 'Simple Average vs True Compounded CAGR', subtitle: '₹1,00,000 doubling to ₹2,00,000 over 5 years',
      caption: 'Simple average (20%) overstates actual annualized growth (14.87%).',
      primaryLabel: 'Annual Rate (%)', valueSuffix: '%',
      data: [
        { label: 'Simple Avg', value: 20 },
        { label: 'True CAGR', value: 14.87 },
      ],
    },
    ['Check number of transaction dates', 'Use negative signs for outflows', 'Compare equal time windows', 'Pair with volatility review'],
    ['Neither metric predicts future returns or accounts for investment risk.', 'Short horizons under 1 year can show misleading annualized XIRR spikes.'],
    [
      { q: 'Can XIRR be negative?', a: 'Yes—if your current value plus redemptions is lower than your invested cash flows, XIRR will be negative.' },
      { q: 'Which metric matches mutual fund app portfolios?', a: 'Most Indian investment platforms display XIRR at the portfolio level for SIP accuracy.' },
    ],
    [OFFICIAL_SOURCES.amfi, OFFICIAL_SOURCES.sebi]
  ),
  'rent-vs-buy-guide': buildDefaultEnrichment(
    'rent-vs-buy-guide', 'Rent vs Buy Home Guide', 'rent-vs-buy-calculator', 'Rent vs Buy Calculator',
    'Comparing net rental yield (~4.4%) directly against mortgage interest (~8.5%) frames the financial trade-off.',
    {
      title: 'Buying vs Renting in Indian Cities', caption: 'Evaluate both financial math and lifestyle needs.',
      headers: ['Factor', 'Buying a Home', 'Renting + Investing'],
      rows: [
        ['Upfront Cash', '10–25% + stamp duty', 'Security deposit (refundable)'],
        ['Monthly Outflow', 'EMI + maintenance + tax', 'Rent (invest the difference)'],
        ['Flexibility', 'Lower (selling takes time)', 'High mobility'],
      ],
    },
    {
      title: 'Net Rental Yield vs Home Loan Interest', subtitle: '₹50L flat renting for ₹20,000/month (₹20k annual maint.)',
      caption: 'Yield gap shows why investing the EMI-minus-rent surplus matters.',
      primaryLabel: 'Annual Rate (%)', valueSuffix: '%',
      data: [
        { label: 'Net Yield', value: 4.4 },
        { label: 'Gross Yield', value: 4.8 },
        { label: 'Home Loan', value: 8.5 },
      ],
    },
    ['Compare monthly EMI vs rent', 'Include stamp duty & repairs', 'Test property appreciation honestly', 'Stay disciplined investing surplus'],
    ['Property appreciation varies wildly by micro-location and is never guaranteed.', 'Renting only wins financially if the saved difference is actually invested.'],
    [
      { q: 'What hidden costs do homebuyers often forget?', a: 'Stamp duty, registration, legal checks, society maintenance, property tax, and long-term interior upkeep.' },
      { q: 'When does buying usually pull ahead?', a: 'Typically over long 10+ year stays when annual rent increases and steady property appreciation accumulate.' },
    ],
    [OFFICIAL_SOURCES.rbi]
  ),
  'business-margin-and-break-even-guide': buildDefaultEnrichment(
    'business-margin-and-break-even-guide', 'Margin & Break-Even Guide', 'break-even-calculator', 'Break-Even Calculator',
    'Selling at ₹1,200 with ₹700 variable cost gives ₹500 contribution per unit—breaking even at 200 units.',
    {
      title: 'Markup vs Profit Margin — Common Examples', caption: 'Markup uses cost as base; Margin uses selling price as base.',
      headers: ['Cost', 'Selling Price', 'Markup %', 'Profit Margin %'],
      rows: [
        ['₹100', '₹125', '25.0%', '20.0%'],
        ['₹100', '₹150', '50.0%', '33.3%'],
        ['₹100', '₹200', '100.0%', '50.0%'],
        ['₹700', '₹1,200', '71.4%', '41.7%'],
      ],
    },
    {
      title: 'Markup % vs Profit Margin % (Same Price)', subtitle: 'Why mixing the two hurts pricing decisions',
      caption: 'Profit margin is always lower than markup for positive profit.',
      primaryLabel: 'Markup %', secondaryLabel: 'Margin %', valueSuffix: '%',
      data: [
        { label: '₹100→125', value: 25, secondaryValue: 20 },
        { label: '₹100→150', value: 50, secondaryValue: 33.3 },
        { label: '₹100→200', value: 100, secondaryValue: 50 },
      ],
    },
    ['Separate fixed & variable costs', 'Find unit contribution margin', 'Divide fixed cost by contribution', 'Check discount impact before sales'],
    ['Excludes GST liability differences, returns/damage, and marketing acquisition costs.', 'Pricing must also respect competitor demand and inventory turnover.'],
    [
      { q: 'What lowers my break-even point fastest?', a: 'Reducing fixed overheads, lowering supplier variable cost, or increasing net selling price.' },
      { q: 'Should GST be included inside margin math?', a: 'No—calculate business profit margin on taxable (ex-GST) revenue and costs.' },
    ],
    [OFFICIAL_SOURCES.cbicGst]
  ),
  'bmi-and-healthy-weight-guide': buildDefaultEnrichment(
    'bmi-and-healthy-weight-guide', 'BMI, BMR & Calorie Guide', 'bmi-calculator', 'BMI Calculator',
    'Adult WHO BMI screening zones paired with Mifflin-St Jeor resting energy (BMR) estimation.',
    {
      title: 'WHO Adult BMI Screening Categories', caption: 'Clinical evaluations may vary by age, ethnicity, and muscle mass.',
      headers: ['BMI Range', 'Category', 'Notes'],
      rows: [
        ['Below 18.5', 'Underweight', 'Consult healthcare provider if unintentional'],
        ['18.5 – 24.9', 'Normal Weight', 'General healthy screening range'],
        ['25.0 – 29.9', 'Overweight', 'Review waist, activity & diet'],
        ['30.0 & Above', 'Obese', 'Higher cardiometabolic risk screening'],
      ],
    },
    {
      title: 'Daily Energy Reference (30y Male, 70 kg, 175 cm)', subtitle: 'Mifflin-St Jeor BMR scaled by activity level',
      caption: 'General nutritional estimate only; not medical advice.',
      primaryLabel: 'Estimated kcal/day', valueSuffix: ' kcal',
      data: [
        { label: 'Resting BMR', value: 1649 },
        { label: 'Sedentary', value: 1979 },
        { label: 'Moderate', value: 2556 },
      ],
    },
    ['Measure height & weight accurately', 'Compute BMI & BMR', 'Check waist circumference too', 'Consult a doctor for advice'],
    ['BMI cannot distinguish dense muscle from body fat.', 'Children, pregnant women, and seniors require specialized clinical assessment.'],
    [
      { q: 'Is BMI different for Indian adults?', a: 'Many public health guidelines evaluate tighter cutoffs for South Asian populations—ask a qualified physician.' },
      { q: 'Should I eat below my resting BMR?', a: 'Extreme calorie restriction can be unsafe; consult a registered dietitian for sustainable plans.' },
    ],
    [OFFICIAL_SOURCES.who]
  ),
  'percentage-and-discount-guide': buildDefaultEnrichment(
    'percentage-and-discount-guide', 'Percentage & Discount Guide', 'percentage-calculator', 'Percentage Calculator',
    'Stacked festival discounts apply sequentially on the reduced subtotal—not added directly together.',
    {
      title: 'Stacked Discount Reality Check (₹2,000 MRP)', caption: 'Two sequential discounts never add directly.',
      headers: ['Offer Shown', 'Naive Guess', 'True Discount', 'Final Price'],
      rows: [
        ['20% + 10% Off', '30%', '28.0%', '₹1,440'],
        ['30% + 10% Off', '40%', '37.0%', '₹1,260'],
        ['50% + 20% Off', '70%', '60.0%', '₹800'],
      ],
    },
    {
      title: 'Naive Sum vs True Stacked Discount %', subtitle: 'How sequential percentage discounts actually work',
      caption: 'Second coupon applies on the already-reduced price.',
      primaryLabel: 'Naive Sum %', secondaryLabel: 'Actual % Off', valueSuffix: '%',
      data: [
        { label: '20%+10%', value: 30, secondaryValue: 28 },
        { label: '30%+10%', value: 40, secondaryValue: 37 },
        { label: '50%+20%', value: 70, secondaryValue: 60 },
      ],
    },
    ['Identify the base amount (100%)', 'Convert % to decimal (÷ 100)', 'Multiply sequentially for stacked sales', 'Verify final invoice with GST'],
    ['Check whether GST applies before or after trade discount on commercial invoices.', 'Always follow official board rules when converting CGPA to percentage.'],
    [
      { q: 'Why does +50% followed by -50% not return to 100?', a: '100 grows to 150 (+50%), then drops by 75 (-50% of 150) to leave 75.' },
      { q: 'How do I calculate discount percentage from two prices?', a: 'Divide (MRP − Sale Price) by MRP and multiply by 100.' },
    ],
    [OFFICIAL_SOURCES.nist]
  ),
  'currency-and-unit-conversion-guide': buildDefaultEnrichment(
    'currency-and-unit-conversion-guide', 'Currency & Unit Conversion Guide', 'currency-converter', 'Currency Converter',
    'Verified SI & Indian land area benchmarks alongside live public exchange rate cross-conversion.',
    {
      title: 'Essential Verified Conversion Reference', caption: 'Standard NIST/SI definitions and binary computing base.',
      headers: ['Conversion', 'Exact / Reference Factor', 'Notes'],
      rows: [
        ['1 Acre', '43,560 sq ft (4,840 Gaj)', 'Standard international acre'],
        ['1 Hectare', '10,000 sq m (~2.471 Acres)', 'SI land area unit'],
        ['100 km/h', '62.137 mph (27.78 m/s)', 'Road speed conversion'],
        ['1 GB (Binary)', '1,024 MB', 'OS memory/storage standard'],
      ],
    },
    {
      title: 'Common Speed Equivalents (Equal to 100 km/h)', subtitle: 'Verified kinematic unit equivalents',
      caption: 'Exact physical unit factors from SI/NIST definitions.',
      primaryLabel: 'Equivalent Value',
      data: [
        { label: 'km/h', value: 100 },
        { label: 'mph', value: 62.14 },
        { label: 'knots', value: 54 },
        { label: 'm/s', value: 27.78 },
      ],
    },
    ['Enter the quantity to convert', 'Select source and target units', 'Click Refresh for live FX rates', 'Check bank forex markup separately'],
    ['Live FX quotes show mid-market rates—banks/cards add spread and taxes.', 'Regional Indian land units like Bigha vary by state; verify registered deed sq ft.'],
    [
      { q: 'How often does the Currency Converter refresh?', a: 'Rates load automatically from live public FX APIs, cache for 1 hour locally, and can be updated anytime via Refresh.' },
      { q: 'What is 1 Gaj in square feet?', a: '1 Gaj equals 1 Square Yard, which is exactly 9 square feet.' },
    ],
    [OFFICIAL_SOURCES.nist, OFFICIAL_SOURCES.rbi]
  ),
});

const IN_ARTICLE_IMAGES: Record<string, GuideFeaturedImage> = {
  'sip-investment-guide': {
    src: '/images/guides/compound-interest-guide.webp',
    alt: 'Stacked brass coins beside a sprouting seedling symbolizing long-term SIP compounding',
    caption: 'Regular monthly contributions compound steadily—early years build the base while later years drive most of the gain.',
    width: 1200,
    height: 675,
  },
  'mutual-fund-guide': {
    src: '/images/guides/cagr-vs-xirr-guide.webp',
    alt: 'Financial analyst reviewing upward growth curves on a laptop in a sunlit office',
    caption: 'Track SIP portfolios using XIRR and review funds annually against their benchmark index rather than monthly noise.',
    width: 1200,
    height: 675,
  },
  'car-loan-emi-guide': {
    src: '/images/articles/everyday.webp',
    alt: 'Indian family kitchen counter with notepad, calculator, and car keys during morning budgeting',
    caption: 'Budget fuel, insurance, and annual servicing alongside your monthly car EMI before signing the loan agreement.',
    width: 1200,
    height: 675,
  },
  'home-loan-guide': {
    src: '/images/guides/rent-vs-buy-guide.webp',
    alt: 'Contemporary sunlit Indian residential apartment street framed by green trees',
    caption: 'Evaluate total ownership cost—including down payment, stamp duty, and maintenance—against realistic neighborhood rents.',
    width: 1200,
    height: 675,
  },
  'gst-calculation-guide': {
    src: '/images/guides/business-margin-and-break-even-guide.webp',
    alt: 'Indian small business owner checking packaged inventory and pricing in a sunlit warehouse',
    caption: 'Always separate GST from selling prices when calculating true gross profit margin on business inventory.',
    width: 1200,
    height: 675,
  },
  'income-tax-guide': {
    src: '/images/guides/fd-and-rd-guide.webp',
    alt: 'Indian couple reviewing bank passbooks and household savings records at a wooden table',
    caption: 'Organize salary slips, FD interest certificates, and eligible investment proofs before selecting your tax regime.',
    width: 1200,
    height: 675,
  },
  'fd-and-rd-guide': {
    src: '/images/guides/emergency-fund-guide.webp',
    alt: 'Glass savings jar with folded Indian rupee notes beside an umbrella and warm desk lamp',
    caption: 'Ladder short-term FDs or keep liquid emergency reserves separate so urgent needs never break long-term deposits.',
    width: 1200,
    height: 675,
  },
  'compound-interest-guide': {
    src: '/images/guides/sip-investment-guide.webp',
    alt: 'Investor monitoring monthly compounding investments on a laptop desk',
    caption: 'Pairing compounding time with automated monthly deposits accelerates long-term goal attainment.',
    width: 1200,
    height: 675,
  },
  'personal-loan-guide': {
    src: '/images/guides/credit-card-payoff-guide.webp',
    alt: 'Scissors beside a plain credit card, brass pen, and blank budget notebook',
    caption: 'Compare the all-in personal loan APR against revolving credit card interest before consolidating balances.',
    width: 1200,
    height: 675,
  },
  'bike-and-tractor-emi-guide': {
    src: '/images/guides/car-loan-emi-guide.webp',
    alt: 'Vehicle ownership keys and monthly EMI budget review on a clean desk',
    caption: 'Always request the effective bank reducing-balance rate alongside any showroom flat-rate quote.',
    width: 1200,
    height: 675,
  },
  'emergency-fund-guide': {
    src: '/images/guides/fd-and-rd-guide.webp',
    alt: 'Family checking bank passbooks and savings balance at home over chai',
    caption: 'Keep emergency reserves in instant-access bank accounts or sweep-in FDs rather than volatile stocks.',
    width: 1200,
    height: 675,
  },
  'retirement-planning-guide': {
    src: '/images/guides/compound-interest-guide.webp',
    alt: 'Ascending stacks of brass coins and a small plant in golden sunlight',
    caption: 'Starting retirement contributions a decade earlier drastically reduces the monthly savings required later.',
    width: 1200,
    height: 675,
  },
  'inflation-and-purchasing-power-guide': {
    src: '/images/guides/retirement-planning-guide.webp',
    alt: 'Retired Indian couple walking peacefully along a sunlit tree-lined park path',
    caption: 'Plan retirement goals in future inflation-adjusted rupees so living standards remain comfortable decades ahead.',
    width: 1200,
    height: 675,
  },
  'credit-card-payoff-guide': {
    src: '/images/guides/personal-loan-guide.webp',
    alt: 'Young professional consulting a bank advisor about structured repayment terms',
    caption: 'A fixed payoff plan—or lower-rate structured loan—stops high revolving APR from trapping cash flow.',
    width: 1200,
    height: 675,
  },
  'cagr-vs-xirr-guide': {
    src: '/images/guides/mutual-fund-guide.webp',
    alt: 'Modern desk workspace representing diversified mutual fund evaluation',
    caption: 'Use CAGR for single lump-sum investments and XIRR whenever cash enters or exits on multiple calendar dates.',
    width: 1200,
    height: 675,
  },
  'rent-vs-buy-guide': {
    src: '/images/guides/home-loan-guide.webp',
    alt: 'Contemporary family home bathed in warm sunlight representing long-term ownership',
    caption: 'Balance monthly EMI comfort with mobility needs before choosing to buy over renting and investing the difference.',
    width: 1200,
    height: 675,
  },
  'business-margin-and-break-even-guide': {
    src: '/images/guides/gst-calculation-guide.webp',
    alt: 'Business counter calculating GST-compliant pricing and invoices',
    caption: 'Compute break-even volume and profit margin on ex-GST revenue so tax pass-through never inflates expected profit.',
    width: 1200,
    height: 675,
  },
  'bmi-and-healthy-weight-guide': {
    src: '/images/guides/retirement-planning-guide.webp',
    alt: 'Healthy senior couple walking briskly outdoors in morning sunlight',
    caption: 'Combine BMI screening with daily movement, balanced nutrition, and periodic checkups with a qualified doctor.',
    width: 1200,
    height: 675,
  },
  'percentage-and-discount-guide': {
    src: '/images/articles/mathematics.webp',
    alt: 'Open grid-paper notebook with fountain pen, compass, triangle, and scientific calculator',
    caption: 'Always identify the exact 100% base value before applying sequential discounts, tax additions, or exam marks ratios.',
    width: 1200,
    height: 675,
  },
  'currency-and-unit-conversion-guide': {
    src: '/images/articles/datetime.webp',
    alt: 'Analog wristwatch, brass desk clock, and open paper calendar beside a coffee cup',
    caption: 'Verify both unit definitions and live timestamps—exchange rates and time zones shift continuously across borders.',
    width: 1200,
    height: 675,
  },
};

export function getGuideEnrichment(slug: string): GuideEnrichment {
  const base = GUIDE_ENRICHMENTS[slug];
  if (!base) return base;
  return {
    ...base,
    inArticleImage: base.inArticleImage || IN_ARTICLE_IMAGES[slug],
  };
}

