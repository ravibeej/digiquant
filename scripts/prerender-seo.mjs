import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const SITE_ORIGIN = 'https://digiquant.in';
const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.png`;
const LOGO_URL = `${SITE_ORIGIN}/icon-512.png`;
const DEFAULT_LASTMOD = '2026-12-23';
const CONTACT_EMAIL = 'digiqquant@gmail.com';

const DEFAULT_KEYWORDS = [
  'free online calculators',
  'online calculator',
  'gst calculator',
  'emi calculator',
  'car emi calculator',
  'bike emi calculator',
  'motorcycle emi calculator',
  'home loan emi calculator',
  'personal loan emi calculator',
  'tractor emi calculator',
  'sip calculator',
  'age calculator',
  'currency converter',
  'percentage calculator',
  'bmi calculator',
  'scientific calculator',
  'all in one calculator',
  'indian calculator',
  'digiquant',
];

const HIGH_PRIORITY_DAILY = new Set(['currency-converter']);
const HIGH_PRIORITY_WEEKLY = new Set([
  'emi-calculator',
  'car-emi-calculator',
  'bike-emi-calculator',
  'home-loan-emi-calculator',
  'personal-loan-emi-calculator',
  'tractor-emi-calculator',
  'gst-calculator',
  'sip-calculator',
  'bmi-calculator',
  'age-calculator',
]);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function replaceTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function buildOrgNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'DigiQuant',
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    email: CONTACT_EMAIL,
    founder: {
      '@type': 'Person',
      name: 'Dipesh Kushwaha',
      jobTitle: 'Founder & Developer',
      description: 'Creator of DigiQuant — Financial Technology & Quantitative Solutions',
    },
  };
}

function renderHtmlPage(template, page) {
  const canonicalUrl = `${SITE_ORIGIN}${page.path === '/' ? '/' : page.path}`;
  const fullTitle = page.title.includes('DigiQuant')
    ? page.title
    : `${page.title} | DigiQuant`;
  const keywordsStr = Array.from(new Set([...(page.keywords || []), ...DEFAULT_KEYWORDS])).join(', ');
  const imageAlt = page.imageAlt || `${fullTitle}`;

  let html = template;

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`);
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="keywords" content="${escapeHtml(keywordsStr)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    page.noindex
      ? `<meta name="robots" content="noindex, nofollow" />`
      : `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`
  );
  if (page.noindex) {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/gi, '');
    html = html.replace(/\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/gi, '');
  } else {
    html = replaceTag(
      html,
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    );
  }
  html = replaceTag(
    html,
    /<meta\s+property="og:site_name"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:site_name" content="DigiQuant" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:locale"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:locale" content="en_IN" />`
  );
  const pageImageUrl = page.ogImage || OG_IMAGE_URL;
  html = replaceTag(
    html,
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(pageImageUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="author"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="author" content="DigiQuant" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(pageImageUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`
  );

  // Clean previous hreflang alternates and inject fresh en-IN / hi-IN / x-default links (skip on noindex/404)
  html = html.replace(/\s*<link[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*\/?>/gi, '');
  if (!page.noindex) {
    const hreflangTags = ['en-IN', 'hi-IN', 'x-default']
      .map(lang => `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(canonicalUrl)}" />`)
      .join('\n    ');
    html = html.replace('</head>', `    ${hreflangTags}\n  </head>`);
  }

  // Remove any previously injected prerender JSON-LD to avoid duplicates
  html = html.replace(/\s*<script[^>]*data-prerender-seo="true"[^>]*>[\s\S]*?<\/script>/gi, '');

  if (page.schema) {
    const scriptTag = `<script type="application/ld+json" data-prerender-seo="true">${safeJsonLd(page.schema)}</script>`;
    html = html.replace('</head>', `    ${scriptTag}\n  </head>`);
  }

  // Inject clean semantic fallback inside #root for non-JS crawlers (replaced on React mount)
  if (page.bodyHtml) {
    html = html.replace(
      /<div id="root"><\/div>/i,
      `<div id="root">${page.bodyHtml}</div>`
    );
  }

  return html;
}

