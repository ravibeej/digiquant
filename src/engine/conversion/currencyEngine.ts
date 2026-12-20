export interface CurrencyRate {
  code: string;
  name: string;
  nameHi: string;
  symbol: string;
  rateAgainstINR: number; // 1 Unit of Currency = X INR (e.g. 1 USD = 86.5 INR)
  flag: string;
}

export const CURRENCY_RATES: CurrencyRate[] = [
  { code: 'INR', name: 'Indian Rupee', nameHi: 'भारतीय रुपया', symbol: '₹', rateAgainstINR: 1, flag: '🇮🇳' },
  { code: 'USD', name: 'US Dollar', nameHi: 'अमेरिकी डॉलर', symbol: '$', rateAgainstINR: 95.70, flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', nameHi: 'यूरो', symbol: '€', rateAgainstINR: 104.20, flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', nameHi: 'ब्रिटिश पाउंड', symbol: '£', rateAgainstINR: 122.50, flag: '🇬🇧' },
  { code: 'AED', name: 'UAE Dirham', nameHi: 'यूएई दिरहम', symbol: 'AED', rateAgainstINR: 26.05, flag: '🇦🇪' },
  { code: 'SAR', name: 'Saudi Riyal', nameHi: 'सऊदी रियाल', symbol: 'SAR', rateAgainstINR: 25.50, flag: '🇸🇦' },
  { code: 'CAD', name: 'Canadian Dollar', nameHi: 'कैनेडियन डॉलर', symbol: 'CA$', rateAgainstINR: 69.80, flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', nameHi: 'ऑस्ट्रेलियाई डॉलर', symbol: 'AU$', rateAgainstINR: 63.40, flag: '🇦🇺' },
  { code: 'SGD', name: 'Singapore Dollar', nameHi: 'सिंगापुर डॉलर', symbol: 'SG$', rateAgainstINR: 73.60, flag: '🇸🇬' },
  { code: 'JPY', name: 'Japanese Yen', nameHi: 'जापानी येन', symbol: '¥', rateAgainstINR: 0.64, flag: '🇯🇵' },
  { code: 'CNY', name: 'Chinese Yuan', nameHi: 'चीनी युआन', symbol: '¥', rateAgainstINR: 13.30, flag: '🇨🇳' },
  { code: 'KWD', name: 'Kuwaiti Dinar', nameHi: 'कुवैती दिनार', symbol: 'KD', rateAgainstINR: 312.00, flag: '🇰🇼' },
  { code: 'QAR', name: 'Qatari Riyal', nameHi: 'कतरी रियाल', symbol: 'QAR', rateAgainstINR: 26.28, flag: '🇶🇦' },
  { code: 'OMR', name: 'Omani Rial', nameHi: 'ओमानी रियाल', symbol: 'OMR', rateAgainstINR: 248.50, flag: '🇴🇲' },
  { code: 'BHD', name: 'Bahraini Dinar', nameHi: 'बहरीनी दिनार', symbol: 'BHD', rateAgainstINR: 253.80, flag: '🇧🇭' },
  { code: 'CHF', name: 'Swiss Franc', nameHi: 'स्विस फ्रैंक', symbol: 'CHF', rateAgainstINR: 108.50, flag: '🇨🇭' },
  { code: 'NZD', name: 'New Zealand Dollar', nameHi: 'न्यूजीलैंड डॉलर', symbol: 'NZ$', rateAgainstINR: 57.20, flag: '🇳🇿' },
  { code: 'MYR', name: 'Malaysian Ringgit', nameHi: 'मलेशियाई रिंगित', symbol: 'RM', rateAgainstINR: 21.80, flag: '🇲🇾' },
  { code: 'THB', name: 'Thai Baht', nameHi: 'थाई बात', symbol: '฿', rateAgainstINR: 2.85, flag: '🇹🇭' },
  { code: 'NPR', name: 'Nepalese Rupee', nameHi: 'नेपाली रुपया', symbol: 'NPR', rateAgainstINR: 0.60, flag: '🇳🇵' },
];

export interface CurrencyConversionResult {
  convertedAmount: number;
  rate: number;
  inverseRate: number;
  fromCurrency: CurrencyRate;
  toCurrency: CurrencyRate;
  quickConversions: Array<{ amount: number; converted: number }>;
}

export function convertCurrency(
  amount: number,
  fromCode: string = 'USD',
  toCode: string = 'INR'
): CurrencyConversionResult {
  const from = CURRENCY_RATES.find(c => c.code === fromCode) || CURRENCY_RATES[1]; // default USD
  const to = CURRENCY_RATES.find(c => c.code === toCode) || CURRENCY_RATES[0]; // default INR

  // Convert from currency to INR, then to target currency
  const amountInINR = (amount || 0) * from.rateAgainstINR;
  const convertedAmount = amountInINR / to.rateAgainstINR;

  const rate = from.rateAgainstINR / to.rateAgainstINR;
  const inverseRate = to.rateAgainstINR / from.rateAgainstINR;

  const standardSamples = [1, 10, 50, 100, 500, 1000, 5000, 10000];
  const quickConversions = standardSamples.map(sample => ({
    amount: sample,
    converted: Math.round((sample * rate) * 100) / 100,
  }));

  return {
    convertedAmount: Math.round(convertedAmount * 100) / 100,
    rate: Math.round(rate * 10000) / 10000,
    inverseRate: Math.round(inverseRate * 10000) / 10000,
    fromCurrency: from,
    toCurrency: to,
    quickConversions,
  };
}
