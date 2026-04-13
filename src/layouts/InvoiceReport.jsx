import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getInvoice } from "../api/invoices";
import { normalizeInvoiceRecord, toIsoDateString } from "../utils/invoiceNormalize";
import {
  clampDiscountPercent,
  parseInvoiceNum,
  payableFromSubtotalAndDiscountPercent,
} from "../utils/invoiceTotals";

function money(v) {
  if (v == null || v === "") return "0.00";
  const n = Number(String(v).replace(/,/g, ""));
  if (!Number.isFinite(n)) return String(v);
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function parseLineItems(invoiceDetails) {
  if (!invoiceDetails) return [];
  if (Array.isArray(invoiceDetails)) return invoiceDetails;
  if (typeof invoiceDetails === "string") {
    const s = invoiceDetails.trim();
    if (!s) return [];
    try {
      const j = JSON.parse(s);
      if (Array.isArray(j)) return j;
      if (j && typeof j === "object" && Array.isArray(j.items)) return j.items;
    } catch {
      return [];
    }
  }
  if (typeof invoiceDetails === "object" && Array.isArray(invoiceDetails.items)) return invoiceDetails.items;
  return [];
}

function safeText(v) {
  if (v == null) return "";
  return String(v);
}

export default function InvoiceReport({ invoiceId: invoiceIdProp, embedded = false }) {
  const params = useParams();
  const invoiceId = invoiceIdProp ?? params?.invoiceId;
  const [loading, setLoading] = useState("idle");
  const [error, setError] = useState("");
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    let alive = true;
    async function run() {
      try {
        setError("");
        setLoading("loading");
        const detail = await getInvoice(invoiceId);
        if (!alive) return;
        setInvoice(detail || { invoice_id: invoiceId });
        setLoading("succeeded");
      } catch (e) {
        if (!alive) return;
        setLoading("failed");
        setError(e?.message || "Failed to load invoice.");
      }
    }
    if (invoiceId) run();
    return () => {
      alive = false;
    };
  }, [invoiceId]);

  const n = useMemo(() => normalizeInvoiceRecord(invoice || {}), [invoice]);
  const items = useMemo(() => parseLineItems(invoice?.items ?? invoice?.line_items ?? invoice?.invoice_items ?? n?.invoice_details), [invoice, n]);

  useEffect(() => {
    if (embedded) return;
    const prev = document.title;
    const num = String(n?.invoice_number || "").trim();
    document.title = num ? `Invoice ${num}` : invoiceId ? `Invoice ${invoiceId}` : "Invoice";
    return () => {
      document.title = prev;
    };
  }, [embedded, n?.invoice_number, invoiceId]);

  useEffect(() => {
    if (embedded) return;
    const root = document.getElementById("root");
    const prevBodyBg = document.body.style.backgroundColor;
    const prevBodyColor = document.body.style.color;
    const prevRootBg = root?.style.backgroundColor ?? "";
    const prevRootMinH = root?.style.minHeight ?? "";
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#111111";
    if (root) {
      root.style.backgroundColor = "#ffffff";
      root.style.minHeight = "100vh";
    }
    return () => {
      document.body.style.backgroundColor = prevBodyBg;
      document.body.style.color = prevBodyColor;
      if (root) {
        root.style.backgroundColor = prevRootBg;
        root.style.minHeight = prevRootMinH;
      }
    };
  }, [embedded]);

  const company = {
    name: safeText(invoice?.company_name ?? invoice?.vendor_name ?? "COX WEB SOLUTIONS"),
    tagline: safeText(invoice?.company_tagline ?? "Innovate. Integrate. Elevate"),
    title: safeText(invoice?.document_title ?? "CWS Invoice"),
  };

  const billTo = {
    client: safeText(invoice?.client_name ?? n?.client_name ?? ""),
    company: safeText(invoice?.client_company ?? invoice?.company ?? ""),
    phone: safeText(invoice?.client_phone ?? invoice?.phone ?? ""),
    address: safeText(invoice?.client_address ?? invoice?.address ?? ""),
  };

  const meta = {
    invoiceNo: safeText(invoice?.invoice_number ?? n?.invoice_number ?? ""),
    invoiceDate: toIsoDateString(invoice?.date ?? n?.date ?? ""),
    terms: safeText(invoice?.terms ?? "Due on Receipt"),
  };

  const unitPriceVal = useMemo(() => {
    const u = parseInvoiceNum(invoice?.unit_price ?? invoice?.unitPrice);
    if (u > 0) return u;
    return parseInvoiceNum(
      invoice?.subtotal ??
        invoice?.amount ??
        invoice?.total ??
        invoice?.invoice_amount ??
        invoice?.total_price ??
        n?.amount
    );
  }, [invoice, n]);

  const subtotalVal = useMemo(() => {
    const s = parseInvoiceNum(invoice?.subtotal);
    if (s > 0) return s;
    return unitPriceVal;
  }, [invoice, unitPriceVal]);

  const discountPct = useMemo(
    () => clampDiscountPercent(invoice?.discount_percent ?? invoice?.discountPct ?? invoice?.discount),
    [invoice]
  );

  const payable = useMemo(
    () => payableFromSubtotalAndDiscountPercent(subtotalVal, discountPct),
    [subtotalVal, discountPct]
  );

  return (
    <div
      style={{
        background: "#fff",
        minHeight: embedded ? "unset" : "100vh",
        padding: embedded ? 0 : 12,
        margin: 0,
        boxSizing: "border-box",
      }}
    >
      <style>{`
        :root {
          --inv-brown: #9a532f;
          --inv-border: rgba(0,0,0,0.22);
          --inv-soft: rgba(0,0,0,0.12);
          --inv-font: Arial, Helvetica, sans-serif;
        }
        .inv-root { font-family: var(--inv-font); color: #111; }
        .inv-page { max-width: 1120px; margin: 0 auto; padding: ${embedded ? "8px 0" : "8px 10px"}; background: #fff; }
        .inv-top { display: grid; grid-template-columns: 140px 1fr 120px; align-items: start; gap: 10px; }
        .inv-logo-wrap { display: flex; align-items: flex-start; justify-content: flex-start; padding-top: 6px; }
        .inv-logo {
          width: 92px; height: 92px; border-radius: 999px;
          background: transparent;
          border: 0;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .inv-center { text-align: center; padding-top: 6px; }
        .inv-company { font-weight: 700; font-size: 13px; letter-spacing: .6px; }
        .inv-tagline { font-size: 10px; opacity: .85; margin-top: 2px; }
        .inv-title { margin-top: 10px; font-weight: 700; font-size: 14px; }
        .inv-print-wrap { display: flex; justify-content: flex-end; padding-top: 4px; }
        .inv-print-btn {
          border: 1px solid var(--inv-border);
          border-radius: 3px;
          padding: 4px 10px;
          background: #090d0a;
          font-size: 12px;
          cursor: pointer;
        }

        .inv-mid { margin-top: 14px; display: grid; grid-template-columns: 1fr 280px; gap: 18px; align-items: start; }
        .inv-box { border: 1px solid var(--inv-border); background: #fff; }
        .inv-box-h { background: var(--inv-brown); color: #fff; font-weight: 700; font-size: 12px; padding: 6px 10px; }
        .inv-box-h.center { text-align: center; }
        .inv-box-b { padding: 10px; font-size: 12px; line-height: 1.65; }
        .inv-meta-row { display: grid; grid-template-columns: 1fr 1.2fr; border-top: 1px solid var(--inv-soft); }
        .inv-meta-row:first-of-type { border-top: 0; }
        .inv-meta-k { background: var(--inv-brown); color: #fff; font-weight: 700; font-size: 12px; padding: 7px 10px; }
        .inv-meta-v { padding: 7px 10px; font-size: 12px; }

        .inv-table { margin-top: 16px; border: 1px solid var(--inv-border); }
        .inv-thead { background: var(--inv-brown); color: #fff; font-weight: 700; font-size: 12px; padding: 8px 10px; }
        .inv-tgrid { display: grid; grid-template-columns: 60px 1fr 160px 160px 140px; gap: 8px; align-items: center; }
        .inv-tbody { padding: 6px 10px 0; }
        .inv-tr { padding: 10px 0; border-bottom: 1px solid rgba(0,0,0,0.08); font-size: 12px; }
        .inv-right { text-align: right; }
        .inv-center-cell { text-align: center; }

        .inv-foot { display: grid; grid-template-columns: 1fr 360px; gap: 10px; padding: 10px; }
        .inv-totals { font-size: 12px; }
        .inv-total-row { display: flex; justify-content: space-between; padding: 2px 0; }
        .inv-total-strong { font-weight: 700; padding-top: 6px; }

        .inv-sign { margin-top: 28px; display: grid; grid-template-columns: 1fr 1fr; }
        .inv-sign-left { font-size: 11px; }
        .inv-sign-line { margin-top: 14px; border-top: 2px solid rgba(0,0,0,0.55); width: 240px; }
        .inv-sign-title { margin-top: 6px; font-weight: 700; }

        @media print {
          /* Print ONLY the invoice content (hide the app + modal chrome). */
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          body * { visibility: hidden !important; }
          .inv-print-area, .inv-print-area * { visibility: visible !important; }
          /* Avoid clipping: keep normal flow for printed content. */
          .inv-print-area { position: static; width: 100%; }
          .inv-page { max-width: none !important; margin: 0 !important; padding: 0 !important; }
          .inv-root { padding: 0 !important; }
          .inv-table, .inv-box { page-break-inside: avoid; break-inside: avoid; }
          .inv-tr { break-inside: avoid; }

          .inv-print-hide { display: none !important; }
        }

        @page {
          size: A4;
          margin: 12mm;
        }
      `}</style>

      <div className="inv-root inv-page inv-print-area">
        <div className="inv-top">
          <div className="inv-logo-wrap">
            <div className="inv-logo" aria-label="Company logo" title={company.name}>
              <svg viewBox="0 0 100 100" width="92" height="92" aria-hidden="true">
                <defs>
                  <radialGradient id="invRing" cx="30%" cy="30%" r="75%">
                    <stop offset="0%" stopColor="#b87333" />
                    <stop offset="55%" stopColor="#8b4a2a" />
                    <stop offset="100%" stopColor="#6e3721" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="49" fill="url(#invRing)" />
                <circle cx="50" cy="50" r="38" fill="#0b1320" />

                <text
                  x="50"
                  y="52"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="700"
                  fill="#ffffff"
                  fontFamily="Arial, Helvetica, sans-serif"
                >
                  CWS
                </text>
                <text
                  x="50"
                  y="68"
                  textAnchor="middle"
                  fontSize="7.5"
                  fill="#d1d5db"
                  fontFamily="Arial, Helvetica, sans-serif"
                >
                  Cox Web
                </text>
                <text
                  x="50"
                  y="76.5"
                  textAnchor="middle"
                  fontSize="7.5"
                  fill="#d1d5db"
                  fontFamily="Arial, Helvetica, sans-serif"
                >
                  Solutions
                </text>
              </svg>
            </div>
          </div>

          <div className="inv-center">
            <div className="inv-company">{company.name}</div>
            <div className="inv-tagline">{company.tagline}</div>
            <div className="inv-title">{company.title}</div>
          </div>

          <div className="inv-print-wrap inv-print-hide">
            <button type="button" className="inv-print-btn" onClick={() => window.print()}>
              Print
            </button>
          </div>
        </div>

        {loading === "loading" ? (
          <div style={{ padding: 16 }}>Loading…</div>
        ) : error ? (
          <div style={{ padding: 16, color: "#b91c1c" }}>{error}</div>
        ) : !n ? (
          <div style={{ padding: 16 }}>No invoice data.</div>
        ) : (
          <>
            <div className="inv-mid">
              <div className="inv-box">
                <div className="inv-box-h center">Bill To:</div>
                <div className="inv-box-b">
                  <div>
                    <b>Client Name:</b> {billTo.client || "—"}
                  </div>
                  <div>
                    <b>Company Name:</b> {billTo.company || "—"}
                  </div>
                  <div>
                    <b>Phone:</b> {billTo.phone || "—"}
                  </div>
                  <div>
                    <b>Address:</b> {billTo.address || "—"}
                  </div>
                </div>
              </div>

              <div className="inv-box">
                <div className="inv-meta-row">
                  <div className="inv-meta-k">Invoice#</div>
                  <div className="inv-meta-v">{meta.invoiceNo || "—"}</div>
                </div>
                <div className="inv-meta-row">
                  <div className="inv-meta-k">Invoice Date</div>
                  <div className="inv-meta-v">{meta.invoiceDate || "—"}</div>
                </div>
                <div className="inv-meta-row">
                  <div className="inv-meta-k">Terms</div>
                  <div className="inv-meta-v">{meta.terms || "—"}</div>
                </div>
              </div>
            </div>

            <div className="inv-table">
              <div className="inv-thead">
                <div className="inv-tgrid">
                  <div>SL</div>
                  <div>Service Description</div>
                  <div className="inv-center-cell">Month</div>
                  <div className="inv-right">Unit Price (BDT)</div>
                  <div className="inv-right">Total (BDT)</div>
                </div>
              </div>

              <div className="inv-tbody">
                {(items.length
                  ? items
                  : [
                      {
                        description: n.invoice_details || "Services",
                        month: n.date
                          ? new Date(n.date).toLocaleString(undefined, { month: "long", year: "numeric" })
                          : "",
                        unit_price: unitPriceVal,
                        total: subtotalVal,
                      },
                    ]
                ).map((it, idx) => {
                  const desc = safeText(it.description ?? it.service ?? it.title ?? it.name ?? it.item ?? "Services");
                  const month = safeText(it.month ?? it.period ?? "");
                  const unit = it.unit_price ?? it.price ?? it.amount ?? unitPriceVal;
                  const lineTotal = it.total ?? it.line_total ?? it.amount ?? subtotalVal;
                  return (
                    <div key={idx} className="inv-tr inv-tgrid">
                      <div>{idx + 1}</div>
                      <div>{desc || "—"}</div>
                      <div className="inv-center-cell">
                        {month ||
                          (n.date ? new Date(n.date).toLocaleString(undefined, { month: "long", year: "numeric" }) : "—")}
                      </div>
                      <div className="inv-right">{money(unit)}</div>
                      <div className="inv-right">{money(lineTotal)}</div>
                    </div>
                  );
                })}
              </div>

              <div className="inv-foot">
                <div />
                <div className="inv-totals">
                  <div className="inv-total-row">
                    <span>Unit Price:</span>
                    <span>{money(unitPriceVal)}</span>
                  </div>
                  <div className="inv-total-row">
                    <span>Subtotal:</span>
                    <span>{money(subtotalVal)}</span>
                  </div>
                  <div className="inv-total-row">
                    <span>Discount:</span>
                    <span>{discountPct > 0 ? `${discountPct}%` : "0%"}</span>
                  </div>
                  <div className="inv-total-row inv-total-strong">
                    <span>Total Payable:</span>
                    <span>{money(payable)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="inv-sign">
              <div className="inv-sign-left">
                <div className="inv-sign-line" />
                <div className="inv-sign-title">Signature:</div>
                <div style={{ marginTop: 4 }}>{safeText(invoice?.signature_name ?? "Ahad Noor Sobhan Zihadi")}</div>
                <div>{safeText(invoice?.signature_title ?? "Managing Director")}</div>
                <div>{safeText(invoice?.signature_company ?? company.name)}</div>
                <div>{safeText(invoice?.signature_phone ?? "")}</div>
              </div>
              <div />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

