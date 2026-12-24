import { CalculatorItem } from '../types/calculator';

export interface ArticlePhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface CalculatorArticleMedia {
  heroPhoto: ArticlePhoto;
  inlinePhoto: ArticlePhoto;
  guideSlug: string;
  guideTitle: string;
  readTime: string;
  introNote: string;
  practicalTip: string;
  commonMistake: string;
}

const PHOTOS = {
  sip: {
    src: '/images/guides/sip-investment-guide.webp',
    alt: 'Indian investor tracking monthly SIP mutual fund growth at a bright modern desk',
    caption: 'Disciplined monthly investing turns steady cash flows into meaningful long-term wealth.',
  },
  mutualFund: {
    src: '/images/guides/mutual-fund-guide.webp',
    alt: 'Modern desk workspace representing diversified mutual fund portfolio planning',
    caption: 'Compare expected return scenarios across conservative and realistic time horizons.',
  },
  carLoan: {
    src: '/images/guides/car-loan-emi-guide.webp',
    alt: 'Modern family car and keys symbolizing smart auto loan EMI budgeting',
    caption: 'Choosing the shortest comfortable loan tenure sharply cuts cumulative vehicle interest.',
  },
  homeLoan: {
    src: '/images/guides/home-loan-guide.webp',
    alt: 'Contemporary Indian family home in warm sunlight symbolizing housing finance',
    caption: 'Even a small rate reduction or early principal prepayment saves lakhs on long loans.',
  },
  gst: {
    src: '/images/guides/gst-calculation-guide.webp',
    alt: 'Indian retail business counter preparing GST tax invoices with a calculator',
    caption: 'Double-check whether quoted prices are GST-exclusive or GST-inclusive before billing.',
  },
  incomeTax: {
    src: '/images/guides/income-tax-guide.webp',
    alt: 'Professional reviewing Indian income tax regime documents and salary receipts',
    caption: 'Always separate annual CTC from monthly bank take-home pay and statutory deductions.',
  },
  fdRd: {
    src: '/images/guides/fd-and-rd-guide.webp',
    alt: 'Indian couple checking bank passbooks and household deposit plans over morning chai',
    caption: 'Confirm quarterly vs annual compounding frequency when comparing bank deposit offers.',
  },
  compound: {
    src: '/images/guides/compound-interest-guide.webp',
    alt: 'Ascending stacks of brass coins beside a sprouting seedling in warm sunlight',
    caption: 'Compounding rewards patience—time in the market magnifies interest earned on interest.',
  },
  personalLoan: {
    src: '/images/guides/personal-loan-guide.webp',
    alt: 'Young Indian professional consulting a bank advisor across an oak desk',
    caption: 'Always compare total rupee repayment and processing fees across multiple lenders.',
  },
  bikeTractor: {
    src: '/images/guides/bike-and-tractor-emi-guide.webp',
    alt: 'Commuter motorcycle and modern farm tractor representing rural and urban vehicle financing',
    caption: 'Dealer flat rates carry much higher effective APR than equivalent bank reducing rates.',
  },
  emergency: {
    src: '/images/guides/emergency-fund-guide.webp',
    alt: 'Glass savings jar with Indian rupee notes beside an umbrella and warm desk lamp',
    caption: 'Keep essential emergency reserves safely accessible before committing to volatile assets.',
  },
  retirement: {
    src: '/images/guides/retirement-planning-guide.webp',
    alt: 'Happy retired Indian senior couple walking together along a sunlit green park path',
    caption: 'Account for both longevity and inflation when estimating long-term retirement expenses.',
  },
  inflation: {
    src: '/images/guides/inflation-and-purchasing-power-guide.webp',
    alt: 'Indian shopper choosing fresh groceries in a sunlit market symbolizing everyday inflation',
    caption: 'Evaluate savings growth after inflation and taxes to know your true real return.',
  },
  creditCard: {
    src: '/images/guides/credit-card-payoff-guide.webp',
    alt: 'Scissors beside a plain dark credit card, brass pen, and blank budget notebook',
    caption: 'Revolving credit card balances compound fast—paying above the minimum saves heavily.',
  },
  cagrXirr: {
    src: '/images/guides/cagr-vs-xirr-guide.webp',
    alt: 'Financial analyst inspecting smooth upward return curves on a laptop in daylight',
    caption: 'Use annualized metrics (CAGR, XIRR, IRR) to compare investments across different horizons.',
  },
  rentBuy: {
    src: '/images/guides/rent-vs-buy-guide.webp',
    alt: 'Sunlit contemporary Indian residential apartment street framed by green trees',
    caption: 'Weigh rental yields, maintenance, and down-payment opportunity cost side by side.',
  },
  business: {
    src: '/images/guides/business-margin-and-break-even-guide.webp',
    alt: 'Indian small business owner checking shelves and neatly packed boxes in a bright warehouse',
    caption: 'Price products from unit contribution margin rather than confusing markup with margin.',
  },
  health: {
    src: '/images/guides/bmi-and-healthy-weight-guide.webp',
    alt: 'Minimalist wellness table with fresh fruits, greens, water, measuring tape, and glass scale',
    caption: 'Track health metrics as long-term trends rather than reacting to single-day fluctuations.',
  },
  discount: {
    src: '/images/guides/percentage-and-discount-guide.webp',
    alt: 'Folded apparel, woven shopping bags, kraft tags, and stainless calculator on a retail counter',
    caption: 'Stacked percentage discounts multiply sequentially—they never add directly together.',
  },
  currency: {
    src: '/images/guides/currency-and-unit-conversion-guide.webp',
    alt: 'International banknotes fanned beside a brass compass, leather passport, and wooden ruler',
    caption: 'Always convert through exact base units and check live FX spreads before transacting.',
  },
  math: {
    src: '/images/articles/mathematics.webp',
    alt: 'Open grid-paper notebook with fountain pen, compass, triangle, and scientific calculator',
    caption: 'Write down each step clearly—order of operations and sign checks prevent easy mistakes.',
  },
  datetime: {
    src: '/images/articles/datetime.webp',
    alt: 'Classic wristwatch, brass desk clock, and open paper calendar in morning sunlight',
    caption: 'Verify leap years, inclusive vs exclusive end dates, and UTC offsets before scheduling.',
  },
  everyday: {
    src: '/images/articles/everyday.webp',
    alt: 'Warm Indian family kitchen counter with tea, notepad, smartphone, car keys, and calculator',
    caption: 'Small recurring household numbers add up quickly across a full month or year.',
  },
  statistics: {
    src: '/images/articles/statistics.webp',
    alt: 'Data researcher desk with spiral notebook, wooden bell-curve block, and histogram tablet',
    caption: 'Check outliers and distinguish sample (n−1) from population (n) formulas carefully.',
  },
} as const;

