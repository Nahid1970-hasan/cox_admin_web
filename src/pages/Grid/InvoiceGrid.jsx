import { Suspense, useEffect, useState } from "react";
import { Loader } from "../../components/style/Loader_styled";
import { Toast } from "../../components/Toast";
import DeleteModal from "../../layouts/DeleteModal";
import {
  deleteInvoice,
  generateInvoicesBulkRequest,
  getInvoice,
  listInvoices,
} from "../../api/invoices";
import { InvoiceModal } from "../Modal/InvoiceModal";
import { Flex } from "../../components/style/Flex_styled";
import DataGrid from "../../components/DataGrid";
import {
  buildInvoiceStatusChip,
  normalizeInvoiceRecord,
} from "../../utils/invoiceNormalize";
import { openInvoiceReportInNewTab } from "../../utils/invoiceReportNav";

function stringifyNestedForGrid(row) {
  const out = { ...row };
  const keepAsString = new Set(["pdf_url", "invoice_link", "invoice_details"]);
  for (const [k, v] of Object.entries(out)) {
    if (v == null) continue;
    if (keepAsString.has(k) && typeof v === "string") continue;
    if (typeof v === "boolean") {
      out[k] = String(v);
      continue;
    }
    if (typeof v === "object") {
      const isChip = "label" in v && "color" in v && typeof v.label === "string";
      if (isChip) continue;
      try {
        out[k] = JSON.stringify(v);
      } catch {
        out[k] = String(v);
      }
    }
  }
  return out;
}

function normalizeInvoice(p) {
  const base = normalizeInvoiceRecord(p);
  if (!base) return null;
  const ns = base._normalizedStatus;
  const { _normalizedStatus, ...rest } = base;
  return {
    ...rest,
    status: buildInvoiceStatusChip(ns),
  };
}

