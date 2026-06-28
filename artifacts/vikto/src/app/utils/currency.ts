export interface CurrencyInfo {
  code: string;
  symbol: string;
  name: string;
  rate: number;
  flag: string;
  decimals: number;
}

export const CURRENCIES: Record<string, CurrencyInfo> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", rate: 1, flag: "🇺🇸", decimals: 2 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rate: 0.92, flag: "🇪🇺", decimals: 2 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79, flag: "🇬🇧", decimals: 2 },
  CAD: { code: "CAD", symbol: "CA$", name: "Canadian Dollar", rate: 1.44, flag: "🇨🇦", decimals: 2 },
  AUD: { code: "AUD", symbol: "A$", name: "Australian Dollar", rate: 1.62, flag: "🇦🇺", decimals: 2 },
  NZD: { code: "NZD", symbol: "NZ$", name: "New Zealand Dollar", rate: 1.8, flag: "🇳🇿", decimals: 2 },
  CHF: { code: "CHF", symbol: "CHF", name: "Swiss Franc", rate: 0.89, flag: "🇨🇭", decimals: 2 },
  JPY: { code: "JPY", symbol: "¥", name: "Japanese Yen", rate: 158, flag: "🇯🇵", decimals: 0 },
  CNY: { code: "CNY", symbol: "¥", name: "Chinese Yuan", rate: 7.3, flag: "🇨🇳", decimals: 2 },
  KRW: { code: "KRW", symbol: "₩", name: "South Korean Won", rate: 1350, flag: "🇰🇷", decimals: 0 },
  HKD: { code: "HKD", symbol: "HK$", name: "Hong Kong Dollar", rate: 7.82, flag: "🇭🇰", decimals: 2 },
  SGD: { code: "SGD", symbol: "S$", name: "Singapore Dollar", rate: 1.37, flag: "🇸🇬", decimals: 2 },
  TWD: { code: "TWD", symbol: "NT$", name: "Taiwan Dollar", rate: 32.8, flag: "🇹🇼", decimals: 0 },
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", rate: 84, flag: "🇮🇳", decimals: 0 },
  PKR: { code: "PKR", symbol: "₨", name: "Pakistani Rupee", rate: 278, flag: "🇵🇰", decimals: 0 },
  BDT: { code: "BDT", symbol: "৳", name: "Bangladeshi Taka", rate: 110, flag: "🇧🇩", decimals: 0 },
  LKR: { code: "LKR", symbol: "Rs", name: "Sri Lankan Rupee", rate: 309, flag: "🇱🇰", decimals: 0 },
  NPR: { code: "NPR", symbol: "रू", name: "Nepalese Rupee", rate: 133, flag: "🇳🇵", decimals: 0 },
  IDR: { code: "IDR", symbol: "Rp", name: "Indonesian Rupiah", rate: 16200, flag: "🇮🇩", decimals: 0 },
  PHP: { code: "PHP", symbol: "₱", name: "Philippine Peso", rate: 58.5, flag: "🇵🇭", decimals: 2 },
  MYR: { code: "MYR", symbol: "RM", name: "Malaysian Ringgit", rate: 4.75, flag: "🇲🇾", decimals: 2 },
  THB: { code: "THB", symbol: "฿", name: "Thai Baht", rate: 35.1, flag: "🇹🇭", decimals: 2 },
  VND: { code: "VND", symbol: "₫", name: "Vietnamese Dong", rate: 25400, flag: "🇻🇳", decimals: 0 },
  MMK: { code: "MMK", symbol: "K", name: "Myanmar Kyat", rate: 2100, flag: "🇲🇲", decimals: 0 },
  KHR: { code: "KHR", symbol: "៛", name: "Cambodian Riel", rate: 4095, flag: "🇰🇭", decimals: 0 },
  BRL: { code: "BRL", symbol: "R$", name: "Brazilian Real", rate: 6.05, flag: "🇧🇷", decimals: 2 },
  MXN: { code: "MXN", symbol: "MX$", name: "Mexican Peso", rate: 20.1, flag: "🇲🇽", decimals: 2 },
  ARS: { code: "ARS", symbol: "ARS$", name: "Argentine Peso", rate: 1040, flag: "🇦🇷", decimals: 0 },
  CLP: { code: "CLP", symbol: "CL$", name: "Chilean Peso", rate: 980, flag: "🇨🇱", decimals: 0 },
  COP: { code: "COP", symbol: "COL$", name: "Colombian Peso", rate: 4200, flag: "🇨🇴", decimals: 0 },
  PEN: { code: "PEN", symbol: "S/.", name: "Peruvian Sol", rate: 3.75, flag: "🇵🇪", decimals: 2 },
  KES: { code: "KES", symbol: "KSh", name: "Kenyan Shilling", rate: 129, flag: "🇰🇪", decimals: 0 },
  NGN: { code: "NGN", symbol: "₦", name: "Nigerian Naira", rate: 1580, flag: "🇳🇬", decimals: 0 },
  GHS: { code: "GHS", symbol: "GH₵", name: "Ghanaian Cedi", rate: 15.8, flag: "🇬🇭", decimals: 2 },
  ZAR: { code: "ZAR", symbol: "R", name: "South African Rand", rate: 18.5, flag: "🇿🇦", decimals: 2 },
  EGP: { code: "EGP", symbol: "E£", name: "Egyptian Pound", rate: 48.8, flag: "🇪🇬", decimals: 2 },
  TZS: { code: "TZS", symbol: "TSh", name: "Tanzanian Shilling", rate: 2650, flag: "🇹🇿", decimals: 0 },
  UGX: { code: "UGX", symbol: "USh", name: "Ugandan Shilling", rate: 3740, flag: "🇺🇬", decimals: 0 },
  ETB: { code: "ETB", symbol: "Br", name: "Ethiopian Birr", rate: 115, flag: "🇪🇹", decimals: 2 },
  ZMW: { code: "ZMW", symbol: "ZK", name: "Zambian Kwacha", rate: 27.5, flag: "🇿🇲", decimals: 2 },
  RWF: { code: "RWF", symbol: "RF", name: "Rwandan Franc", rate: 1380, flag: "🇷🇼", decimals: 0 },
  MAD: { code: "MAD", symbol: "MAD", name: "Moroccan Dirham", rate: 10.1, flag: "🇲🇦", decimals: 2 },
  TND: { code: "TND", symbol: "DT", name: "Tunisian Dinar", rate: 3.15, flag: "🇹🇳", decimals: 3 },
  DZD: { code: "DZD", symbol: "DA", name: "Algerian Dinar", rate: 134, flag: "🇩🇿", decimals: 0 },
  AED: { code: "AED", symbol: "AED", name: "UAE Dirham", rate: 3.67, flag: "🇦🇪", decimals: 2 },
  SAR: { code: "SAR", symbol: "SR", name: "Saudi Riyal", rate: 3.75, flag: "🇸🇦", decimals: 2 },
  QAR: { code: "QAR", symbol: "QR", name: "Qatari Riyal", rate: 3.64, flag: "🇶🇦", decimals: 2 },
  KWD: { code: "KWD", symbol: "KD", name: "Kuwaiti Dinar", rate: 0.308, flag: "🇰🇼", decimals: 3 },
  BHD: { code: "BHD", symbol: "BD", name: "Bahraini Dinar", rate: 0.377, flag: "🇧🇭", decimals: 3 },
  OMR: { code: "OMR", symbol: "OMR", name: "Omani Rial", rate: 0.385, flag: "🇴🇲", decimals: 3 },
  JOD: { code: "JOD", symbol: "JD", name: "Jordanian Dinar", rate: 0.71, flag: "🇯🇴", decimals: 3 },
  ILS: { code: "ILS", symbol: "₪", name: "Israeli Shekel", rate: 3.85, flag: "🇮🇱", decimals: 2 },
  TRY: { code: "TRY", symbol: "₺", name: "Turkish Lira", rate: 33.5, flag: "🇹🇷", decimals: 2 },
  SEK: { code: "SEK", symbol: "kr", name: "Swedish Krona", rate: 10.8, flag: "🇸🇪", decimals: 2 },
  NOK: { code: "NOK", symbol: "kr", name: "Norwegian Krone", rate: 11.1, flag: "🇳🇴", decimals: 2 },
  DKK: { code: "DKK", symbol: "kr", name: "Danish Krone", rate: 6.95, flag: "🇩🇰", decimals: 2 },
  PLN: { code: "PLN", symbol: "zł", name: "Polish Zloty", rate: 4.15, flag: "🇵🇱", decimals: 2 },
  CZK: { code: "CZK", symbol: "Kč", name: "Czech Koruna", rate: 24, flag: "🇨🇿", decimals: 2 },
  HUF: { code: "HUF", symbol: "Ft", name: "Hungarian Forint", rate: 395, flag: "🇭🇺", decimals: 0 },
  RON: { code: "RON", symbol: "lei", name: "Romanian Leu", rate: 4.8, flag: "🇷🇴", decimals: 2 },
  UAH: { code: "UAH", symbol: "₴", name: "Ukrainian Hryvnia", rate: 41.5, flag: "🇺🇦", decimals: 2 },
  RUB: { code: "RUB", symbol: "₽", name: "Russian Ruble", rate: 93, flag: "🇷🇺", decimals: 2 },
  PKK: { code: "PKR", symbol: "₨", name: "Pakistani Rupee", rate: 278, flag: "🇵🇰", decimals: 0 },
  XOF: { code: "XOF", symbol: "CFA", name: "West African CFA", rate: 602, flag: "🌍", decimals: 0 },
  XAF: { code: "XAF", symbol: "FCFA", name: "Central African CFA", rate: 602, flag: "🌍", decimals: 0 },
};

