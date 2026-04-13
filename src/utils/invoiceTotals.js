/**
 * Invoice money math aligned with billing UI: discount is a percentage (0–100),
 * payable = subtotal × (1 − discount/100).
 */

export function parseInvoiceNum(v) {
  if (v == null || v === "") return 0;
  const n = parseFloat(String(v).replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function clampDiscountPercent(raw) {
  const p = parseInvoiceNum(raw);
  return Math.min(100, Math.max(0, p));
}

/** Payable after percent discount; rounded to 2 decimals. */
export function payableFromSubtotalAndDiscountPercent(subtotal, discountPercent) {
  const sub = parseInvoiceNum(subtotal);
  const pct = clampDiscountPercent(discountPercent);
  const out = sub * (1 - pct / 100);
  return Math.max(0, Math.round(out * 100) / 100);
}

/** String for form total field; empty when both subtotal and % are zero. */
export function formatComputedTotalPrice(subtotal, discountPercent) {
  const sub = parseInvoiceNum(subtotal);
  const pct = clampDiscountPercent(discountPercent);
  if (sub === 0 && pct === 0) return "";
  return payableFromSubtotalAndDiscountPercent(sub, pct).toFixed(2);
}
