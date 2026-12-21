export interface CurrencyRate {
  code: string;
  name: string;
  nameHi: string;
  symbol: string;
  rateAgainstINR: number; // 1 Unit of Currency = X INR (e.g. 1 USD = 92.58 INR)
  flag: string;
}

export interface LiveRatesPayload {
  rates: Record<string, number>; // code -> rateAgainstINR (1 unit = X INR)
  updatedAt: string;
  fetchedAt: number;
  source: 'live' | 'cached' | 'fallback';
  provider: string;
}

const FX_CACHE_KEY = 'digiquant_live_fx_rates_v1';
const FX_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export const CURRENCY_RATES: CurrencyRate[] = [
  { code: 'INR', name: 'Indian Rupee', nameHi: 'भारतीय रुपया', symbol: '₹', rateAgainstINR: 1, flag: '🇮🇳' },
  { code: 'USD', name: 'US Dollar', nameHi: 'अमेरिकी डॉलर', symbol: '$', rateAgainstINR: 92.58, flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', nameHi: 'यूरो', symbol: '€', rateAgainstINR: 98.64, flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', nameHi: 'ब्रिटिश पाउंड', symbol: '£', rateAgainstINR: 118.01, flag: '🇬🇧' },
  { code: 'AED', name: 'UAE Dirham', nameHi: 'यूएई दिरहम', symbol: 'AED ', rateAgainstINR: 25.22, flag: '🇦🇪' },
  { code: 'SAR', name: 'Saudi Riyal', nameHi: 'सऊदी रियाल', symbol: 'SAR ', rateAgainstINR: 24.69, flag: '🇸🇦' },
  { code: 'CAD', name: 'Canadian Dollar', nameHi: 'कैनेडियन डॉलर', symbol: 'CA$', rateAgainstINR: 64.00, flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', nameHi: 'ऑस्ट्रेलियाई डॉलर', symbol: 'AU$', rateAgainstINR: 59.81, flag: '🇦🇺' },
  { code: 'SGD', name: 'Singapore Dollar', nameHi: 'सिंगापुर डॉलर', symbol: 'SG$', rateAgainstINR: 70.89, flag: '🇸🇬' },
  { code: 'JPY', name: 'Japanese Yen', nameHi: 'जापानी येन', symbol: '¥', rateAgainstINR: 0.5709, flag: '🇯🇵' },
  { code: 'CNY', name: 'Chinese Yuan', nameHi: 'चीनी युआन', symbol: '¥', rateAgainstINR: 13.76, flag: '🇨🇳' },
  { code: 'KWD', name: 'Kuwaiti Dinar', nameHi: 'कुवैती दिनार', symbol: 'KD ', rateAgainstINR: 296.56, flag: '🇰🇼' },
  { code: 'QAR', name: 'Qatari Riyal', nameHi: 'कतरी रियाल', symbol: 'QAR ', rateAgainstINR: 25.44, flag: '🇶🇦' },
  { code: 'OMR', name: 'Omani Rial', nameHi: 'ओमानी रियाल', symbol: 'OMR ', rateAgainstINR: 240.85, flag: '🇴🇲' },
  { code: 'BHD', name: 'Bahraini Dinar', nameHi: 'बहरीनी दिनार', symbol: 'BHD ', rateAgainstINR: 246.31, flag: '🇧🇭' },
  { code: 'CHF', name: 'Swiss Franc', nameHi: 'स्विस फ्रैंक', symbol: 'CHF ', rateAgainstINR: 106.29, flag: '🇨🇭' },
  { code: 'NZD', name: 'New Zealand Dollar', nameHi: 'न्यूजीलैंड डॉलर', symbol: 'NZ$', rateAgainstINR: 49.59, flag: '🇳🇿' },
  { code: 'MYR', name: 'Malaysian Ringgit', nameHi: 'मलेशियाई रिंगित', symbol: 'RM ', rateAgainstINR: 22.05, flag: '🇲🇾' },
  { code: 'THB', name: 'Thai Baht', nameHi: 'थाई बात', symbol: '฿', rateAgainstINR: 2.70, flag: '🇹🇭' },
  { code: 'NPR', name: 'Nepalese Rupee', nameHi: 'नेपाली रुपया', symbol: 'NPR ', rateAgainstINR: 0.625, flag: '🇳🇵' },
  { code: 'BDT', name: 'Bangladeshi Taka', nameHi: 'बांग्लादेशी टका', symbol: '৳', rateAgainstINR: 0.76, flag: '🇧🇩' },
  { code: 'PKR', name: 'Pakistani Rupee', nameHi: 'पाकिस्तानी रुपया', symbol: 'PKR ', rateAgainstINR: 0.33, flag: '🇵🇰' },
  { code: 'LKR', name: 'Sri Lankan Rupee', nameHi: 'श्रीलंकाई रुपया', symbol: 'LKR ', rateAgainstINR: 0.31, flag: '🇱🇰' },
  { code: 'HKD', name: 'Hong Kong Dollar', nameHi: 'हांगकांग डॉलर', symbol: 'HK$', rateAgainstINR: 11.88, flag: '🇭🇰' },
  { code: 'KRW', name: 'South Korean Won', nameHi: 'दक्षिण कोरियाई वॉन', symbol: '₩', rateAgainstINR: 0.064, flag: '🇰🇷' },
  { code: 'RUB', name: 'Russian Ruble', nameHi: 'रूसी रूबल', symbol: '₽', rateAgainstINR: 1.05, flag: '🇷🇺' },
];

export function getFallbackRatesMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const c of CURRENCY_RATES) {
    map[c.code] = c.rateAgainstINR;
  }
  return map;
}