const TIMEZONE_TO_CURRENCY: Record<string, string> = {
  "Africa/Nairobi": "KES", "Africa/Mombasa": "KES",
  "Africa/Lagos": "NGN", "Africa/Abuja": "NGN",
  "Africa/Accra": "GHS",
  "Africa/Cairo": "EGP",
  "Africa/Johannesburg": "ZAR", "Africa/Durban": "ZAR",
  "Africa/Addis_Ababa": "ETB",
  "Africa/Dar_es_Salaam": "TZS", "Africa/Zanzibar": "TZS",
  "Africa/Kampala": "UGX",
  "Africa/Lusaka": "ZMW",
  "Africa/Kigali": "RWF",
  "Africa/Casablanca": "MAD",
  "Africa/Tunis": "TND",
  "Africa/Algiers": "DZD",
  "Africa/Dakar": "XOF",
  "Africa/Abidjan": "XOF",
  "Africa/Douala": "XAF",
  "Asia/Kolkata": "INR", "Asia/Calcutta": "INR",
  "Asia/Karachi": "PKR",
  "Asia/Dhaka": "BDT",
  "Asia/Colombo": "LKR",
  "Asia/Kathmandu": "NPR",
  "Asia/Jakarta": "IDR", "Asia/Makassar": "IDR",
  "Asia/Manila": "PHP",
  "Asia/Kuala_Lumpur": "MYR", "Asia/Kuching": "MYR",
  "Asia/Bangkok": "THB",
  "Asia/Ho_Chi_Minh": "VND", "Asia/Hanoi": "VND",
  "Asia/Rangoon": "MMK", "Asia/Yangon": "MMK",
  "Asia/Phnom_Penh": "KHR",
  "Asia/Dubai": "AED", "Asia/Muscat": "OMR",
  "Asia/Riyadh": "SAR",
  "Asia/Qatar": "QAR",
  "Asia/Kuwait": "KWD",
  "Asia/Bahrain": "BHD",
  "Asia/Amman": "JOD",
  "Asia/Jerusalem": "ILS", "Asia/Tel_Aviv": "ILS",
  "Asia/Istanbul": "TRY",
  "Asia/Tokyo": "JPY",
  "Asia/Shanghai": "CNY", "Asia/Chongqing": "CNY", "Asia/Urumqi": "CNY",
  "Asia/Seoul": "KRW",
  "Asia/Hong_Kong": "HKD",
  "Asia/Singapore": "SGD",
  "Asia/Taipei": "TWD",
  "America/New_York": "USD", "America/Chicago": "USD", "America/Denver": "USD",
  "America/Los_Angeles": "USD", "America/Phoenix": "USD", "America/Anchorage": "USD",
  "Pacific/Honolulu": "USD",
  "America/Toronto": "CAD", "America/Vancouver": "CAD", "America/Montreal": "CAD",
  "America/Sao_Paulo": "BRL", "America/Manaus": "BRL", "America/Fortaleza": "BRL",
  "America/Mexico_City": "MXN", "America/Monterrey": "MXN",
  "America/Argentina/Buenos_Aires": "ARS",
  "America/Santiago": "CLP",
  "America/Bogota": "COP",
  "America/Lima": "PEN",
  "Australia/Sydney": "AUD", "Australia/Melbourne": "AUD", "Australia/Brisbane": "AUD",
  "Australia/Perth": "AUD", "Australia/Adelaide": "AUD",
  "Pacific/Auckland": "NZD",
  "Europe/London": "GBP",
  "Europe/Dublin": "EUR",
  "Europe/Berlin": "EUR", "Europe/Frankfurt": "EUR",
  "Europe/Paris": "EUR",
  "Europe/Madrid": "EUR",
  "Europe/Rome": "EUR",
  "Europe/Amsterdam": "EUR",
  "Europe/Brussels": "EUR",
  "Europe/Lisbon": "EUR",
  "Europe/Athens": "EUR",
  "Europe/Helsinki": "EUR",
  "Europe/Warsaw": "PLN",
  "Europe/Prague": "CZK",
  "Europe/Budapest": "HUF",
  "Europe/Bucharest": "RON",
  "Europe/Kiev": "UAH", "Europe/Kyiv": "UAH",
  "Europe/Moscow": "RUB",
  "Europe/Stockholm": "SEK",
  "Europe/Oslo": "NOK",
  "Europe/Copenhagen": "DKK",
  "Europe/Zurich": "CHF",
};