function getErrorMessage(err) {
  const data = err?.response?.data;
  if (data instanceof Blob) {
    return err?.message || "Request failed.";
  }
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

export const InvoiceGrid = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState("idle");
  const [toast, setToast] = useState({ type: "idle", msg: "" });
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [isAdd, setIsAdd] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  function openInvoiceReport(row) {
    const id = row?.invoice_id ?? row?.id ?? row?.pk;
    if (id == null || String(id).trim() === "") return;
    openInvoiceReportInNewTab(id);
  }

  async function refresh() {
    try {
      setLoading("loading");
      const list = await listInvoices();
      const raw = list || [];
      const enriched = raw
        .map((item) => {
          const n = normalizeInvoice(item);
          return n ? stringifyNestedForGrid(n) : null;
        })
        .filter(Boolean);
      setRows(
        enriched.filter(
          (r) => r.invoice_id != null && r.invoice_id !== "" && String(r.invoice_id).trim() !== ""
        )
      );
      setLoading("succeeded");
    } catch (err) {
      setLoading("failed");
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  }

  async function onAddInvoice() {
    setIsAdd(true);
    setEditing({});
    setOpenModal(true);
  }

  async function onGeneratePdf(invoiceId) {
    const id = invoiceId ?? "";
    if (!id) return;
    setToast({ type: "idle", msg: "" });
    openInvoiceReportInNewTab(id);
  }

  async function onEditInvoice(invoiceId) {
    try {
      setIsAdd(false);
      setLoading("loading");
      const detail = await getInvoice(invoiceId);
      const row = rows.find((r) => String(r.invoice_id) === String(invoiceId));
      const d = detail && typeof detail === "object" && !Array.isArray(detail) ? detail : {};
      const merged = {
        ...(row || {}),
        ...d,
        invoice_id: invoiceId ?? d?.invoice_id ?? row?.invoice_id,
      };
      setEditing(merged);
      setOpenModal(true);
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setLoading("succeeded");
    }
  }

  async function onDeleteInvoice(invoiceId) {
    const current = rows.find((r) => String(r.invoice_id) === String(invoiceId));
    setDeleteTarget(current || { invoice_id: invoiceId });
    setDeleteOpen(true);
  }

  async function confirmDelete() {
    const invoiceId = deleteTarget?.invoice_id ?? deleteTarget?.id ?? deleteTarget?.pk;
    if (!invoiceId) return;
    try {
      setDeleting(true);
      await deleteInvoice(invoiceId);
      setToast({ type: "success", msg: "Invoice deleted." });
      setDeleteOpen(false);
      setDeleteTarget(null);
      await refresh();
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setDeleting(false);
    }
  }

  async function onGenerateBulk() {
    try {
      setToast({ type: "idle", msg: "" });
      const res = await generateInvoicesBulkRequest();
      const d = res.data;
      if (d && typeof d === "object" && typeof d.message === "string") {
        setToast({ type: "success", msg: d.message });
      } else {
        setToast({ type: "success", msg: "Generate request completed." });
      }
      await refresh();
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    function handler() {
      onAddInvoice();
    }
    window.addEventListener("admin:add-invoice", handler);
    return () => window.removeEventListener("admin:add-invoice", handler);
  }, []);

  const columns = [
    { headerName: "ID", field: "invoice_id", key: true, type: "number", width: "70px",hide:true, alignment: "left", paddingLeft: "5px" },
    { headerName: "Company Name", field: "client_company", type: "string", sortable: true, width: "150px" },
    { headerName: "Client Name", field: "client_name", type: "string", sortable: true, width: "150px" },  
    {
      headerName: "Invoice Number",
      field: "invoice_number",
      type: "textButton",
      sortable: true,
      width: "120px",
      alignment: "left",
      onClick: openInvoiceReport,
    },
    { headerName: "Address", field: "client_address", type: "string", sortable: true, width: "150px" },
    { headerName: "Phone Number", field: "client_phone", type: "string", sortable: true, width: "110px" },
    { headerName: "Total Amount", field: "total_price", type: "string", sortable: true, width: "130px", alignment: "right" },
    { headerName: "Date", field: "date", type: "string", sortable: true, width: "110px" },
    {
      headerName: "Details",
      field: "billing_description",
      type: "board",
      sortable: true,
      width: "200px",
    },
    {
      headerName: "Link",
      field: "invoice_link",
      type: "link",
      linkText: "Open",
      sortable: false,
      width: "100px",
      hide:true,
      alignment: "left",
    },
    {
      headerName: "PDF",
      field: "pdf_url",
      type: "link",
      linkText: "PDF",
      sortable: false,
      width: "80px",
      alignment: "center",
      hide:true,
    },
   
    {
      headerName: "Action",
      field: "",
      type: "action",
      icons: ["picture_as_pdf", "edit", "delete"],
      colors: ["primary", "update", "error"],
      descriptions: ["Generate PDF", "edit", "delete"],
      callBacks: [onGeneratePdf, onEditInvoice, onDeleteInvoice],
    },
  ];

  return (
    <Suspense fallback={<Loader />}>
      {toast.type !== "idle" ? (
        toast.type === "error" ? (
          <Toast msg={toast.msg} color="error" />
        ) : (
          <Toast color="success" icon="task_alt" msg={toast.msg} />
        )
      ) : null}

      {loading === "loading" ? <Loader /> : null}

      <Flex row>
        <Flex md={12} padding="0 !important">
          <DataGrid columns={columns} rows={rows} />
        </Flex>
      </Flex>

      <InvoiceModal add={isAdd} open={openModal} setOpen={setOpenModal} data={editing || {}} onSaved={refresh} />

      <DeleteModal
        open={deleteOpen}
        setOpen={setDeleteOpen}
        title="Confirm Delete"
        itemName={
          deleteTarget?.invoice_number
            ? `invoice "${deleteTarget.invoice_number}"`
            : deleteTarget?.number
              ? `invoice "${deleteTarget.number}"`
              : "invoice"
        }
        itemId={deleteTarget?.invoice_id}
        loading={deleting}
        onConfirm={confirmDelete}
      />
    </Suspense>
  );
};
