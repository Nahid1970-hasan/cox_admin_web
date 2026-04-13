import { Suspense, useEffect, useMemo, useState } from "react";
import { Loader } from "../../components/style/Loader_styled";
import { Toast } from "../../components/Toast";
import {
  deleteUser,
  getUser,
  listAllUsers,
} from "../../api/users";
import { UserModal } from "./UserModal";
import DataGrid from "../../components/DataGrid";
import { CardBody } from "../../components/style/Card_styled";
import { Flex } from "../../components/style/Flex_styled";

function normalizeUser(u) {
  const id = u?.id ?? u?.pk ?? u?.user_id ?? u?.uid;
  const rawStatus =
    u?.status != null
      ? String(u.status)
      : typeof u?.is_active === "boolean"
        ? u.is_active
          ? "active"
          : "inactive"
        : u?.active != null
          ? Boolean(u.active)
            ? "active"
            : "inactive"
          : "";

  const normalizedStatus = String(rawStatus || "")
    .trim()
    .toLowerCase();
  const statusChip = {
    label: normalizedStatus ? normalizedStatus[0].toUpperCase() + normalizedStatus.slice(1) : "—",
    color: normalizedStatus === "active" ? "success" : "error",
  };

  return {
    ...u,
    id,
    username: u?.username ?? u?.name ?? u?.full_name ?? "",
    email: u?.email ?? u?.user_email ?? "",
    role: u?.role ?? u?.user_role ?? u?.user_type ?? "",
    status: statusChip,
  };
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

export const UserDashboardGrid = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState("idle"); // idle | loading | succeeded | failed
  const [toast, setToast] = useState({ type: "idle", msg: "" });
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [isAdd, setIsAdd] = useState(true);

  async function refresh() {
    try {
      setLoading("loading");
      const list = await listAllUsers();
      setRows((list || []).map(normalizeUser).filter((u) => u.id != null));
      setLoading("succeeded");
    } catch (err) {
      setLoading("failed");
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  }

  async function onAddUser() {
    setIsAdd(true);
    setEditing({});
    setOpenModal(true);
  }

  async function onEditUser(id) {
    setIsAdd(false);
    try {
      setLoading("loading");
      const detail = await getUser(id);
      setEditing(detail || { id });
      setOpenModal(true);
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setLoading("succeeded");
    }
  }

  async function onChangeRole(id) {
    // Role editing is handled inside the edit modal.
    onEditUser(id);
  }

  async function onDeleteUser(id) {
    const ok = window.confirm("Delete this user?");
    if (!ok) return;
    try {
      await deleteUser(id);
      setToast({ type: "success", msg: "User deleted." });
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
      onAddUser();
    }
    window.addEventListener("admin:add-user", handler);
    return () => window.removeEventListener("admin:add-user", handler);
  }, []);

  const columns = useMemo(
    () => [
      { headerName: "ID", field: "id", key: true, type: "number", width: "75px" },
      { headerName: "Username", field: "username", type: "string", sortable: true, width: "180px" },
      { headerName: "Email", field: "email", type: "string", sortable: true, width: "120px" },
      { headerName: "Role", field: "role", type: "string", sortable: true, width: "120px" },
      {
        headerName: "Active",
        field: "status",
        type: "state",
        sortable: true,
        width: "110px",
      },
      // {
      //   headerName: "Action",
      //   field: "",
      //   type: "action",
      //   icons: ["edit", "manage_accounts", "delete"],
      //   colors: ["update", "primary", "error"],
      //   descriptions: ["edit", "role", "delete"],
      //   callBacks: [onEditUser, onChangeRole, onDeleteUser],
      // },
    ],
    [rows]
  );

  return (
    <Suspense fallback={<Loader />}>
      <Flex row>
        <Flex md={12} padding="0 !important">
          {toast.type !== "idle" ? (
            toast.type === "error" ? (
              <Toast msg={toast.msg} color="error" />
            ) : (
              <Toast color="success" icon="task_alt" msg={toast.msg} />
            )
          ) : null}

          {loading === "loading" ? <Loader /> : null}
          <CardBody>
            <DataGrid columns={columns} rows={rows} />
          </CardBody>
          <UserModal
            add={isAdd}
            open={openModal}
            setOpen={setOpenModal}
            data={editing || {}}
            onSaved={refresh}
          />
        </Flex>
      </Flex>
    </Suspense>
  );
};