const LANG_TO_CURRENCY: Record<string, string> = {
  "sw-KE": "KES", "sw": "KES",
  "ha": "NGN", "yo": "NGN", "ig": "NGN",
  "hi": "INR", "bn": "BDT", "ur": "PKR",
  "id": "IDR", "ms": "MYR", "th": "THB",
  "vi": "VND", "km": "KHR",
  "zh": "CNY", "zh-CN": "CNY", "zh-TW": "TWD", "zh-HK": "HKD",
  "ja": "JPY", "ko": "KRW",
  "pt-BR": "BRL", "pt": "BRL",
  "es-MX": "MXN", "es-AR": "ARS",
  "ar": "SAR",
  "he": "ILS",
  "tr": "TRY",
  "ru": "RUB", "uk": "UAH",
  "pl": "PLN", "cs": "CZK", "hu": "HUF", "ro": "RON",
  "sv": "SEK", "nb": "NOK", "da": "DKK",
  "de": "EUR", "fr": "EUR", "it": "EUR", "es": "EUR", "nl": "EUR",
  "en-GB": "GBP",
  "en-AU": "AUD",
  "en-CA": "CAD",
  "en-IN": "INR",
  "en-ZA": "ZAR",
  "en-KE": "KES",
  "en-NG": "NGN",
  "en-GH": "GHS",
};

