import { Suspense, useEffect, useState } from "react";
import { Loader } from "../../components/style/Loader_styled";
import { Toast } from "../../components/Toast";
import DeleteModal from "../../layouts/DeleteModal";
import {
  deleteClientSetup,
  getClientDetail,
  listClientsDashboard,
} from "../../api/clientsSetup";
import { ClientSetupModal } from "../Modal/ClientSetupModal";
import { Flex } from "../../components/style/Flex_styled";
import DataGrid from "../../components/DataGrid";
import { normalizeClientSetupRow } from "../../utils/clientSetupNormalize";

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

export function ClientSetupGrid() {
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
      const list = await listClientsDashboard();
      const raw = list || [];
      const enriched = raw
        .map((item) => {
          const n = normalizeClientSetupRow(item);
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

  function onAddClient() {
    setIsAdd(true);
    setEditing({});
    setOpenModal(true);
  }

  async function onEditClient(clientId) {
    try {
      setIsAdd(false);
      setLoading("loading");
      const detail = await getClientDetail(clientId);
      const row = rows.find((r) => String(r.client_id) === String(clientId));
      const d = detail && typeof detail === "object" && !Array.isArray(detail) ? detail : {};
      const merged = { ...(row || {}), ...d, client_id: clientId };
      setEditing(merged);
      setOpenModal(true);
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setLoading("succeeded");
    }
  }

  function onDeleteClient(clientId) {
    const current = rows.find((r) => String(r.client_id) === String(clientId));
    setDeleteTarget(current || { client_id: clientId });
    setDeleteOpen(true);
  }

  async function confirmDelete() {
    const clientId = deleteTarget?.client_id ?? deleteTarget?.id ?? deleteTarget?.pk;
    if (!clientId) return;
    try {
      setDeleting(true);
      await deleteClientSetup(clientId);
      setToast({ type: "success", msg: "Client deleted." });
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
      onAddClient();
    }
    window.addEventListener("admin:add-client-setup", handler);
    return () => window.removeEventListener("admin:add-client-setup", handler);
  }, []);

  const columns = [
    {
      headerName: "ID",
      field: "client_id",
      key: true,
      type: "number",
      width: "72px",
      alignment: "left",
      paddingLeft: "5px",
      sortable: true,
    },
    { headerName: "Client name", field: "client_name", type: "string", sortable: true, width: "160px" },
    { headerName: "Email", field: "email", type: "string", sortable: true, width: "200px" },
    { headerName: "Phone", field: "phone_number", type: "string", sortable: true, width: "140px" },
    { headerName: "Company", field: "client_company_name", type: "string", sortable: true, width: "170px" },
    {
      headerName: "Address",
      field: "address",
      type: "board",
      sortable: true,
      width: "220px",
    },
    { headerName: "Date", field: "date", type: "string", sortable: true, width: "110px" },
    {
      headerName: "Action",
      field: "",
      type: "action",
      icons: ["edit", "delete"],
      colors: ["update", "error"],
      descriptions: ["Edit", "Delete"],
      callBacks: [onEditClient, onDeleteClient],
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
          <DataGrid columns={columns} rows={rows} emptyMessage="No clients found." />
        </Flex>
      </Flex>

      <ClientSetupModal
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
          deleteTarget?.client_name
            ? `client "${deleteTarget.client_name}"`
            : "client"
        }
        itemId={deleteTarget?.client_id}
        loading={deleting}
        onConfirm={confirmDelete}
      />
    </Suspense>
  );
}