function readCachedFxRates(): LiveRatesPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(FX_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LiveRatesPayload;
    if (!parsed || typeof parsed.rates !== 'object' || !parsed.rates.USD || !parsed.fetchedAt) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedFxRates(payload: LiveRatesPayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FX_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 6000): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function mapForeignPerInrToInrPerUnit(rawRates: Record<string, number>, lowerCaseKeys = false): Record<string, number> {
  const mapped: Record<string, number> = { INR: 1 };
  for (const c of CURRENCY_RATES) {
    if (c.code === 'INR') continue;
    const key = lowerCaseKeys ? c.code.toLowerCase() : c.code;
    const foreignPerInr = rawRates[key];
    if (typeof foreignPerInr === 'number' && Number.isFinite(foreignPerInr) && foreignPerInr > 0) {
      mapped[c.code] = 1 / foreignPerInr;
    } else {
      mapped[c.code] = c.rateAgainstINR;
    }
  }
  return mapped;
}

export async function fetchLiveCurrencyRates(forceRefresh = false): Promise<LiveRatesPayload> {
  const cached = readCachedFxRates();
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < FX_CACHE_TTL_MS) {
    return { ...cached, source: 'cached' };
  }

  // Provider 1: ExchangeRate-API Open Access (free, no key, CORS enabled)
  try {
    const data = await fetchJsonWithTimeout('https://open.er-api.com/v6/latest/INR', 6000);
    if (data && data.result === 'success' && data.rates && typeof data.rates.USD === 'number') {
      const payload: LiveRatesPayload = {
        rates: mapForeignPerInrToInrPerUnit(data.rates, false),
        updatedAt: data.time_last_update_utc || new Date().toUTCString(),
        fetchedAt: Date.now(),
        source: 'live',
        provider: 'ExchangeRate-API',
      };
      writeCachedFxRates(payload);
      return payload;
    }
  } catch {
    // Fall through to secondary provider
  }

  // Provider 2: fawazahmed0 currency-api via jsDelivr CDN (free, no key, 200+ currencies)
  try {
    const data = await fetchJsonWithTimeout(
      'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json',
      6000
    );
    if (data && data.inr && typeof data.inr.usd === 'number') {
      const payload: LiveRatesPayload = {
        rates: mapForeignPerInrToInrPerUnit(data.inr, true),
        updatedAt: data.date ? `${data.date} (UTC)` : new Date().toUTCString(),
        fetchedAt: Date.now(),
        source: 'live',
        provider: 'jsDelivr Currency API',
      };
      writeCachedFxRates(payload);
      return payload;
    }
  } catch {
    // Fall through to cached / static fallback
  }

  if (cached) {
    return { ...cached, source: 'cached' };
  }

  return {
    rates: getFallbackRatesMap(),
    updatedAt: 'Dec 2026 (Offline Reference)',
    fetchedAt: Date.now(),
    source: 'fallback',
    provider: 'Offline Reference',
  };
}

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
  toCode: string = 'INR',
  liveRates?: Record<string, number>
): CurrencyConversionResult {
  const baseFrom = CURRENCY_RATES.find(c => c.code === fromCode) || CURRENCY_RATES[1]; // default USD
  const baseTo = CURRENCY_RATES.find(c => c.code === toCode) || CURRENCY_RATES[0]; // default INR

  const fromRate =
    liveRates && typeof liveRates[baseFrom.code] === 'number' && liveRates[baseFrom.code] > 0
      ? liveRates[baseFrom.code]
      : baseFrom.rateAgainstINR;
  const toRate =
    liveRates && typeof liveRates[baseTo.code] === 'number' && liveRates[baseTo.code] > 0
      ? liveRates[baseTo.code]
      : baseTo.rateAgainstINR;

  const from: CurrencyRate = { ...baseFrom, rateAgainstINR: fromRate };
  const to: CurrencyRate = { ...baseTo, rateAgainstINR: toRate };

  // Convert from currency to INR, then to target currency
  const amountInINR = (amount || 0) * from.rateAgainstINR;
  const convertedAmount = amountInINR / to.rateAgainstINR;

  const rate = from.rateAgainstINR / to.rateAgainstINR;
  const inverseRate = to.rateAgainstINR / from.rateAgainstINR;

  const standardSamples = [1, 10, 50, 100, 500, 1000, 5000, 10000];
  const quickConversions = standardSamples.map(sample => ({
    amount: sample,
    converted: Math.round(sample * rate * 100) / 100,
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
