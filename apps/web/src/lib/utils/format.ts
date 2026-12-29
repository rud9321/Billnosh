/** Launch locale (English, India). Add locales only after approval. */
export const DEFAULT_LOCALE = "en-IN";
/** Fallback display zone; real values come from each outlet's time zone. */
export const DEFAULT_TIME_ZONE = "Asia/Kolkata";
export const DEFAULT_CURRENCY = "INR";

const PLACEHOLDER = "\u2014";
const DECIMAL_STRING = /^-?\d+(\.\d+)?$/;

/**
 * Formats an API money string (D12). The string is handed to Intl as an exact
 * decimal, never converted to a JavaScript number, so no precision is lost.
 * Malformed input yields a placeholder rather than a wrong amount.
 */
export function formatMoney(
  amount: string,
  { currency = DEFAULT_CURRENCY, locale = DEFAULT_LOCALE } = {},
): string {
  if (!DECIMAL_STRING.test(amount)) return PLACEHOLDER;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount as `${number}`);
}

/** Formats a non-money decimal string such as a stock quantity. */
export function formatDecimal(value: string, { locale = DEFAULT_LOCALE } = {}): string {
  if (!DECIMAL_STRING.test(value)) return PLACEHOLDER;
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 20 }).format(value as `${number}`);
}

type DateInput = Date | string;

function toDate(value: DateInput): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Date in the given zone, for example `24 Dec 2026`. Timestamps are UTC. */
export function formatDate(
  value: DateInput,
  { timeZone = DEFAULT_TIME_ZONE, locale = DEFAULT_LOCALE } = {},
): string {
  const date = toDate(value);
  if (!date) return PLACEHOLDER;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(date);
}

/** Date and time in the given zone, for example `24 Dec 2026, 5:07 pm`. */
export function formatDateTime(
  value: DateInput,
  { timeZone = DEFAULT_TIME_ZONE, locale = DEFAULT_LOCALE } = {},
): string {
  const date = toDate(value);
  if (!date) return PLACEHOLDER;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(date);
}
