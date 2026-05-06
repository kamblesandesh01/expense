export function formatMoney(
  amount: number,
  currency: string,
  options?: Intl.NumberFormatOptions,
) {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    ...options,
  });
  return formatter.format(amount);
}

export function getCurrencySymbol(currency: string) {
  const parts = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).formatToParts(0);

  return parts.find((p) => p.type === "currency")?.value ?? currency;
}

