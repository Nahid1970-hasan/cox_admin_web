/**
 * Normalize invoice payloads from list/detail APIs (varied field names & date formats).
 */

export const INVOICE_FORM_STATUSES = [
  "draft",
  "sent",
  "paid",
  "overdue",
  "pending",
  "cancelled",
  "refunded",
  "partial",
  "completed",
  "active",
  "inactive",
];

export function toIsoDateString(v) {
  if (v == null || v === "") return "";
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
  const d = new Date(v);
  if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export function formatAmountDisplay(v) {
  if (v == null || v === "") return "";
  const n = Number(String(v).replace(/,/g, ""));
  if (Number.isFinite(n)) {
    return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return String(v);
}

function firstNonEmpty(obj, keys) {
  for (const k of keys) {
    const x = obj?.[k];
    if (x != null && x !== "") return x;
  }
  return undefined;
}

/**
 * Flat invoice row for grid + form (no status chip — use buildInvoiceStatusChip).
 */
export function normalizeInvoiceRecord(p) {
  if (p == null || typeof p !== "object") return null;

  const invoice_id = firstNonEmpty(p, [
    "invoice_id",
    "id",
    "pk",
    "uuid",
    "invoice_pk",
    "invoice_uuid",
  ]) ?? "";

  let rawStatus = p?.status ?? p?.invoice_status ?? "";
  if (rawStatus != null && typeof rawStatus === "object" && rawStatus.label != null) {
    rawStatus = rawStatus.label;
  }
  const normalizedStatus = String(rawStatus || "")
    .trim()
    .toLowerCase();

  const amountRaw = firstNonEmpty(p, [
    "amount",
    "total",
    "invoice_amount",
    "grand_total",
    "balance",
    "subtotal",
    "total_amount",
    "price",
  ]);

  const pdfUrlRaw = firstNonEmpty(p, ["pdf_url", "pdf", "file_url", "document_url", "invoice_pdf"]);
  const pdfUrl = pdfUrlRaw != null ? String(pdfUrlRaw).trim() : "";

  const invoiceLinkRaw = firstNonEmpty(p, ["invoice_link", "link", "url", "reference_url", "external_url"]);
  const invoiceLink = invoiceLinkRaw != null ? String(invoiceLinkRaw).trim() : "";

  const invoiceNumber = firstNonEmpty(p, [
    "invoice_number",
    "number",
    "invoice_no",
    "reference",
    "title",
    "name",
    "code",
  ]);
  const clientName = firstNonEmpty(p, [
    "client_name",
    "bill_to",
    "customer_name",
    "client",
    "customer",
    "company",
  ]);

  const dateVal = firstNonEmpty(p, ["date", "issue_date", "invoice_date", "created_on", "issued_at", "created_at"]);
  const dueVal = firstNonEmpty(p, ["due_date", "due", "due_on", "payment_due"]);

  const detailsVal = firstNonEmpty(p, ["invoice_details", "notes", "description", "details", "memo", "line_items"]);

  let detailsStr = "";
  if (detailsVal != null) {
    if (typeof detailsVal === "object") {
      try {
        detailsStr = JSON.stringify(detailsVal);
      } catch {
        detailsStr = String(detailsVal);
      }
    } else {
      detailsStr = String(detailsVal);
    }
  }

  const amountStr =
    amountRaw === undefined || amountRaw === null || amountRaw === ""
      ? ""
      : formatAmountDisplay(amountRaw);

  return {
    ...p,
    rowKey: invoice_id,
    invoice_id,
    invoice_number: invoiceNumber != null ? String(invoiceNumber) : "",
    client_name: clientName != null ? String(clientName) : "",
    amount: amountStr,
    date: dateVal != null && dateVal !== "" ? toIsoDateString(dateVal) : "",
    due_date: dueVal != null && dueVal !== "" ? toIsoDateString(dueVal) : "",
    invoice_details: detailsStr,
    invoice_link: invoiceLink,
    pdf_url: pdfUrl,
    _normalizedStatus: normalizedStatus,
  };
}

export function buildInvoiceStatusChip(normalizedStatus) {
  const ns = String(normalizedStatus || "")
    .trim()
    .toLowerCase();
  let statusColor = "gridBodyFont";
  if (ns === "paid" || ns === "completed" || ns === "active") statusColor = "success";
  else if (ns === "sent" || ns === "incoming" || ns === "partial") statusColor = "info";
  else if (ns === "draft" || ns === "pending") statusColor = "warning";
  else if (ns === "overdue" || ns === "cancelled" || ns === "refunded" || ns === "inactive") {
    statusColor = ns === "overdue" ? "error" : "error";
  } else if (ns) statusColor = "error";

  return {
    label: ns ? ns[0].toUpperCase() + ns.slice(1) : "—",
    color: statusColor,
  };
}

export function statusStringForForm(data) {
  let raw = data?.status ?? data?.invoice_status ?? "draft";
  if (raw != null && typeof raw === "object" && raw.label != null) {
    raw = String(raw.label).trim().toLowerCase() || "draft";
  } else {
    raw = String(raw || "draft")
      .trim()
      .toLowerCase() || "draft";
  }
  if (INVOICE_FORM_STATUSES.includes(raw)) return raw;
  if (raw && raw.length > 0) return raw;
  return "draft";
}

/** Use in <Select>: every known status plus current value if API sent something else. */
export function statusOptionsForSelect(currentValue) {
  const cur = String(currentValue || "").trim().toLowerCase();
  const set = new Set(INVOICE_FORM_STATUSES);
  if (cur && !set.has(cur)) {
    return [...INVOICE_FORM_STATUSES, cur];
  }
  return [...INVOICE_FORM_STATUSES];
}
