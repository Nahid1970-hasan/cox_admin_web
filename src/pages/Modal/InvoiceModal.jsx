import { Formik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { AlertButton, PrimaryButton } from "../../components/Button";
import { DatePickerField } from "../../components/DatePicker/DatePickerField";
import { Modal } from "../../components/Modal";
import { Input } from "../../components/style/Input_styled";
import { Label } from "../../components/style/Label";
import { Toast } from "../../components/Toast";
import { createInvoice, generateInvoicePdfRequest, patchInvoice } from "../../api/invoices";
import { Flex } from "../../components/style/Flex_styled";
import { normalizeInvoiceRecord } from "../../utils/invoiceNormalize";
import { openInvoiceReportInNewTab } from "../../utils/invoiceReportNav";
import {
  clampDiscountPercent,
  formatComputedTotalPrice,
  parseInvoiceNum,
  payableFromSubtotalAndDiscountPercent,
} from "../../utils/invoiceTotals";

function getErrorMessage(err) {
  const data = err?.response?.data;
  if (!data) return err?.message || "Request failed.";
  if (typeof data === "string") return data;
  if (typeof data?.detail === "string") return data.detail;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.error === "string") return data.error;
  for (const key of Object.keys(data)) {
    const v = data[key];
    if (Array.isArray(v) && v[0]) return String(v[0]);
    if (typeof v === "string") return v;
  }
  return err?.message || "Request failed.";
}