function writeRouteHtml(distDir, routePath, html) {
  if (routePath === '/' || routePath === '') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    return;
  }
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(distDir, clean);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function generateSitemapXml(coreRoutes, categories, calculators, guides = [], getGuideEnrichment = null, getCalculatorArticleMedia = null) {
  const seen = new Set();
  const entries = [];

  const pushEntry = (routePath, priority, changefreq, lastmod = DEFAULT_LASTMOD, images = []) => {
    const clean = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
    const loc = `${SITE_ORIGIN}${clean}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    const imgXml = images
      .filter(img => img && img.src)
      .map(
        img =>
          `<image:image><image:loc>${escapeXml(img.src.startsWith('http') ? img.src : `${SITE_ORIGIN}${img.src}`)}</image:loc>${
            img.title ? `<image:title>${escapeXml(img.title)}</image:title>` : ''
          }</image:image>`
      )
      .join('');
    entries.push(
      `  <url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority><changefreq>${changefreq}</changefreq>${imgXml}</url>`
    );
  };

  for (const r of coreRoutes) {
    pushEntry(r.path, r.priority, r.changefreq);
  }
  for (const g of guides) {
    const en = getGuideEnrichment ? getGuideEnrichment(g.slug) : null;
    const imgs = [];
    if (en?.featuredImage?.src) imgs.push({ src: en.featuredImage.src, title: g.title });
    if (en?.inArticleImage?.src && en.inArticleImage.src !== en?.featuredImage?.src) {
      imgs.push({ src: en.inArticleImage.src, title: en.inArticleImage.alt });
    }
    pushEntry(`/guides/${g.slug}`, '0.85', 'monthly', en?.lastReviewedDate || g.publishedDate || DEFAULT_LASTMOD, imgs);
  }
  for (const cat of categories) {
    pushEntry(`/categories/${cat.id}`, '0.85', 'weekly');
  }
  for (const calc of calculators) {
    const priority = HIGH_PRIORITY_DAILY.has(calc.id) || HIGH_PRIORITY_WEEKLY.has(calc.id)
      ? '0.95'
      : calc.popular
        ? '0.9'
        : '0.8';
    const changefreq = HIGH_PRIORITY_DAILY.has(calc.id)
      ? 'daily'
      : HIGH_PRIORITY_WEEKLY.has(calc.id)
        ? 'weekly'
        : 'monthly';
    const media = getCalculatorArticleMedia ? getCalculatorArticleMedia(calc) : null;
    const imgs = media?.heroPhoto?.src ? [{ src: media.heroPhoto.src, title: calc.name }] : [];
    pushEntry(calc.route, priority, changefreq, DEFAULT_LASTMOD, imgs);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join('\n')}\n</urlset>\n`;
}

function generateLlmsTxt(categories, calcByCategory, totalCalcCount, guides = []) {
  const lines = [
    '# DigiQuant',
    '',
    `> DigiQuant (${SITE_ORIGIN}/) is a free, privacy-first online calculator platform offering ${totalCalcCount} client-side calculators across ${categories.length} categories plus ${guides.length} original formula-backed learning guides on SIP, Mutual Funds, Loans, GST, Income Tax, FD/RD, Compound Interest, and more.`,
    '',
    '## Key Facts',
    '- Website: https://digiquant.in/',
    '- Brand: DigiQuant',
    '- Founder & Developer: Dipesh Kushwaha (Creator of DigiQuant — Financial Technology & Quantitative Solutions)',
    `- Tagline: ${totalCalcCount} Free Pro Online Calculators`,
    '- Privacy: Calculations execute locally in the user browser without storing personal or financial inputs on a server.',
    '- Currency Converter: Uses live free public exchange rate APIs (ExchangeRate-API with jsDelivr Currency API fallback) and offline reference fallback.',
    '- Sitemap (XML): https://digiquant.in/sitemap.xml',
    '- Sitemap (HTML): https://digiquant.in/sitemap',
    `- Contact: ${CONTACT_EMAIL}`,
    '',
    '## Important Website Pages',
    '- [Home](https://digiquant.in/): Main calculator hub and instant search.',
    '- [All Calculators](https://digiquant.in/calculators): Complete directory of all calculators.',
    '- [Categories](https://digiquant.in/categories): Browse calculators across 10 domains.',
    `- [Original Guides](https://digiquant.in/guides): ${guides.length} original learning guides with formulas, worked examples, and FAQs.`,
    '- [Comparison Hub](https://digiquant.in/compare): Side-by-side financial comparisons.',
    '- [CAGR vs XIRR](https://digiquant.in/compare/cagr-vs-xirr): Guide comparing CAGR and XIRR returns.',
    '- [HTML Sitemap](https://digiquant.in/sitemap): Complete clickable site index.',
    '- [About DigiQuant](https://digiquant.in/about): Platform overview and engineering principles.',
    '- [Contact Us](https://digiquant.in/contact): Reach founder Dipesh Kushwaha for feedback, formula corrections, and inquiries.',
    '- [Compliance](https://digiquant.in/compliance): Governance and regulatory disclosures.',
    '- [Privacy Policy](https://digiquant.in/privacy): Client-side privacy and cookie disclosures.',
    '- [Terms of Service](https://digiquant.in/terms): Terms of use for digiquant.in.',
    '- [Disclaimer](https://digiquant.in/disclaimer): Informational and estimation disclaimers.',
  ];

  if (guides.length > 0) {
    lines.push('');
    lines.push(`## Original Guides (${SITE_ORIGIN}/guides)`);
    for (const g of guides) {
      lines.push(`- [${g.title}](${SITE_ORIGIN}/guides/${g.slug}): ${g.metaDescription}`);
    }
  }

  lines.push('');
  lines.push('## Calculator Categories & Public URLs');

  for (const cat of categories) {
    const tools = calcByCategory.get(cat.id) || [];
    lines.push('');
    lines.push(`### ${cat.name} (${SITE_ORIGIN}/categories/${cat.id})`);
    lines.push(cat.description);
    for (const tool of tools) {
      lines.push(`- [${tool.name}](${SITE_ORIGIN}${tool.route}): ${tool.description}`);
    }
  }

  lines.push('');
  return lines.join('\n');
}

async function loadRegistries(rootDir) {
  const tempFile = path.join(rootDir, 'node_modules', '.cache', 'digiquant-seo-bundle.mjs');
  fs.mkdirSync(path.dirname(tempFile), { recursive: true });

  const entrySource = `
    export { CALCULATOR_REGISTRY } from './src/registry/calculators.ts';
    export { CATEGORIES } from './src/registry/categories.ts';
    export { getCalculatorSeo, getCategorySeo } from './src/registry/seo/index.ts';
    export { getCalculatorGuide } from './src/registry/calculatorGuides.ts';
    export { getCalculatorArticleMedia } from './src/registry/calculatorArticleMedia.ts';
    export { SEO_GUIDES } from './src/registry/guides.ts';
    export { getGuideEnrichment } from './src/registry/guideVisuals.ts';
  `;

  await build({
    stdin: {
      contents: entrySource,
      resolveDir: rootDir,
      sourcefile: 'seo-entry.ts',
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: tempFile,
    logLevel: 'silent',
  });

  try {
    const mod = await import(`${pathToFileURL(tempFile).href}?t=${Date.now()}`);
    return mod;
  } finally {
    fs.rmSync(tempFile, { force: true });
  }
}

export async function prerenderAllSeoPages(rootDir = process.cwd(), outDir = 'dist') {
  const distDir = path.resolve(rootDir, outDir);
  const publicDir = path.resolve(rootDir, 'public');
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built index.html at ${indexHtmlPath}`);
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');
  const { CALCULATOR_REGISTRY, CATEGORIES, getCalculatorSeo, getCategorySeo, getCalculatorGuide, getCalculatorArticleMedia, SEO_GUIDES, getGuideEnrichment } = await loadRegistries(rootDir);
  const publishedGuides = SEO_GUIDES.filter(g => getGuideEnrichment(g.slug)?.status !== 'draft');

  const calcByCategory = new Map();
  for (const cat of CATEGORIES) {
    calcByCategory.set(cat.id, []);
  }
  for (const calc of CALCULATOR_REGISTRY) {
    if (!calcByCategory.has(calc.category)) {
      calcByCategory.set(calc.category, []);
    }
    calcByCategory.get(calc.category).push(calc);
  }

  const categoryById = new Map(CATEGORIES.map(c => [c.id, c]));

  const totalCalcCount = CALCULATOR_REGISTRY.length;
  const totalCatCount = CATEGORIES.length;
  const coreRoutesMeta = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/calculators', priority: '0.9', changefreq: 'weekly' },
    { path: '/categories', priority: '0.9', changefreq: 'weekly' },
    { path: '/compare', priority: '0.8', changefreq: 'monthly' },
    { path: '/compare/cagr-vs-xirr', priority: '0.8', changefreq: 'monthly' },
    { path: '/guides', priority: '0.9', changefreq: 'weekly' },
    { path: '/sitemap', priority: '0.8', changefreq: 'weekly' },
    { path: '/about', priority: '0.6', changefreq: 'monthly' },
    { path: '/contact', priority: '0.6', changefreq: 'monthly' },
    { path: '/compliance', priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
    { path: '/terms', priority: '0.4', changefreq: 'yearly' },
    { path: '/disclaimer', priority: '0.4', changefreq: 'yearly' },
  ];
  const totalPageCount = coreRoutesMeta.length + publishedGuides.length + totalCatCount + totalCalcCount;

  // Auto-generate canonical sitemap.xml and llms.txt in both dist/ and public/
  const sitemapXml = generateSitemapXml(coreRoutesMeta, CATEGORIES, CALCULATOR_REGISTRY, publishedGuides, getGuideEnrichment, getCalculatorArticleMedia);
  const llmsTxt = generateLlmsTxt(CATEGORIES, calcByCategory, totalCalcCount, publishedGuides);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
  }

  let generatedCount = 0;

  // 1. Core & Legal Pages (11)
  const corePages = [
    {
      path: '/',
      title: `DigiQuant – ${totalCalcCount} Free Online Calculators | Finance, EMI, GST & More`,
      description: `Use ${totalCalcCount} free online calculators on DigiQuant. Calculate loan EMI, GST, SIP returns, investments, mathematics, health, unit conversions and more.`,
      keywords: ['free online calculators', 'emi calculator', 'car emi calculator', 'bike emi calculator', 'home loan emi calculator', 'sip calculator', 'gst calculator', 'currency converter', 'bmi calculator', 'digiquant'],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrgNode(),
          {
            '@type': 'WebSite',
            '@id': `${SITE_ORIGIN}/#website`,
            url: `${SITE_ORIGIN}/`,
            name: 'DigiQuant',
            publisher: { '@id': `${SITE_ORIGIN}/#organization` },
            description: `Use ${totalCalcCount} free online calculators on DigiQuant. Calculate loan EMI, GST, SIP returns, investments, mathematics, health, unit conversions and more.`,
            inLanguage: ['en-IN', 'hi-IN'],
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: `${SITE_ORIGIN}/?q={search_term_string}`,
              },
              'query-input': 'required name=search_term_string',
            },
          },
          {
            '@type': 'WebPage',
            '@id': `${SITE_ORIGIN}/#webpage`,
            url: `${SITE_ORIGIN}/`,
            name: `DigiQuant – ${totalCalcCount} Free Online Calculators | Finance, EMI, GST & More`,
            description: `Use ${totalCalcCount} free online calculators on DigiQuant. Calculate loan EMI, GST, SIP returns, investments, mathematics, health, unit conversions and more.`,
            isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
            about: { '@id': `${SITE_ORIGIN}/#organization` },
            inLanguage: ['en-IN', 'hi-IN'],
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: OG_IMAGE_URL,
              width: 1200,
              height: 630,
            },
          },
          {
            '@type': 'WebApplication',
            '@id': `${SITE_ORIGIN}/#webapp`,
            name: 'DigiQuant',
            url: `${SITE_ORIGIN}/`,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            publisher: { '@id': `${SITE_ORIGIN}/#organization` },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          },
        ],
      },
      bodyHtml: `<main><h1>DigiQuant — ${totalCalcCount} Free Online Calculators</h1><p>Use ${totalCalcCount} free online calculators on DigiQuant for Car Loan EMI, Bike &amp; Two-Wheeler EMI, Home Loan EMI, Personal Loan EMI, Tractor EMI, GST, SIP, Math, Health, Live Currency Conversion, Unit Converters, Business, Real Estate, and Statistics.</p><nav aria-label="Popular EMI Calculators"><ul><li><a href="/calculators/emi-calculator">EMI Calculator (All Loans)</a></li><li><a href="/calculators/car-emi-calculator">Car Loan EMI Calculator</a></li><li><a href="/calculators/bike-emi-calculator">Bike &amp; Two-Wheeler EMI Calculator</a></li><li><a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a></li><li><a href="/calculators/personal-loan-emi-calculator">Personal Loan EMI Calculator</a></li><li><a href="/calculators/tractor-emi-calculator">Tractor &amp; Commercial Vehicle EMI Calculator</a></li></ul></nav><nav aria-label="Categories"><ul>${CATEGORIES.map(c => `<li><a href="/categories/${escapeHtml(c.id)}">${escapeHtml(c.name)} Calculators</a></li>`).join('')}</ul></nav></main>`,
    },
    {
      path: '/calculators',
      title: `All ${totalCalcCount} Free Online Calculators Directory | DigiQuant`,
      description: `Browse all ${totalCalcCount} free high-precision calculators on DigiQuant including Car EMI, Bike EMI, Home Loan EMI, SIP, CAGR, GST, BMI, Percentage, Age & Currency calculators.`,
      keywords: ['all calculators', 'calculator directory', 'free online calculators list', 'digiquant'],
      bodyHtml: `<main><h1>All ${totalCalcCount} Free Online Calculators</h1><ul>${CALCULATOR_REGISTRY.map(c => `<li><a href="${escapeHtml(c.route)}">${escapeHtml(c.name)}</a></li>`).join('')}</ul></main>`,
    },
    {
      path: '/categories',
      title: `Calculator Categories (${totalCatCount} Domains) | DigiQuant`,
      description: `Explore all ${totalCalcCount} free calculators across ${totalCatCount} domains: Finance, Investments, Math, Health, Unit Converters, Date & Time, Business, Real Estate & Stats.`,
      keywords: ['calculator categories', 'finance calculators', 'math calculators', 'health calculators', 'unit converters'],
      bodyHtml: `<main><h1>Calculator Categories</h1><ul>${CATEGORIES.map(c => `<li><a href="/categories/${escapeHtml(c.id)}">${escapeHtml(c.name)}</a> — ${escapeHtml(c.description)}</li>`).join('')}</ul></main>`,
    },
    {
      path: '/compare',
      title: 'Calculator Comparison Hub — Side-by-Side Financial Guides | DigiQuant',
      description: 'Compare popular financial metrics and formulas side by side including CAGR vs XIRR, SIP vs Lumpsum, and loan strategies on DigiQuant.',
      keywords: ['calculator comparison hub', 'cagr vs xirr', 'financial formula comparison', 'digiquant'],
      bodyHtml: `<main><h1>Calculator Comparison Hub</h1><p>Side-by-side financial formula comparisons and interactive guides.</p><ul><li><a href="/compare/cagr-vs-xirr">CAGR vs XIRR Comparison</a></li></ul></main>`,
    },
    {
      path: '/compare/cagr-vs-xirr',
      title: 'CAGR vs XIRR Calculator & Comparison Guide | DigiQuant',
      description: 'Understand the difference between CAGR and XIRR with side-by-side live comparison, formulas, and practical mutual fund examples on DigiQuant.',
      keywords: ['cagr vs xirr', 'cagr vs xirr calculator', 'mutual fund return comparison', 'digiquant'],
      bodyHtml: `<main><h1>CAGR vs XIRR Comparison</h1><p>Compare annualized lump sum growth (CAGR) with irregular cash-flow returns (XIRR) for mutual funds and SIP investments.</p></main>`,
    },
    {
      path: '/guides',
      title: `${SEO_GUIDES.length} Original Financial, Loan, Tax & Math Guides | DigiQuant`,
      description: `Read ${SEO_GUIDES.length} original India-focused guides covering SIP, Mutual Funds, Car Loan EMI, Home Loan, GST, Income Tax, FD & RD, Compound Interest, and more.`,
      keywords: ['sip investment guide', 'mutual fund guide', 'car loan emi guide', 'home loan guide', 'gst calculation guide', 'income tax guide', 'fd rd guide', 'compound interest guide'],
      bodyHtml: `<main><h1>${SEO_GUIDES.length} Original Finance, Tax &amp; Calculation Guides</h1><ul>${SEO_GUIDES.map(g => `<li><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a> — ${escapeHtml(g.metaDescription)}</li>`).join('')}</ul></main>`,
    },
    {
      path: '/sitemap',
      title: `HTML & XML Sitemap (${totalPageCount} Pages) — All Calculators & Guides | DigiQuant`,
      description: `Complete DigiQuant sitemap listing all ${totalCalcCount} calculators, ${publishedGuides.length} illustrated guides, ${totalCatCount} categories, comparison pages, and legal pages with direct links to sitemap.xml.`,
      keywords: ['digiquant sitemap', 'calculator sitemap', 'guides sitemap', 'sitemap xml'],
      bodyHtml: `<main><h1>DigiQuant Complete Sitemap (${totalPageCount} Pages)</h1><p>Browse all ${totalPageCount} canonical pages across ${totalCatCount} categories, ${publishedGuides.length} illustrated guides, and ${totalCalcCount} online calculators. XML version: <a href="/sitemap.xml">sitemap.xml</a></p><section><h2>Core &amp; Legal Pages</h2><ul>${coreRoutesMeta.map(r => `<li><a href="${escapeHtml(r.path)}">${escapeHtml(r.path === '/' ? 'Home' : r.path)}</a></li>`).join('')}</ul></section><section><h2>Category Hubs (${totalCatCount})</h2><ul>${CATEGORIES.map(cat => `<li><a href="/categories/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a></li>`).join('')}</ul></section><section><h2>Illustrated Guides (${publishedGuides.length})</h2><ul>${publishedGuides.map(g => `<li><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a></li>`).join('')}</ul></section><section><h2>All Calculators (${totalCalcCount})</h2><ul>${CALCULATOR_REGISTRY.map(c => `<li><a href="${escapeHtml(c.route)}">${escapeHtml(c.name)}</a></li>`).join('')}</ul></section></main>`,
    },
    {
      path: '/about',
      title: 'About Us — DigiQuant Calculator Platform',
      description: `Learn about DigiQuant (digiquant.in): ${totalCalcCount} free high-precision online calculators with 100% client-side privacy, transparent formulas, and instant INR/global results.`,
      keywords: ['about digiquant', 'calculator platform'],
      bodyHtml: `<main><h1>About DigiQuant</h1><p>${totalCalcCount} free online calculators engineered for accuracy and 100% client-side privacy.</p><section><h2>Founder &amp; Developer</h2><p><strong>Dipesh Kushwaha</strong> — Creator of DigiQuant, Financial Technology &amp; Quantitative Solutions.</p></section></main>`,
    },
    {
      path: '/contact',
      title: 'Contact Us — DigiQuant | Reach Dipesh Kushwaha',
      description: 'Contact DigiQuant (digiquant.in) and founder Dipesh Kushwaha for calculator feedback, formula corrections, feature requests, partnerships, or privacy inquiries.',
      keywords: ['contact digiquant', 'digiquant email', 'dipesh kushwaha digiquant', 'calculator support'],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          buildOrgNode(),
          {
            '@type': 'ContactPage',
            '@id': `${SITE_ORIGIN}/contact#webpage`,
            name: 'Contact DigiQuant',
            url: `${SITE_ORIGIN}/contact`,
            description: 'Contact DigiQuant and Founder & Developer Dipesh Kushwaha for feedback, formula corrections, and inquiries.',
            isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
            publisher: { '@id': `${SITE_ORIGIN}/#organization` },
            inLanguage: ['en-IN', 'hi-IN'],
            mainEntity: {
              '@type': 'Person',
              name: 'Dipesh Kushwaha',
              jobTitle: 'Founder & Developer',
              email: CONTACT_EMAIL,
              worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${SITE_ORIGIN}/contact` },
            ],
          },
        ],
      },
      bodyHtml: `<main><h1>Contact DigiQuant</h1><p>Reach out directly to <strong>Dipesh Kushwaha</strong>, Founder &amp; Developer (Creator of DigiQuant — Financial Technology &amp; Quantitative Solutions).</p><p>Email: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p></main>`,
    },
    {
      path: '/compliance',
      title: 'Legal & Compliance — Standards & Policies | DigiQuant',
      description: 'DigiQuant Legal & Compliance framework aligned with DPDP Act 2023 principles, IT Act 2000, RBI reducing balance norms, SEBI disclaimers, and GDPR privacy-by-design.',
      keywords: ['digiquant compliance', 'legal standards'],
      bodyHtml: `<main><h1>Legal &amp; Compliance Framework</h1><p>Governance, privacy-by-design, and statutory disclosures for DigiQuant.</p></main>`,
    },
    {
      path: '/privacy',
      title: 'Privacy Policy — DigiQuant (digiquant.in)',
      description: 'DigiQuant Privacy Policy: 100% client-side calculation privacy with zero server logging of financial or health inputs, local storage explanation, and cookies disclosure.',
      keywords: ['digiquant privacy policy', 'client side calculator privacy'],
      bodyHtml: `<main><h1>Privacy Policy</h1><p>All calculations run locally in your browser memory without storing your personal or financial inputs on any server.</p></main>`,
    },
    {
      path: '/terms',
      title: 'Terms of Service — DigiQuant Legal Agreement',
      description: 'DigiQuant Terms of Service covering acceptable use, intellectual property, liability limits, and governing law for digiquant.in.',
      keywords: ['digiquant terms of service', 'terms of use'],
      bodyHtml: `<main><h1>Terms of Service</h1><p>Terms governing access to and use of DigiQuant calculators on digiquant.in.</p></main>`,
    },
    {
      path: '/disclaimer',
      title: 'Disclaimer — Financial, Tax & Medical Notice | DigiQuant',
      description: 'DigiQuant Legal Disclaimer for SIP, EMI, GST, Salary, Currency, BMI, and educational calculators on digiquant.in.',
      keywords: ['digiquant disclaimer', 'financial calculator disclaimer'],
      bodyHtml: `<main><h1>Legal &amp; Regulatory Disclaimer</h1><p>All tools on DigiQuant are provided for informational and educational estimation purposes.</p></main>`,
    },
  ];

  for (const page of corePages) {
    const schema = page.schema || {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrgNode(),
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}${page.path}#webpage`,
          url: `${SITE_ORIGIN}${page.path}`,
          name: page.title,
          description: page.description,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          inLanguage: ['en-IN', 'hi-IN'],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            ...(page.path !== '/'
              ? [{ '@type': 'ListItem', position: 2, name: page.title.split('—')[0].trim(), item: `${SITE_ORIGIN}${page.path}` }]
              : []),
          ],
        },
      ],
    };

    writeRouteHtml(distDir, page.path, renderHtmlPage(template, { ...page, schema }));
    generatedCount += 1;
  }

  // 2. Category Collection Pages (10)
  for (const cat of CATEGORIES) {
    const tools = calcByCategory.get(cat.id) || [];
    const seo = getCategorySeo(cat, tools.length);
    const routePath = `/categories/${cat.id}`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrgNode(),
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}${routePath}#webpage`,
          url: `${SITE_ORIGIN}${routePath}`,
          name: seo.title,
          description: seo.description,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          inLanguage: ['en-IN', 'hi-IN'],
        },
        {
          '@type': 'CollectionPage',
          name: `${cat.name} Calculators`,
          description: seo.description,
          url: `${SITE_ORIGIN}${routePath}`,
          inLanguage: ['en-IN', 'hi-IN'],
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: tools.length,
            itemListElement: tools.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.name,
              url: `${SITE_ORIGIN}${item.route}`,
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_ORIGIN}/categories` },
            { '@type': 'ListItem', position: 3, name: cat.name, item: `${SITE_ORIGIN}${routePath}` },
          ],
        },
      ],
    };

    const bodyHtml = `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/categories">Categories</a> &gt; ${escapeHtml(cat.name)}</nav><h1>${escapeHtml(cat.name)} Calculators (${tools.length} Free Tools)</h1><p>${escapeHtml(cat.description)}</p><ul>${tools.map(t => `<li><a href="${escapeHtml(t.route)}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.description)}</li>`).join('')}</ul></main>`;

    writeRouteHtml(
      distDir,
      routePath,
      renderHtmlPage(template, {
        path: routePath,
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        schema,
        bodyHtml,
      })
    );
    generatedCount += 1;
  }

  // 3. Individual Calculator Pages (99)
  for (const calc of CALCULATOR_REGISTRY) {
    const cat = categoryById.get(calc.category) || CATEGORIES[0];
    const seo = getCalculatorSeo(calc);
    const mergedKeywords = Array.from(new Set([...seo.keywords, ...calc.keywords, ...calc.synonyms]));

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrgNode(),
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}${calc.route}#webpage`,
          url: `${SITE_ORIGIN}${calc.route}`,
          name: seo.title,
          description: seo.description,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          about: { '@id': `${SITE_ORIGIN}${calc.route}#app` },
          inLanguage: ['en-IN', 'hi-IN'],
        },
        {
          '@type': 'SoftwareApplication',
          '@id': `${SITE_ORIGIN}${calc.route}#app`,
          name: `${calc.name} — DigiQuant`,
          url: `${SITE_ORIGIN}${calc.route}`,
          applicationCategory: seo.applicationCategory,
          operatingSystem: 'All',
          inLanguage: ['en-IN', 'hi-IN'],
          description: seo.description,
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: cat.name, item: `${SITE_ORIGIN}/categories/${cat.id}` },
            { '@type': 'ListItem', position: 3, name: calc.name, item: `${SITE_ORIGIN}${calc.route}` },
          ],
        },
        ...(seo.faqs && seo.faqs.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: seo.faqs.map(faq => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.a,
                  },
                })),
              },
            ]
          : []),
      ],
    };

    const guide = getCalculatorGuide(calc);
    const articleMedia = getCalculatorArticleMedia(calc);
    const calcHeroHtml = `<figure><img src="${escapeHtml(articleMedia.heroPhoto.src)}" alt="${escapeHtml(articleMedia.heroPhoto.alt)}" width="1200" height="675" loading="lazy" /><figcaption>${escapeHtml(articleMedia.heroPhoto.caption)}</figcaption></figure>`;
    const calcInlineHtml = `<figure><img src="${escapeHtml(articleMedia.inlinePhoto.src)}" alt="${escapeHtml(articleMedia.inlinePhoto.alt)}" width="1200" height="675" loading="lazy" /><figcaption>${escapeHtml(articleMedia.inlinePhoto.caption)}</figcaption></figure>`;
    const guideHtml =
      guide
        ? `<article>${calcHeroHtml}<p>${escapeHtml(articleMedia.introNote)}</p>` +
          `<section><h2>Formula Behind the ${escapeHtml(calc.name)}</h2><p><strong>${escapeHtml(guide.formula)}</strong></p><p>${escapeHtml(guide.formulaNote)}</p></section>` +
          `<section><h2>Solved Example: ${escapeHtml(guide.exampleTitle)}</h2><p>${escapeHtml(guide.exampleInputs)}</p><ol>${guide.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol><p><strong>${escapeHtml(guide.exampleResult)}</strong></p></section>` +
          `${calcInlineHtml}<section><h2>How to Use</h2><ol>${guide.howToUse.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section>` +
          `<section><h2>Practical Tip &amp; Common Mistake</h2><p><strong>Tip:</strong> ${escapeHtml(articleMedia.practicalTip)}</p><p><strong>Avoid:</strong> ${escapeHtml(articleMedia.commonMistake)}</p><p>Full Guide: <a href="/guides/${escapeHtml(articleMedia.guideSlug)}">${escapeHtml(articleMedia.guideTitle)}</a></p></section></article>`
        : '';

    const faqHtml =
      seo.faqs && seo.faqs.length > 0
        ? `<section><h2>Frequently Asked Questions</h2>${seo.faqs.map(f => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`).join('')}</section>`
        : '';

    const related = (calcByCategory.get(calc.category) || []).filter(c => c.id !== calc.id).slice(0, 6);
    const relatedHtml =
      related.length > 0
        ? `<nav aria-label="Related calculators"><h2>Related ${escapeHtml(cat.name)} Calculators</h2><ul>${related.map(r => `<li><a href="${escapeHtml(r.route)}">${escapeHtml(r.name)}</a></li>`).join('')}</ul></nav>`
        : '';

    const bodyHtml = `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/categories/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a> &gt; ${escapeHtml(calc.name)}</nav><h1>${escapeHtml(calc.name)}</h1><p>${escapeHtml(calc.description)}</p><section><h2>${escapeHtml(seo.h2Heading)}</h2><p>${escapeHtml(seo.seoOverview)}</p></section>${guideHtml}${faqHtml}${relatedHtml}</main>`;

    writeRouteHtml(
      distDir,
      calc.route,
      renderHtmlPage(template, {
        path: calc.route,
        title: seo.title,
        description: seo.description,
        keywords: mergedKeywords,
        ogImage: `${SITE_ORIGIN}${articleMedia.heroPhoto.src}`,
        imageAlt: articleMedia.heroPhoto.alt,
        schema,
        bodyHtml,
      })
    );
    generatedCount += 1;
  }

  // 3b. Original SEO Guide Article Pages (published only — quality-review gated)
  for (const guide of publishedGuides) {
    const enrichment = getGuideEnrichment(guide.slug);
    const routePath = `/guides/${guide.slug}`;
    const allFaqs = [...(guide.faqs || []), ...(enrichment?.extraFaqs || [])];
    const imageUrl = enrichment?.featuredImage?.src
      ? `${SITE_ORIGIN}${enrichment.featuredImage.src}`
      : OG_IMAGE_URL;
    const imageAlt = enrichment?.featuredImage?.alt || guide.title;

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrgNode(),
        {
          '@type': 'Article',
          '@id': `${SITE_ORIGIN}${routePath}#article`,
          headline: guide.title,
          description: guide.metaDescription,
          datePublished: guide.publishedDate,
          dateModified: enrichment?.lastReviewedDate || guide.publishedDate,
          author: { '@id': `${SITE_ORIGIN}/#organization` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          mainEntityOfPage: `${SITE_ORIGIN}${routePath}`,
          image: {
            '@type': 'ImageObject',
            url: imageUrl,
            width: 1200,
            height: 675,
          },
          inLanguage: ['en-IN', 'hi-IN'],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_ORIGIN}/guides` },
            { '@type': 'ListItem', position: 3, name: guide.title, item: `${SITE_ORIGIN}${routePath}` },
          ],
        },
        ...(allFaqs.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: allFaqs.map(faq => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              },
            ]
          : []),
      ],
    };

    const figureHtml = enrichment?.featuredImage
      ? `<figure><img src="${escapeHtml(enrichment.featuredImage.src)}" alt="${escapeHtml(enrichment.featuredImage.alt)}" width="${enrichment.featuredImage.width}" height="${enrichment.featuredImage.height}" loading="eager" /><figcaption>${escapeHtml(enrichment.featuredImage.caption)}</figcaption></figure>`
      : '';

    const tableHtml = enrichment?.comparisonTable
      ? `<section><h2>${escapeHtml(enrichment.comparisonTable.title)}</h2><p>${escapeHtml(enrichment.comparisonTable.caption)}</p><table><thead><tr>${enrichment.comparisonTable.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${enrichment.comparisonTable.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`
      : '';

    const inlineGuideFigureHtml = enrichment?.inArticleImage
      ? `<figure><img src="${escapeHtml(enrichment.inArticleImage.src)}" alt="${escapeHtml(enrichment.inArticleImage.alt)}" width="${enrichment.inArticleImage.width}" height="${enrichment.inArticleImage.height}" loading="lazy" /><figcaption>${escapeHtml(enrichment.inArticleImage.caption)}</figcaption></figure>`
      : '';

    const sectionsHtml = guide.sections
      .map(
        (s, idx) =>
          `<section><h2>${escapeHtml(s.heading)}</h2><p>${escapeHtml(s.body)}</p>${
            s.points?.length ? `<ul>${s.points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>` : ''
          }</section>${idx === 0 ? inlineGuideFigureHtml : ''}`
      )
      .join('');

    const howToHtml = enrichment?.howToUseCalculator
      ? `<section><h2>How to Use the DigiQuant ${escapeHtml(enrichment.howToUseCalculator.calculatorLabel)}</h2><ol>${enrichment.howToUseCalculator.steps.map(st => `<li>${escapeHtml(st)}</li>`).join('')}</ol><p><a href="/calculators/${escapeHtml(enrichment.howToUseCalculator.calculatorId)}">Open ${escapeHtml(enrichment.howToUseCalculator.calculatorLabel)}</a></p></section>`
      : '';

    const risksHtml = enrichment?.risksAndLimitations?.length
      ? `<section><h2>Risks, Limitations &amp; Assumptions</h2><ul>${enrichment.risksAndLimitations.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul></section>`
      : '';

    const tipsHtml = `<section><h2>Practical Tips &amp; Checklist</h2><ul>${guide.tips.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul></section>`;
    const faqHtml = allFaqs.length
      ? `<section><h2>Frequently Asked Questions</h2>${allFaqs.map(f => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`).join('')}</section>`
      : '';
    const sourcesHtml = enrichment?.sources?.length
      ? `<section><h2>Official Sources &amp; References</h2><ul>${enrichment.sources.map(s => `<li><a href="${escapeHtml(s.url)}" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`).join('')}</ul><p>${escapeHtml(enrichment.disclaimer)}</p></section>`
      : '';
    const relatedCalcHtml = `<nav aria-label="Related calculators"><h2>Related Calculators</h2><ul>${guide.relatedCalculators
      .map(rc => `<li><a href="/calculators/${escapeHtml(rc.id)}">${escapeHtml(rc.label)}</a></li>`)
      .join('')}</ul></nav>`;

    const bodyHtml = `<article><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/guides">Guides</a> &gt; ${escapeHtml(guide.title)}</nav><p>Last reviewed: ${escapeHtml(enrichment?.lastReviewedDate || guide.publishedDate)}</p><h1>${escapeHtml(guide.title)}</h1><p>${escapeHtml(guide.intro)}</p>${figureHtml}<section><h2>Mathematical Formula</h2><p><strong>${escapeHtml(guide.keyFormula.expression)}</strong></p><p>${escapeHtml(guide.keyFormula.explanation)}</p></section><section><h2>Step-by-Step Worked Example</h2><h3>${escapeHtml(guide.workedExample.title)}</h3><p>${escapeHtml(guide.workedExample.inputs)}</p><p>${escapeHtml(guide.workedExample.calculation)}</p><p><strong>${escapeHtml(guide.workedExample.result)}</strong></p></section>${tableHtml}${sectionsHtml}${howToHtml}${risksHtml}${tipsHtml}${faqHtml}${relatedCalcHtml}${sourcesHtml}</article>`;

    writeRouteHtml(
      distDir,
      routePath,
      renderHtmlPage(template, {
        path: routePath,
        title: `${guide.title} | DigiQuant`,
        description: guide.metaDescription,
        keywords: guide.keywords,
        ogImage: imageUrl,
        imageAlt,
        schema,
        bodyHtml,
      })
    );
    generatedCount += 1;
  }

  // 4. Genuine 404 Error Page for Cloudflare Workers ("not_found_handling": "404-page") & Apache ErrorDocument
  const notFoundHtml = renderHtmlPage(template, {
    path: '/404',
    title: 'Page Not Found (404) | DigiQuant',
    description: 'The calculator or URL path you requested does not exist or has been moved.',
    noindex: true,
    bodyHtml: `<main><h1>404 - Page Not Found</h1><p>The calculator or URL path you requested does not exist or has been moved.</p><nav aria-label="Recovery Links"><ul><li><a href="/">Back to Home</a></li><li><a href="/calculators">Browse All ${totalCalcCount} Calculators</a></li></ul></nav></main>`,
  });
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  console.log(`[seo-prerender] Generated ${generatedCount} static SEO HTML pages + 404.html, sitemap.xml (${totalPageCount} URLs), and llms.txt in ${outDir}/ & public/`);
  return generatedCount;
}