function getCurrencyFromTimezone(): string | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return TIMEZONE_TO_CURRENCY[tz] ?? null;
  } catch {
    return null;
  }
}

function getCurrencyFromLanguage(): string | null {
  try {
    const lang = navigator.language || "";
    return LANG_TO_CURRENCY[lang] ?? LANG_TO_CURRENCY[lang.split("-")[0]] ?? null;
  } catch {
    return null;
  }
}

export async function detectCurrency(): Promise<CurrencyInfo> {
  const cached = localStorage.getItem("chatme_currency");
  if (cached) {
    const parsed = CURRENCIES[cached];
    if (parsed) return parsed;
  }

  try {
    const resp = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(3000) });
    if (resp.ok) {
      const data = await resp.json();
      const code = data.currency as string;
      if (code && CURRENCIES[code]) {
        localStorage.setItem("chatme_currency", code);
        return CURRENCIES[code];
      }
    }
  } catch {
    // fall through
  }

  const tzCurrency = getCurrencyFromTimezone();
  if (tzCurrency && CURRENCIES[tzCurrency]) {
    localStorage.setItem("chatme_currency", tzCurrency);
    return CURRENCIES[tzCurrency];
  }

  const langCurrency = getCurrencyFromLanguage();
  if (langCurrency && CURRENCIES[langCurrency]) {
    localStorage.setItem("chatme_currency", langCurrency);
    return CURRENCIES[langCurrency];
  }

  return CURRENCIES["USD"];
}

export function convertPrice(usdPrice: number, currency: CurrencyInfo): string {
  if (usdPrice === 0) return currency.symbol + "0";
  const converted = usdPrice * currency.rate;
  const dec = currency.decimals;

  if (dec === 0) {
    const rounded = Math.round(converted / 5) * 5 || Math.round(converted);
    return currency.symbol + rounded.toLocaleString();
  }

  const nice = parseFloat(converted.toFixed(dec));
  return currency.symbol + nice.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
