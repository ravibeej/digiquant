import { CalculatorItem } from '../types/calculator';
import { CalculatorGuide, GUIDES_PART_1 } from './calculatorGuidesPart1';
import { GUIDES_PART_2 } from './calculatorGuidesPart2';

export type { CalculatorGuide };

export const ALL_CALCULATOR_GUIDES: Record<string, CalculatorGuide> = {
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
};

export function getCalculatorGuide(calc: CalculatorItem): CalculatorGuide {
  const exact = ALL_CALCULATOR_GUIDES[calc.id];
  if (exact) return exact;
  return {
    formula: 'Standard Verified Formula',
    formulaNote: 'Precision arithmetic executed locally in your browser.',
    exampleTitle: `Sample ${calc.name}`,
    exampleInputs: 'Use the default values loaded above to verify.',
    exampleResult: 'Live output updates instantly as inputs change.',
    howToUse: [`Enter values in ${calc.name} and review your breakdown.`],
    steps: ['Validate inputs, apply formula, and display rounded result.'],
  };
}
