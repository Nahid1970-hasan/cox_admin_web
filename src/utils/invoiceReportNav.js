/** Opens `/admin/invoice-report/:id` in a new tab (respects Vite `BASE_URL`). */
export function openInvoiceReportInNewTab(invoiceId) {
  const id = encodeURIComponent(String(invoiceId ?? "").trim());
  if (!id) return;
  const path = `${import.meta.env.BASE_URL || "/"}admin/invoice-report/${id}`;
  const url = new URL(path, window.location.origin);
  window.open(url.href, "_blank", "noopener,noreferrer");
}
