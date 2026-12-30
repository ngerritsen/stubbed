export const DEFAULT_CURRENCY = "EUR";

/** Lists all currencies the browser knows, plus the saved one if it is not among them. */
export const getCurrencyOptions = (savedCurrency = DEFAULT_CURRENCY) => {
  const codes = Intl.supportedValuesOf("currency");
  const names = new Intl.DisplayNames(undefined, { type: "currency" });

  if (!codes.includes(savedCurrency)) codes.unshift(savedCurrency);

  return codes.map((code) => ({
    value: code,
    label: `${code} - ${names.of(code)}`,
  }));
};
