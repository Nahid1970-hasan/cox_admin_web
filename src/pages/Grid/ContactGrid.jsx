import { Suspense, useEffect, useState } from "react";
import { Loader } from "../../components/style/Loader_styled";
import { Toast } from "../../components/Toast";
import DeleteModal from "../../layouts/DeleteModal";
import { deleteContact, listContacts } from "../../api/contacts";
import { ContactModal } from "../Modal/ContactModal";
import { Flex } from "../../components/style/Flex_styled";
import DataGrid from "../../components/DataGrid";
import { normalizeContactRow } from "../../utils/contactNormalize";

function stringifyNestedForGrid(row) {
  const out = { ...row };
  for (const [k, v] of Object.entries(out)) {
    if (v == null) continue;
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

export function ContactGrid() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState("idle");
  const [toast, setToast] = useState({ type: "idle", msg: "" });
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [isAdd, setIsAdd] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function refresh() {
    try {
      setLoading("loading");
      const list = await listContacts();
      const raw = list || [];
      const enriched = raw
        .map((item) => {
          const n = normalizeContactRow(item);
          return n ? stringifyNestedForGrid(n) : null;
        })
        .filter(Boolean);
      setRows(enriched);
      setLoading("succeeded");
    } catch (err) {
      setLoading("failed");
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  }

  function onAddContact() {
    setIsAdd(true);
    setEditing({});
    setOpenModal(true);
  }

  function onReplyContact(contactId) {
    const row = rows.find((r) => String(r.contact_id) === String(contactId));
    const email = row?.email != null ? String(row.email).trim() : "";
    if (!email) {
      setToast({ type: "error", msg: "No email address for this contact." });
      return;
    }
    const name = row?.name != null ? String(row.name).trim() : "";
    const subject = name ? `Re: Your message (${name})` : "Re: Your message";
    const original = row?.message != null ? String(row.message) : "";
    const body =
      original.length > 0
        ? `\n\n---\nOriginal message:\n${original}`
        : "\n\n";
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  function onDeleteContact(contactId) {
    const current = rows.find((r) => String(r.contact_id) === String(contactId));
    setDeleteTarget(current || { contact_id: contactId });
    setDeleteOpen(true);
  }

  async function confirmDelete() {
    const contactId = deleteTarget?.contact_id ?? deleteTarget?.id ?? deleteTarget?.pk;
    if (!contactId) return;
    try {
      setDeleting(true);
      await deleteContact(contactId);
      setToast({ type: "success", msg: "Contact deleted." });
      setDeleteOpen(false);
      setDeleteTarget(null);
      await refresh();
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setDeleting(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    function handler() {
      onAddContact();
    }
    window.addEventListener("admin:add-contact", handler);
    return () => window.removeEventListener("admin:add-contact", handler);
  }, []);

  const columns = [
    {
      headerName: "ID",
      field: "contact_id",
      key: true,
      type: "number",
      width: "72px",
      alignment: "left",
      paddingLeft: "5px",
      sortable: true,
    },
    { headerName: "Name", field: "name", type: "string", sortable: true, width: "160px" },
    { headerName: "Email", field: "email", type: "string", sortable: true, width: "200px" },
    {
      headerName: "Message",
      field: "message",
      type: "board",
      sortable: true,
      width: "280px",
    },
    { headerName: "Date", field: "date", type: "string", sortable: true, width: "120px" },
    {
      headerName: "Action",
      field: "",
      type: "action",
      icons: ["reply", "delete"],
      colors: ["blue", "error"],
      descriptions: ["Reply", "Delete"],
      callBacks: [onReplyContact, onDeleteContact],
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
          <DataGrid columns={columns} rows={rows} emptyMessage="No contacts found." />
        </Flex>
      </Flex>

      <ContactModal
        add={isAdd}
        open={openModal}
        setOpen={setOpenModal}
        data={editing || {}}
        onSaved={refresh}
      />

      <DeleteModal
        open={deleteOpen}
        setOpen={setDeleteOpen}
        title="Confirm Delete"
        itemName={
          deleteTarget?.name
            ? `contact "${deleteTarget.name}"`
            : deleteTarget?.email
              ? `contact "${deleteTarget.email}"`
              : "contact"
        }
        itemId={deleteTarget?.contact_id}
        loading={deleting}
        onConfirm={confirmDelete}
      />
    </Suspense>
  );
}
