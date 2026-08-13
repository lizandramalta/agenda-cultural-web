type PriceInput = number | bigint;

const formatPriceToDisplay = (
  value: PriceInput,
  currency = "BRL",
  locale = "pt-BR",
): string => {
  if (typeof value === "number" && !Number.isFinite(value)) {
    throw new RangeError(`Invalid price: ${String(value)}`);
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(value);
};

export const PriceUtils = {
  formatPriceToDisplay,
};
