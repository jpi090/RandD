export const REGISTRATION_FEE = 5000;
export const CURRENCY = "NGN";

export const DEPARTMENT_NAME = "Research & Development Department";

const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: "₦",
};

export function formatMoney(amount: number, currency: string = CURRENCY): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  return symbol
    ? `${symbol}${amount.toLocaleString()}`
    : `${currency} ${amount.toLocaleString()}`;
}
