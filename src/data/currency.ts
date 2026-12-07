export type Currency = "GBP" | "EUR" | "USD" | "INR";

export const currencies: Currency[] = ["GBP", "EUR", "USD", "INR"];

// TODO_REAL_DATA: static display-only exchange rates (1 GBP = x). Replace with
// rates you are happy to show, or wire a live source. Display only: not a
// charging currency.
export const ratesFromGBP: Record<Currency, number> = {
  GBP: 1,
  EUR: 1.17,
  USD: 1.27,
  INR: 107,
};

const locales: Record<Currency, string> = {
  GBP: "en-GB",
  EUR: "en-IE",
  USD: "en-US",
  INR: "en-IN",
};

export function formatPrice(gbp: number, currency: Currency): string {
  const value = gbp * ratesFromGBP[currency];
  const rounded = currency === "INR" ? Math.round(value / 100) * 100 : Math.round(value);
  return new Intl.NumberFormat(locales[currency], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(rounded);
}