function formatDateForInput(v) {
  if (v == null || v === "") return "";
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export const InvoiceModal = ({ add, open, setOpen = () => {}, data, onSaved }) => {
  const [disabled, setDisabled] = useState(false);
  const [toast, setToast] = useState({ type: "idle", msg: "" });
  const [generating, setGenerating] = useState(false);

  const initialValues = useMemo(() => {
    const raw = data && typeof data === "object" ? data : {};
    const n = normalizeInvoiceRecord(raw);

    // Try to populate the PDF-editor fields from whatever the API already has.
    const unitPriceRaw =
      raw?.unit_price ?? raw?.unitPrice ?? raw?.price ?? raw?.amount ?? n?.amount ?? "";
    const discountRaw = raw?.discount ?? raw?.discount_percent ?? raw?.discountPct ?? "";
    const totalRaw =
      raw?.total_price ?? raw?.total ?? raw?.grand_total ?? raw?.invoice_amount ?? n?.amount ?? "";

    const unitStr = unitPriceRaw == null ? "" : String(unitPriceRaw);
    const discStr = discountRaw == null ? "" : String(discountRaw);
    const computedTotal =
      unitStr !== "" || discStr !== "" ? formatComputedTotalPrice(unitStr, discStr) : "";

    return {
      invoice_id: n?.invoice_id ?? raw?.invoice_id ?? raw?.id ?? raw?.pk ?? "",

      company_owner: raw?.company_owner ?? raw?.company_name ?? raw?.owner ?? "COX WEB SOLUTIONS",
      company_title: raw?.company_title ?? raw?.company_tagline ?? raw?.tagline ?? "Innovate, Integrate, Elevate",

      invoice_no: raw?.invoice_no ?? raw?.number ?? n?.invoice_number ?? "",
      invoice_date: formatDateForInput(raw?.invoice_date ?? raw?.date ?? n?.date ?? ""),

      client_name: raw?.client_name ?? raw?.bill_to ?? n?.client_name ?? "",
      client_company: raw?.client_company ?? raw?.company ?? "",
      phone: raw?.client_phone ?? raw?.phone ?? "",
      address: raw?.client_address ?? raw?.address ?? "",

      unit_price: unitStr,
      discount: discStr,
      total_price: computedTotal !== "" ? computedTotal : totalRaw == null ? "" : String(totalRaw),

      billing_description:
        raw?.billing_description ?? raw?.service ?? raw?.description ?? n?.invoice_details ?? "",
    };
  }, [data]);

  useEffect(() => {
    if (!open) {
      setToast({ type: "idle", msg: "" });
      setDisabled(false);
    }
  }, [open]);

  const validate = (values) => {
    const errors = {};

    if (!values.company_owner || !String(values.company_owner).trim()) {
      errors.company_owner = "Company (owner) required";
    } else if (String(values.company_owner).length > 255) {
      errors.company_owner = "Maximum 255 characters";
    }

    if (values.company_title && String(values.company_title).length > 255) {
      errors.company_title = "Maximum 255 characters";
    }

    if (!values.invoice_no || !String(values.invoice_no).trim()) {
      errors.invoice_no = "Invoice No required";
    } else if (String(values.invoice_no).length > 100) {
      errors.invoice_no = "Maximum 100 characters";
    }

    if (values.client_name && String(values.client_name).length > 255) {
      errors.client_name = "Maximum 255 characters";
    }

    if (values.client_company && String(values.client_company).length > 255) {
      errors.client_company = "Maximum 255 characters";
    }

    if (values.phone && String(values.phone).length > 100) {
      errors.phone = "Maximum 100 characters";
    }

    if (values.address && String(values.address).length > 500) {
      errors.address = "Maximum 500 characters";
    }

    for (const k of ["unit_price", "total_price"]) {
      const v = values[k];
      if (v === "" || v == null) continue;
      const num = Number(String(v).replace(/,/g, ""));
      if (!Number.isFinite(num) || num < 0) errors[k] = "Enter a valid number";
    }
    if (values.discount !== "" && values.discount != null) {
      const d = parseInvoiceNum(values.discount);
      if (!Number.isFinite(d) || d < 0) errors.discount = "Enter a valid number";
      else if (d > 100) errors.discount = "Maximum 100%";
    }

    if (values.billing_description && String(values.billing_description).length > 10000) {
      errors.billing_description = "Maximum 10000 characters";
    }

    return errors;
  };

  const submitForm = async (values) => {
    setDisabled(true);
    setToast({ type: "idle", msg: "" });

    try {
      const sub = parseInvoiceNum(values.unit_price);
      const pct = clampDiscountPercent(values.discount);
      const totalNum = payableFromSubtotalAndDiscountPercent(sub, values.discount);

      const payload = {
        company_name: String(values.company_owner || "").trim(),
        company_tagline: String(values.company_title || "").trim(),
        invoice_no: String(values.invoice_no || "").trim(),
        invoice_date: values.invoice_date || "",
        client_name: String(values.client_name || "").trim(),
        client_company: String(values.client_company || "").trim(),
        client_phone: String(values.phone || "").trim(),
        client_address: String(values.address || "").trim(),
        unit_price: values.unit_price === "" ? "" : sub,
        discount: values.discount === "" ? "" : pct,
        total_price: sub === 0 && pct === 0 ? "" : totalNum,
        billing_description: values.billing_description || "",
      };

      if (add) {
        await createInvoice(payload);
      } else {
        const invoiceId = values.invoice_id;
        if (!invoiceId) throw new Error("Missing invoice id.");
        await patchInvoice(invoiceId, payload);
      }

      setToast({ type: "success", msg: add ? "Invoice created." : "Invoice updated." });
      if (typeof onSaved === "function") onSaved();

      setTimeout(() => {
        setDisabled(false);
        setOpen(false);
      }, 700);
    } catch (err) {
      setDisabled(false);
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  };

  async function onGeneratePdf(values) {
    const invoiceId = values?.invoice_id;
    if (!invoiceId) {
      setToast({ type: "error", msg: "Please save the invoice first, then generate PDF." });
      return;
    }
    try {
      setGenerating(true);
      setToast({ type: "idle", msg: "" });
      const res = await generateInvoicePdfRequest(invoiceId);
      const blob = res.data;
      const ct = String(res.headers["content-type"] || "").toLowerCase();
      if (ct.includes("application/json")) {
        const text = await blob.text();
        let j;
        try {
          j = JSON.parse(text);
        } catch {
          setToast({ type: "error", msg: text || "Unexpected response." });
          return;
        }
        if (Array.isArray(j?.detail) && j.detail[0]) {
          setToast({ type: "error", msg: String(j.detail[0]) });
          return;
        }
        if (typeof j?.detail === "string" && j.detail.trim()) {
          setToast({ type: "error", msg: j.detail });
          return;
        }
        if (j?.success === false && (j?.message || j?.error)) {
          setToast({ type: "error", msg: String(j.message || j.error) });
          return;
        }
      }
      openInvoiceReportInNewTab(invoiceId);
      if (typeof onSaved === "function") onSaved();
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setGenerating(false);
    }
  }

  return (
    <>
      {toast.type !== "idle" ? (
        toast.type === "error" ? (
          <Toast msg={toast.msg} color="error" />
        ) : (
          <Toast color="success" icon="task_alt" msg={toast.msg} />
        )
      ) : null}

      <Modal
        md={10}
        sm={11}
        xs={12}
        title={add ? "Add Invoice" : "Edit Invoice PDF"}
        open={open}
        onClose={() => setOpen(false)}
        outsideclick
      >
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={submitForm}
          enableReinitialize
        >
          {(formik) => {
            const {
              values,
              handleChange,
              handleSubmit,
              errors,
              touched,
              handleBlur,
              isValid,
              setFieldValue,
            } = formik;

            return (
              <div style={{ padding: "6px 2px" }}>
                <form onSubmit={handleSubmit}>
                  <Flex row>
                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="company_owner">Company (Owner)</label>
                      <Input
                        type="text"
                        name="company_owner"
                        id="company_owner"
                        value={values.company_owner || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.company_owner && touched.company_owner ? <Label>{errors.company_owner}</Label> : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="company_title">Company Title</label>
                      <Input
                        type="text"
                        name="company_title"
                        id="company_title"
                        value={values.company_title || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.company_title && touched.company_title ? <Label>{errors.company_title}</Label> : null}
                    </Flex>

                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="invoice_no">Invoice No</label>
                      <Input
                        type="text"
                        name="invoice_no"
                        id="invoice_no"
                        value={values.invoice_no || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.invoice_no && touched.invoice_no ? <Label>{errors.invoice_no}</Label> : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="date">Date</label>
                      <DatePickerField
                        name="invoice_date"
                        id="invoice_date"
                        value={values.invoice_date || ""}
                        onChange={(ymd) => setFieldValue("invoice_date", ymd)}
                        onBlur={handleBlur}
                      />
                    </Flex>

                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="client_name">Client Name</label>
                      <Input
                        type="text"
                        name="client_name"
                        id="client_name"
                        value={values.client_name || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.client_name && touched.client_name ? <Label>{errors.client_name}</Label> : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="client_company">Company Name</label>
                      <Input
                        type="text"
                        name="client_company"
                        id="client_company"
                        value={values.client_company || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.client_company && touched.client_company ? <Label>{errors.client_company}</Label> : null}
                    </Flex>

                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="phone">Phone</label>
                      <Input
                        type="text"
                        name="phone"
                        id="phone"
                        value={values.phone || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.phone && touched.phone ? <Label>{errors.phone}</Label> : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="address">Address</label>
                      <Input
                        type="text"
                        name="address"
                        id="address"
                        value={values.address || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.address && touched.address ? <Label>{errors.address}</Label> : null}
                    </Flex>

                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="unit_price">Unit Price</label>
                      <Input
                        type="text"
                        name="unit_price"
                        id="unit_price"
                        value={values.unit_price || ""}
                        onChange={(e) => {
                          const v = e.target.value;
                          setFieldValue("unit_price", v);
                          setFieldValue("total_price", formatComputedTotalPrice(v, values.discount));
                        }}
                        onBlur={handleBlur}
                      />
                      {errors.unit_price && touched.unit_price ? <Label>{errors.unit_price}</Label> : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="discount">Discount (%)</label>
                      <Input
                        type="text"
                        name="discount"
                        id="discount"
                        value={values.discount || ""}
                        onChange={(e) => {
                          const v = e.target.value;
                          setFieldValue("discount", v);
                          setFieldValue("total_price", formatComputedTotalPrice(values.unit_price, v));
                        }}
                        onBlur={handleBlur}
                      />
                      {errors.discount && touched.discount ? <Label>{errors.discount}</Label> : null}
                    </Flex>

                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="total_price">Total Price (auto)</label>
                      <Input
                        type="text"
                        name="total_price"
                        id="total_price"
                        value={values.total_price || ""}
                        readOnly
                        title="Subtotal (unit price) × (1 − Discount % ÷ 100)"
                        onBlur={handleBlur}
                      />
                      {errors.total_price && touched.total_price ? <Label>{errors.total_price}</Label> : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="billing_description">Billing Description</label>
                      <Input
                        as="textarea"
                        name="billing_description"
                        id="billing_description"
                        value={values.billing_description || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        height="90px"
                      />
                      {errors.billing_description && touched.billing_description ? (
                        <Label>{errors.billing_description}</Label>
                      ) : null}
                    </Flex>
                  </Flex>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      marginTop: 14,
                      paddingTop: 12,
                      borderTop: "1px solid rgba(0,0,0,0.08)",
                    }}
                  >
                    <AlertButton type="button" onClick={() => setOpen(false)} disabled={disabled || generating}>
                      Cancel
                    </AlertButton>
                    <div style={{ display: "flex", gap: 10 }}>
                      <PrimaryButton
                        type="submit"
                        color="primary"
                        disabled={!isValid || disabled || generating}
                      >
                        + Update invoice
                      </PrimaryButton>
                      <PrimaryButton
                        type="button"
                        color="girdHeader"
                        disabled={disabled || generating}
                        onClick={() => onGeneratePdf(values)}
                      >
                        Generate PDF
                      </PrimaryButton>
                    </div>
                  </div>
                </form>
              </div>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
};