type PhotoKey = keyof typeof PHOTOS;

interface SpecificOverride {
  hero: PhotoKey;
  inline: PhotoKey;
  guideSlug: string;
  guideTitle: string;
  tip?: string;
  mistake?: string;
}

const SPECIFIC_OVERRIDES: Record<string, SpecificOverride> = {
  'car-emi-calculator': { hero: 'carLoan', inline: 'everyday', guideSlug: 'car-loan-emi-guide', guideTitle: 'Car Loan EMI Guide' },
  'auto-loan-calculator': { hero: 'carLoan', inline: 'personalLoan', guideSlug: 'car-loan-emi-guide', guideTitle: 'Car Loan EMI Guide' },
  'bike-emi-calculator': { hero: 'bikeTractor', inline: 'carLoan', guideSlug: 'bike-and-tractor-emi-guide', guideTitle: 'Bike & Tractor Loan EMI Guide' },
  'tractor-emi-calculator': { hero: 'bikeTractor', inline: 'fdRd', guideSlug: 'bike-and-tractor-emi-guide', guideTitle: 'Bike & Tractor Loan EMI Guide' },
  'home-loan-emi-calculator': { hero: 'homeLoan', inline: 'rentBuy', guideSlug: 'home-loan-guide', guideTitle: 'Home Loan Guide' },
  'home-loan-affordability-calculator': { hero: 'homeLoan', inline: 'incomeTax', guideSlug: 'home-loan-guide', guideTitle: 'Home Loan Guide' },
  'mortgage-calculator': { hero: 'homeLoan', inline: 'rentBuy', guideSlug: 'home-loan-guide', guideTitle: 'Home Loan Guide' },
  'personal-loan-emi-calculator': { hero: 'personalLoan', inline: 'creditCard', guideSlug: 'personal-loan-guide', guideTitle: 'Personal Loan Guide' },
  'loan-prepayment-calculator': { hero: 'homeLoan', inline: 'compound', guideSlug: 'home-loan-guide', guideTitle: 'Home Loan Guide' },
  'refinance-calculator': { hero: 'personalLoan', inline: 'homeLoan', guideSlug: 'personal-loan-guide', guideTitle: 'Personal Loan Guide' },
  'credit-card-payoff-calculator': { hero: 'creditCard', inline: 'personalLoan', guideSlug: 'credit-card-payoff-guide', guideTitle: 'Credit Card Payoff Guide' },
  'gst-calculator': { hero: 'gst', inline: 'business', guideSlug: 'gst-calculation-guide', guideTitle: 'GST Calculation Guide' },
  'fd-calculator': { hero: 'fdRd', inline: 'emergency', guideSlug: 'fd-and-rd-guide', guideTitle: 'FD & RD Maturity Guide' },
  'rd-calculator': { hero: 'fdRd', inline: 'compound', guideSlug: 'fd-and-rd-guide', guideTitle: 'FD & RD Maturity Guide' },
  'simple-interest-calculator': { hero: 'fdRd', inline: 'math', guideSlug: 'compound-interest-guide', guideTitle: 'Compound Interest Guide' },
  'compound-interest-calculator': { hero: 'compound', inline: 'sip', guideSlug: 'compound-interest-guide', guideTitle: 'Compound Interest Guide' },
  'discount-calculator': { hero: 'discount', inline: 'gst', guideSlug: 'percentage-and-discount-guide', guideTitle: 'Percentage & Discount Guide' },
  'percentage-calculator': { hero: 'discount', inline: 'math', guideSlug: 'percentage-and-discount-guide', guideTitle: 'Percentage & Discount Guide' },
  'profit-loss-calculator': { hero: 'business', inline: 'discount', guideSlug: 'business-margin-and-break-even-guide', guideTitle: 'Margin & Break-Even Guide' },
  'margin-calculator': { hero: 'business', inline: 'gst', guideSlug: 'business-margin-and-break-even-guide', guideTitle: 'Margin & Break-Even Guide' },
  'sip-calculator': { hero: 'sip', inline: 'compound', guideSlug: 'sip-investment-guide', guideTitle: 'SIP Investment Guide' },
  'lumpsum-calculator': { hero: 'mutualFund', inline: 'compound', guideSlug: 'mutual-fund-guide', guideTitle: 'Mutual Fund Guide' },
  'cagr-calculator': { hero: 'cagrXirr', inline: 'sip', guideSlug: 'cagr-vs-xirr-guide', guideTitle: 'CAGR vs XIRR Guide' },
  'xirr-calculator': { hero: 'cagrXirr', inline: 'mutualFund', guideSlug: 'cagr-vs-xirr-guide', guideTitle: 'CAGR vs XIRR Guide' },
  'irr-calculator': { hero: 'cagrXirr', inline: 'business', guideSlug: 'cagr-vs-xirr-guide', guideTitle: 'CAGR vs XIRR Guide' },
  'npv-calculator': { hero: 'business', inline: 'cagrXirr', guideSlug: 'cagr-vs-xirr-guide', guideTitle: 'CAGR vs XIRR Guide' },
  'xnpv-calculator': { hero: 'cagrXirr', inline: 'datetime', guideSlug: 'cagr-vs-xirr-guide', guideTitle: 'CAGR vs XIRR Guide' },
  'payback-period-calculator': { hero: 'business', inline: 'compound', guideSlug: 'business-margin-and-break-even-guide', guideTitle: 'Margin & Break-Even Guide' },
  'inflation-calculator': { hero: 'inflation', inline: 'retirement', guideSlug: 'inflation-and-purchasing-power-guide', guideTitle: 'Inflation & Purchasing Power Guide' },
  'emergency-fund-calculator': { hero: 'emergency', inline: 'fdRd', guideSlug: 'emergency-fund-guide', guideTitle: 'Emergency Fund Guide' },
  'retirement-corpus-calculator': { hero: 'retirement', inline: 'sip', guideSlug: 'retirement-planning-guide', guideTitle: 'Retirement Planning Guide' },
  'savings-goal-calculator': { hero: 'sip', inline: 'emergency', guideSlug: 'sip-investment-guide', guideTitle: 'SIP Investment Guide' },
  'wealth-growth-calculator': { hero: 'compound', inline: 'mutualFund', guideSlug: 'sip-investment-guide', guideTitle: 'SIP Investment Guide' },
  'rule-of-72-calculator': { hero: 'compound', inline: 'math', guideSlug: 'compound-interest-guide', guideTitle: 'Compound Interest Guide' },
  'future-value-calculator': { hero: 'compound', inline: 'cagrXirr', guideSlug: 'compound-interest-guide', guideTitle: 'Compound Interest Guide' },
  'present-value-calculator': { hero: 'inflation', inline: 'compound', guideSlug: 'inflation-and-purchasing-power-guide', guideTitle: 'Inflation & Purchasing Power Guide' },
  'roi-calculator': { hero: 'cagrXirr', inline: 'business', guideSlug: 'cagr-vs-xirr-guide', guideTitle: 'CAGR vs XIRR Guide' },
  'salary-calculator': { hero: 'incomeTax', inline: 'fdRd', guideSlug: 'income-tax-guide', guideTitle: 'Income Tax Guide' },
  'currency-converter': { hero: 'currency', inline: 'everyday', guideSlug: 'currency-and-unit-conversion-guide', guideTitle: 'Currency & Unit Conversion Guide' },
  'area-converter': { hero: 'rentBuy', inline: 'currency', guideSlug: 'currency-and-unit-conversion-guide', guideTitle: 'Currency & Unit Conversion Guide' },
  'rent-vs-buy-calculator': { hero: 'rentBuy', inline: 'homeLoan', guideSlug: 'rent-vs-buy-guide', guideTitle: 'Rent vs Buy Home Guide' },
  'rental-yield-calculator': { hero: 'rentBuy', inline: 'fdRd', guideSlug: 'rent-vs-buy-guide', guideTitle: 'Rent vs Buy Home Guide' },
  'property-appreciation-calculator': { hero: 'rentBuy', inline: 'compound', guideSlug: 'rent-vs-buy-guide', guideTitle: 'Rent vs Buy Home Guide' },
  'real-estate-roi-calculator': { hero: 'homeLoan', inline: 'cagrXirr', guideSlug: 'rent-vs-buy-guide', guideTitle: 'Rent vs Buy Home Guide' },
  'cap-rate-calculator': { hero: 'rentBuy', inline: 'business', guideSlug: 'rent-vs-buy-guide', guideTitle: 'Rent vs Buy Home Guide' },
};

