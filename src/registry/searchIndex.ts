import { CalculatorItem } from '../types/calculator';
import { CALCULATOR_REGISTRY } from './calculators';

export interface SearchResult {
  calculator: CalculatorItem;
  score: number;
  matchedField: string;
}

function normalizeQueryTerm(term: string): string {
  const t = term.toLowerCase().trim();
  // Common typo corrections for calculator / converter / finance words
  if (
    /^cal[cu]*la[te]*[or|er]*$/.test(t) ||
    t === 'calulater' ||
    t === 'caluculater' ||
    t === 'calculater' ||
    t === 'calcultor' ||
    t === 'calclator' ||
    t === 'calci' ||
    t === 'calc' ||
    t === 'calu'
  ) {
    return 'calculator';
  }
  if (t === 'convrtr' || t === 'convertr' || t === 'covertor') {
    return 'converter';
  }
  return t;
}

export function searchCalculators(query: string, language: 'en' | 'hi' = 'en'): CalculatorItem[] {
  if (!query || !query.trim()) {
    return [];
  }

  const rawQuery = query.trim().toLowerCase();
  const rawTokens = rawQuery.split(/\s+/).filter(Boolean);
  const normalizedTokens = rawTokens.map(normalizeQueryTerm);
  const cleanQuery = normalizedTokens.join(' ');

  const results: SearchResult[] = [];

  for (const calc of CALCULATOR_REGISTRY) {
    let score = 0;
    let matchedField = '';

    const nameEn = calc.name.toLowerCase();
    const nameHi = (calc.nameHi || '').toLowerCase();
    const descEn = calc.description.toLowerCase();
    const descHi = (calc.descriptionHi || '').toLowerCase();
    const keywords = (calc.keywords || []).map(k => k.toLowerCase());
    const synonyms = (calc.synonyms || []).map(s => s.toLowerCase());

    // 1. Exact or starts-with match on name
    if (nameEn === cleanQuery || nameHi === cleanQuery || nameEn === rawQuery) {
      score += 100;
      matchedField = 'name_exact';
    } else if (nameEn.startsWith(cleanQuery) || nameHi.startsWith(cleanQuery) || nameEn.startsWith(rawQuery)) {
      score += 80;
      matchedField = 'name_starts';
    } else if (nameEn.includes(cleanQuery) || nameHi.includes(cleanQuery) || nameEn.includes(rawQuery)) {
      score += 60;
      matchedField = 'name_includes';
    }

    // 2. Keyword exact / inclusion match
    for (const kw of keywords) {
      if (kw === cleanQuery || kw === rawQuery) {
        score += 70;
        if (!matchedField) matchedField = 'keyword_exact';
      } else if (kw.includes(cleanQuery) || cleanQuery.includes(kw) || kw.includes(rawQuery)) {
        score += 40;
        if (!matchedField) matchedField = 'keyword_includes';
      }
    }

    // 3. Synonyms match
    for (const syn of synonyms) {
      if (syn === cleanQuery || syn === rawQuery) {
        score += 65;
        if (!matchedField) matchedField = 'synonym_exact';
      } else if (syn.includes(cleanQuery) || syn.includes(rawQuery)) {
        score += 35;
        if (!matchedField) matchedField = 'synonym_includes';
      }
    }

    // 4. Token matches across all fields
    const allTokens = Array.from(new Set([...rawTokens, ...normalizedTokens]));
    for (const token of allTokens) {
      if ((token === 'calculator' || token === 'calulater' || token === 'website' || token === 'no 1' || token === 'best' || token === 'top' || token === 'free') && (nameEn.includes('calculator') || nameHi.includes('कैलकुलेटर'))) {
        score += 8; // Light weight for generic words
        continue;
      }
      if (nameEn.includes(token) || nameHi.includes(token)) {
        score += 30;
      }
      if (keywords.some(k => k.includes(token))) {
        score += 25;
      }
      if (synonyms.some(s => s.includes(token))) {
        score += 20;
      }
      if (descEn.includes(token) || descHi.includes(token)) {
        score += 10;
      }
    }

    // Give popular tools an authoritative relevance boost
    if (score > 0 && calc.popular) {
      score += 15;
    }

    if (score > 0) {
      results.push({ calculator: calc, score, matchedField });
    }
  }

  // Sort descending by relevance score
  return results.sort((a, b) => b.score - a.score).map(r => r.calculator);
}

export function getPopularCalculators(): CalculatorItem[] {
  return CALCULATOR_REGISTRY.filter(c => c.popular);
}

export function getFeaturedCalculators(): CalculatorItem[] {
  return CALCULATOR_REGISTRY.filter(c => c.featured || c.popular).slice(0, 8);
}

export function getCalculatorsByCategory(categoryId: string): CalculatorItem[] {
  return CALCULATOR_REGISTRY.filter(c => c.category === categoryId);
}

export function getCalculatorByRoute(route: string): CalculatorItem | undefined {
  const cleanRoute = route.split('?')[0].split('#')[0];
  return CALCULATOR_REGISTRY.find(c => c.route === cleanRoute || `/calculators/${c.id}` === cleanRoute);
}

export function getCalculatorById(id: string): CalculatorItem | undefined {
  return CALCULATOR_REGISTRY.find(c => c.id === id);
}
