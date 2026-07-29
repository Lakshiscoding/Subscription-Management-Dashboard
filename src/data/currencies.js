
export const CURRENCIES = [
  { country: "United States",     code: "USD", symbol: "$",  rate: 1,       locale: "en-US",  flag: "🇺🇸" },
  { country: "India",             code: "INR", symbol: "₹",  rate: 83.5,    locale: "en-IN",  flag: "🇮🇳" },
  { country: "United Kingdom",    code: "GBP", symbol: "£",  rate: 0.79,    locale: "en-GB",  flag: "🇬🇧" },
  { country: "European Union",    code: "EUR", symbol: "€",  rate: 0.92,    locale: "de-DE",  flag: "🇪🇺" },
  { country: "Canada",            code: "CAD", symbol: "CA$",rate: 1.37,    locale: "en-CA",  flag: "🇨🇦" },
  { country: "Australia",         code: "AUD", symbol: "A$", rate: 1.55,    locale: "en-AU",  flag: "🇦🇺" },
  { country: "Japan",             code: "JPY", symbol: "¥",  rate: 154.5,   locale: "ja-JP",  flag: "🇯🇵" },
  { country: "China",             code: "CNY", symbol: "¥",  rate: 7.24,    locale: "zh-CN",  flag: "🇨🇳" },
  { country: "South Korea",       code: "KRW", symbol: "₩",  rate: 1340,    locale: "ko-KR",  flag: "🇰🇷" },
  { country: "Brazil",            code: "BRL", symbol: "R$", rate: 5.05,    locale: "pt-BR",  flag: "🇧🇷" },
  { country: "Mexico",            code: "MXN", symbol: "MX$",rate: 17.15,   locale: "es-MX",  flag: "🇲🇽" },
  { country: "Singapore",         code: "SGD", symbol: "S$", rate: 1.35,    locale: "en-SG",  flag: "🇸🇬" },
  { country: "Switzerland",       code: "CHF", symbol: "Fr", rate: 0.90,    locale: "de-CH",  flag: "🇨🇭" },
  { country: "Sweden",            code: "SEK", symbol: "kr", rate: 10.45,   locale: "sv-SE",  flag: "🇸🇪" },
  { country: "Norway",            code: "NOK", symbol: "kr", rate: 10.75,   locale: "nb-NO",  flag: "🇳🇴" },
  { country: "Denmark",           code: "DKK", symbol: "kr", rate: 6.88,    locale: "da-DK",  flag: "🇩🇰" },
  { country: "New Zealand",       code: "NZD", symbol: "NZ$",rate: 1.64,    locale: "en-NZ",  flag: "🇳🇿" },
  { country: "South Africa",      code: "ZAR", symbol: "R",  rate: 18.65,   locale: "en-ZA",  flag: "🇿🇦" },
  { country: "United Arab Emirates", code:"AED", symbol:"د.إ", rate:3.67, locale:"ar-AE",   flag: "🇦🇪" },
  { country: "Saudi Arabia",      code: "SAR", symbol: "﷼",  rate: 3.75,    locale: "ar-SA",  flag: "🇸🇦" },
  { country: "Turkey",            code: "TRY", symbol: "₺",  rate: 32.5,    locale: "tr-TR",  flag: "🇹🇷" },
  { country: "Russia",            code: "RUB", symbol: "₽",  rate: 90.5,    locale: "ru-RU",  flag: "🇷🇺" },
  { country: "Poland",            code: "PLN", symbol: "zł", rate: 3.97,    locale: "pl-PL",  flag: "🇵🇱" },
  { country: "Czech Republic",    code: "CZK", symbol: "Kč", rate: 23.1,    locale: "cs-CZ",  flag: "🇨🇿" },
  { country: "Hungary",           code: "HUF", symbol: "Ft", rate: 360,     locale: "hu-HU",  flag: "🇭🇺" },
  { country: "Romania",           code: "RON", symbol: "lei",rate: 4.58,    locale: "ro-RO",  flag: "🇷🇴" },
  { country: "Indonesia",         code: "IDR", symbol: "Rp", rate: 15750,   locale: "id-ID",  flag: "🇮🇩" },
  { country: "Malaysia",          code: "MYR", symbol: "RM", rate: 4.72,    locale: "ms-MY",  flag: "🇲🇾" },
  { country: "Thailand",          code: "THB", symbol: "฿",  rate: 35.2,    locale: "th-TH",  flag: "🇹🇭" },
  { country: "Philippines",       code: "PHP", symbol: "₱",  rate: 56.5,    locale: "en-PH",  flag: "🇵🇭" },
  { country: "Vietnam",           code: "VND", symbol: "₫",  rate: 24800,   locale: "vi-VN",  flag: "🇻🇳" },
  { country: "Pakistan",          code: "PKR", symbol: "₨",  rate: 278,     locale: "ur-PK",  flag: "🇵🇰" },
  { country: "Bangladesh",        code: "BDT", symbol: "৳",  rate: 110,     locale: "bn-BD",  flag: "🇧🇩" },
  { country: "Nigeria",           code: "NGN", symbol: "₦",  rate: 1550,    locale: "en-NG",  flag: "🇳🇬" },
  { country: "Egypt",             code: "EGP", symbol: "E£", rate: 48.5,    locale: "ar-EG",  flag: "🇪🇬" },
  { country: "Kenya",             code: "KES", symbol: "KSh",rate: 131,     locale: "sw-KE",  flag: "🇰🇪" },
  { country: "Ghana",             code: "GHS", symbol: "₵",  rate: 15.2,    locale: "en-GH",  flag: "🇬🇭" },
  { country: "Argentina",         code: "ARS", symbol: "AR$",rate: 870,     locale: "es-AR",  flag: "🇦🇷" },
  { country: "Colombia",          code: "COP", symbol: "CO$",rate: 3950,    locale: "es-CO",  flag: "🇨🇴" },
  { country: "Chile",             code: "CLP", symbol: "CL$",rate: 915,     locale: "es-CL",  flag: "🇨🇱" },
  { country: "Israel",            code: "ILS", symbol: "₪",  rate: 3.70,    locale: "he-IL",  flag: "🇮🇱" },
  { country: "Hong Kong",         code: "HKD", symbol: "HK$",rate: 7.82,    locale: "zh-HK",  flag: "🇭🇰" },
  { country: "Taiwan",            code: "TWD", symbol: "NT$",rate: 32.3,    locale: "zh-TW",  flag: "🇹🇼" },
  { country: "Ukraine",           code: "UAH", symbol: "₴",  rate: 39.5,    locale: "uk-UA",  flag: "🇺🇦" },
  { country: "Portugal",          code: "EUR", symbol: "€",  rate: 0.92,    locale: "pt-PT",  flag: "🇵🇹" },
  { country: "Spain",             code: "EUR", symbol: "€",  rate: 0.92,    locale: "es-ES",  flag: "🇪🇸" },
  { country: "France",            code: "EUR", symbol: "€",  rate: 0.92,    locale: "fr-FR",  flag: "🇫🇷" },
  { country: "Germany",           code: "EUR", symbol: "€",  rate: 0.92,    locale: "de-DE",  flag: "🇩🇪" },
  { country: "Italy",             code: "EUR", symbol: "€",  rate: 0.92,    locale: "it-IT",  flag: "🇮🇹" },
  { country: "Netherlands",       code: "EUR", symbol: "€",  rate: 0.92,    locale: "nl-NL",  flag: "🇳🇱" },
];

export const DEFAULT_CURRENCY = CURRENCIES[0]; 

export function formatCurrency(amount, currency, compact = false, sourceCurrency = DEFAULT_CURRENCY) {
  const sourceRate = sourceCurrency?.rate ?? DEFAULT_CURRENCY.rate;
  const converted = (amount * currency.rate) / sourceRate;

  const noDecimals = ["JPY","KRW","VND","IDR","HUF","CLP","COP","ARS","NGN","PKR","BDT"];
  const fractionDigits = noDecimals.includes(currency.code) ? 0 : 2;

  try {
    return new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
      notation: compact ? "compact" : "standard",
    }).format(converted);
  } catch {
    return `${currency.symbol}${converted.toFixed(fractionDigits)}`;
  }
}