const CATEGORY_DEFAULTS: Record<string, {
  hero: PhotoKey;
  inline: PhotoKey;
  guideSlug: string;
  guideTitle: string;
  tip: string;
  mistake: string;
}> = {
  math: {
    hero: 'math',
    inline: 'statistics',
    guideSlug: 'percentage-and-discount-guide',
    guideTitle: 'Percentage & Discount Guide',
    tip: 'Verify signs, parentheses, and unit consistency before reading your final simplified result.',
    mistake: 'Skipping BODMAS/order of operations or rounding intermediate steps too early can skew final accuracy.',
  },
  finance: {
    hero: 'personalLoan',
    inline: 'fdRd',
    guideSlug: 'personal-loan-guide',
    guideTitle: 'Personal Loan Guide',
    tip: 'Compare total rupee cost (principal + interest + fees) rather than looking only at the monthly installment.',
    mistake: 'Confusing a showroom flat rate with a bank reducing-balance rate hides nearly double the true borrowing cost.',
  },
  investment: {
    hero: 'sip',
    inline: 'compound',
    guideSlug: 'sip-investment-guide',
    guideTitle: 'SIP Investment Guide',
    tip: 'Test conservative, moderate, and optimistic return assumptions so your plan survives real market swings.',
    mistake: 'Treating projected calculator returns as guaranteed outcomes or ignoring inflation and capital gains taxes.',
  },
  health: {
    hero: 'health',
    inline: 'retirement',
    guideSlug: 'bmi-and-healthy-weight-guide',
    guideTitle: 'BMI, BMR & Calorie Guide',
    tip: 'Pair numeric estimates with steady habits and consult a qualified doctor or dietitian for medical advice.',
    mistake: 'Relying on a single metric like BMI alone without considering muscle mass, waist circumference, or age.',
  },
  conversion: {
    hero: 'currency',
    inline: 'math',
    guideSlug: 'currency-and-unit-conversion-guide',
    guideTitle: 'Currency & Unit Conversion Guide',
    tip: 'Double-check whether you are converting between metric (SI) and imperial or US vs UK customary units.',
    mistake: 'Forgetting live bank FX markups on currency transfers or mixing binary (1024) and decimal (1000) data units.',
  },
  datetime: {
    hero: 'datetime',
    inline: 'everyday',
    guideSlug: 'currency-and-unit-conversion-guide',
    guideTitle: 'Currency & Unit Conversion Guide',
    tip: 'Confirm inclusive vs exclusive start/end dates when calculating leave balances, contracts, or notice periods.',
    mistake: 'Ignoring leap years (Feb 29), public holidays, or half-hour offsets like IST (+5:30) across time zones.',
  },
  everyday: {
    hero: 'everyday',
    inline: 'discount',
    guideSlug: 'percentage-and-discount-guide',
    guideTitle: 'Percentage & Discount Guide',
    tip: 'Save or share realistic monthly household estimates so budgets stay transparent and predictable.',
    mistake: 'Forgetting small extras like tips, service fees, fuel price changes, or slab-based electricity tariffs.',
  },
  business: {
    hero: 'business',
    inline: 'gst',
    guideSlug: 'business-margin-and-break-even-guide',
    guideTitle: 'Margin & Break-Even Guide',
    tip: 'Always evaluate pricing, margins, and break-even volume using ex-GST revenue and realistic fixed costs.',
    mistake: 'Setting prices using markup % while expecting the same number as your net profit margin %.',
  },
  realestate: {
    hero: 'rentBuy',
    inline: 'homeLoan',
    guideSlug: 'rent-vs-buy-guide',
    guideTitle: 'Rent vs Buy Home Guide',
    tip: 'Factor in stamp duty, registration, annual society maintenance, and realistic vacancy months.',
    mistake: 'Comparing gross rent directly to loan EMI while ignoring long-term repair costs and opportunity cost of down payment.',
  },
  statistics: {
    hero: 'statistics',
    inline: 'math',
    guideSlug: 'percentage-and-discount-guide',
    guideTitle: 'Percentage & Discount Guide',
    tip: 'Inspect the dataset for typos or extreme outliers before interpreting mean, variance, or z-scores.',
    mistake: 'Using population variance (÷ n) on a small sample instead of Bessel-corrected sample variance (÷ n−1).',
  },
};

export function getCalculatorArticleMedia(calc: CalculatorItem): CalculatorArticleMedia {
  const cat = CATEGORY_DEFAULTS[calc.category] || CATEGORY_DEFAULTS.math;
  const ov = SPECIFIC_OVERRIDES[calc.id];
  const hero = PHOTOS[ov?.hero || cat.hero];
  const inline = PHOTOS[ov?.inline || cat.inline];

  return {
    heroPhoto: {
      src: hero.src,
      alt: `${calc.name} — ${hero.alt}`,
      caption: hero.caption,
    },
    inlinePhoto: {
      src: inline.src,
      alt: `${calc.name} walkthrough — ${inline.alt}`,
      caption: inline.caption,
    },
    guideSlug: ov?.guideSlug || cat.guideSlug,
    guideTitle: ov?.guideTitle || cat.guideTitle,
    readTime: '3 min read',
    introNote: `Whether you are double-checking numbers for personal planning, business billing, or exam preparation, this article walks through the exact ${calc.name} formula, a verified worked example, and practical ways to interpret your result.`,
    practicalTip: ov?.tip || cat.tip,
    commonMistake: ov?.mistake || cat.mistake,
  };
}
