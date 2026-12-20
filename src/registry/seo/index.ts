import { CalculatorItem, CategoryInfo } from '../../types/calculator';
import { CalculatorSeoProfile, SEO_PROFILES_PART_1 } from './seoPart1';
import { SEO_PROFILES_PART_2 } from './seoPart2';

export type { CalculatorSeoProfile, CalculatorFaq } from './seoPart1';

export const CALCULATOR_SEO_MAP: Record<string, CalculatorSeoProfile> = {
  ...SEO_PROFILES_PART_1,
  ...SEO_PROFILES_PART_2,
};

export function getCalculatorSeo(calc: CalculatorItem): CalculatorSeoProfile {
  const existing = CALCULATOR_SEO_MAP[calc.id];
  if (existing) {
    return existing;
  }

  return {
    title: `${calc.name} Online Free | DigiQuant`,
    description: `${calc.description} Fast, accurate, and 100% private client-side calculation on DigiQuant.`,
    keywords: [...calc.keywords, ...calc.synonyms, 'digiquant', 'online calculator'],
    h2Heading: `About ${calc.name}`,
    seoOverview: calc.description,
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      {
        q: `Is the ${calc.name} on DigiQuant free to use?`,
        a: `Yes, the ${calc.name} is 100% free with zero registration and runs privately in your local browser memory.`,
      },
      {
        q: `How accurate is the ${calc.name}?`,
        a: 'Every DigiQuant engine uses verified standard mathematical formulas with IEEE-754 decimal safeguards.',
      },
    ],
  };
}

export function getCategorySeo(cat: CategoryInfo, toolCount: number) {
  return {
    title: `${cat.name} Calculators (${toolCount} Free Tools) | DigiQuant`,
    description: `Explore ${toolCount} verified ${cat.name} online calculators: ${cat.description}. 100% free, instant, and private on DigiQuant.`,
    keywords: [
      `${cat.name.toLowerCase()} calculators`,
      `free ${cat.id} calculator online`,
      `${cat.nameHi} कैलकुलेटर`,
      'digiquant',
      'no 1 calculator website',
    ],
  };
}
