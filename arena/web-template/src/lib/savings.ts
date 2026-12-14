/** Indicative reduction from baseline KPLC used to estimate the fixed equipment lease fee, excluding separate KPLC charges and lease credits. */
export const SAVINGS_RATE = 0.29;
/** Maximum years of lease payments before the system belongs to the homeowner. */
export const OWNERSHIP_YEARS = 9;
/** Upfront cost for the shared backup equipment lease. */
export const UPFRONT_COST = 0;

export function estimateSavings(monthlyBill: number) {
  const bill = Number.isFinite(monthlyBill) && monthlyBill > 0 ? monthlyBill : 0;
  const monthly = Math.round(bill * SAVINGS_RATE);
  return {
    monthly,
    yearly: monthly * 12,
    monthlyLeasePayment: bill - monthly,
  };
}
