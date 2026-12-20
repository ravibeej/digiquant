import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const SITE_ORIGIN = 'https://digiquant.in';
const DEFAULT_KEYWORDS = [
  'no 1 calculator website',
  'best calculator website',
  'online calculator',
  'free calculator',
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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

function renderHtmlPage(template, page) {
  const canonicalUrl = `${SITE_ORIGIN}${page.path === '/' ? '/' : page.path}`;
  const fullTitle = page.title.includes('DigiQuant')
    ? page.title
    : `${page.title} | DigiQuant`;
  const keywordsStr = Array.from(new Set([...(page.keywords || []), ...DEFAULT_KEYWORDS])).join(', ');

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
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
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
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:locale"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:locale" content="en_IN" />`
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

  // Clean previous hreflang alternates and inject fresh en-IN / hi-IN / x-default links
  html = html.replace(/\s*<link[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*\/?>/gi, '');
  const hreflangTags = ['en-IN', 'hi-IN', 'x-default']
    .map(lang => `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(canonicalUrl)}" />`)
    .join('\n    ');
  html = html.replace('</head>', `    ${hreflangTags}\n  </head>`);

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

async function loadRegistries(rootDir) {
  const tempFile = path.join(rootDir, 'node_modules', '.cache', 'digiquant-seo-bundle.mjs');
  fs.mkdirSync(path.dirname(tempFile), { recursive: true });

  const entrySource = `
    export { CALCULATOR_REGISTRY } from './src/registry/calculators.ts';
    export { CATEGORIES } from './src/registry/categories.ts';
    export { getCalculatorSeo, getCategorySeo } from './src/registry/seo/index.ts';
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
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built index.html at ${indexHtmlPath}`);
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');
  const { CALCULATOR_REGISTRY, CATEGORIES, getCalculatorSeo, getCategorySeo } = await loadRegistries(rootDir);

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

  let generatedCount = 0;

  const totalCalcCount = CALCULATOR_REGISTRY.length;
  const totalCatCount = CATEGORIES.length;
  const totalPageCount = 11 + totalCatCount + totalCalcCount;

  // 1. Core & Legal Pages (11)
  const corePages = [
    {
      path: '/',
      title: `DigiQuant — No. 1 Calculator Website | ${totalCalcCount} Free Pro Online Calculators`,
      description: `India & World's No. 1 Calculator Website. ${totalCalcCount} free calculators for Car EMI, Bike EMI, Home Loan EMI, Personal Loan, Tractor EMI, GST, SIP, BMI, Age & Currency.`,
      keywords: ['no 1 calculator website', 'emi calculator', 'car emi calculator', 'bike emi calculator', 'home loan emi calculator', 'sip calculator', 'gst calculator', 'bmi calculator', 'digiquant'],
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${SITE_ORIGIN}/#organization`,
            name: 'DigiQuant',
            url: `${SITE_ORIGIN}/`,
            email: 'digiqquant@gmail.com',
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_ORIGIN}/#website`,
            url: `${SITE_ORIGIN}/`,
            name: 'DigiQuant - No. 1 Calculator Website',
            publisher: { '@id': `${SITE_ORIGIN}/#organization` },
            description: `${totalCalcCount} free online calculators for Car EMI, Bike EMI, Home Loan EMI, Finance, Investment, Math, Health, Conversion, Business, Real Estate & Statistics.`,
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
            '@type': 'WebApplication',
            '@id': `${SITE_ORIGIN}/#webapp`,
            name: 'DigiQuant Calculator Platform',
            url: `${SITE_ORIGIN}/`,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          },
        ],
      },
      bodyHtml: `<main><h1>DigiQuant — ${totalCalcCount} Free Online Calculators</h1><p>High-precision calculators for Car Loan EMI, Bike &amp; Two-Wheeler EMI, Home Loan EMI, Personal Loan EMI, Tractor EMI, GST, SIP, Math, Health, Unit Converters, Business, Real Estate, and Statistics.</p><nav aria-label="Popular EMI Calculators"><ul><li><a href="/calculators/emi-calculator">EMI Calculator (All Loans)</a></li><li><a href="/calculators/car-emi-calculator">Car Loan EMI Calculator</a></li><li><a href="/calculators/bike-emi-calculator">Bike &amp; Two-Wheeler EMI Calculator</a></li><li><a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a></li><li><a href="/calculators/personal-loan-emi-calculator">Personal Loan EMI Calculator</a></li><li><a href="/calculators/tractor-emi-calculator">Tractor &amp; Commercial Vehicle EMI Calculator</a></li></ul></nav><nav aria-label="Categories"><ul>${CATEGORIES.map(c => `<li><a href="/categories/${escapeHtml(c.id)}">${escapeHtml(c.name)} Calculators</a></li>`).join('')}</ul></nav></main>`,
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
      description: `Explore all ${totalCalcCount} calculators organized across ${totalCatCount} domains: Finance & Banking, Investment & Wealth, Mathematics, Health & Fitness, Unit Converters, Date & Time, Everyday, Business, Real Estate & Statistics.`,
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
      path: '/sitemap',
      title: `HTML & XML Sitemap (${totalPageCount} Pages) — All Calculators | DigiQuant`,
      description: `Complete DigiQuant sitemap listing all ${totalCalcCount} calculators, ${totalCatCount} categories, comparison guides, and legal pages with direct links to sitemap.xml.`,
      keywords: ['digiquant sitemap', 'calculator sitemap', 'sitemap xml'],
      bodyHtml: `<main><h1>DigiQuant Complete Sitemap</h1><p>Browse all ${totalPageCount} pages across ${totalCatCount} categories and ${totalCalcCount} calculators.</p><ul>${CALCULATOR_REGISTRY.map(c => `<li><a href="${escapeHtml(c.route)}">${escapeHtml(c.name)}</a></li>`).join('')}</ul></main>`,
    },
    {
      path: '/about',
      title: 'About Us — DigiQuant Calculator Platform',
      description: `Learn about DigiQuant (digiquant.in): ${totalCalcCount} free high-precision online calculators with 100% client-side privacy, transparent formulas, and instant INR/global results.`,
      keywords: ['about digiquant', 'calculator platform'],
      bodyHtml: `<main><h1>About DigiQuant</h1><p>${totalCalcCount} free online calculators engineered for accuracy and 100% client-side privacy.</p></main>`,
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
    writeRouteHtml(distDir, page.path, renderHtmlPage(template, page));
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

  // 3. Individual Calculator Pages (94)
  for (const calc of CALCULATOR_REGISTRY) {
    const cat = categoryById.get(calc.category) || CATEGORIES[0];
    const seo = getCalculatorSeo(calc);
    const mergedKeywords = Array.from(new Set([...seo.keywords, ...calc.keywords, ...calc.synonyms]));

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: `${calc.name} — DigiQuant`,
          url: `${SITE_ORIGIN}${calc.route}`,
          applicationCategory: seo.applicationCategory,
          operatingSystem: 'All',
          inLanguage: ['en-IN', 'hi-IN'],
          description: seo.description,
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

    const faqHtml =
      seo.faqs && seo.faqs.length > 0
        ? `<section><h2>Frequently Asked Questions</h2>${seo.faqs.map(f => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`).join('')}</section>`
        : '';

    const related = (calcByCategory.get(calc.category) || []).filter(c => c.id !== calc.id).slice(0, 6);
    const relatedHtml =
      related.length > 0
        ? `<nav aria-label="Related calculators"><h2>Related ${escapeHtml(cat.name)} Calculators</h2><ul>${related.map(r => `<li><a href="${escapeHtml(r.route)}">${escapeHtml(r.name)}</a></li>`).join('')}</ul></nav>`
        : '';

    const bodyHtml = `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/categories/${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</a> &gt; ${escapeHtml(calc.name)}</nav><h1>${escapeHtml(calc.name)}</h1><p>${escapeHtml(calc.description)}</p><section><h2>${escapeHtml(seo.h2Heading)}</h2><p>${escapeHtml(seo.seoOverview)}</p></section>${faqHtml}${relatedHtml}</main>`;

    writeRouteHtml(
      distDir,
      calc.route,
      renderHtmlPage(template, {
        path: calc.route,
        title: seo.title,
        description: seo.description,
        keywords: mergedKeywords,
        schema,
        bodyHtml,
      })
    );
    generatedCount += 1;
  }

  console.log(`[seo-prerender] Generated ${generatedCount} static SEO HTML pages in ${outDir}/`);
  return generatedCount;
}
