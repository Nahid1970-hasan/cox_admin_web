import { Suspense, useEffect, useState } from "react";
import { Loader } from "../../components/style/Loader_styled";
import { Toast } from "../../components/Toast";
import DeleteModal from "../../layouts/DeleteModal";
import { deleteProject, getProject, listProjectDashboard } from "../../api/projects";
import { ProjectModal } from "../Modal/ProjectModal";
import { Flex } from "../../components/style/Flex_styled";
import DataGrid from "../../components/DataGrid";
import { normalizeProjectRow } from "../../utils/projectNormalize";

function stringifyNestedForGrid(row) {
  const out = { ...row };
  const keepAsString = new Set(["image_preview", "img_url", "image_file"]);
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

export const ProjectsGrid = () => {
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
      const list = await listProjectDashboard();
      const raw = list || [];
      const enriched = raw
        .map((item) => {
          const n = normalizeProjectRow(item);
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

  function onAddProject() {
    setIsAdd(true);
    setEditing({});
    setOpenModal(true);
  }

  async function onEditProject(projectId) {
    try {
      setIsAdd(false);
      setLoading("loading");
      const detail = await getProject(projectId);
      const row = rows.find((r) => String(r.project_id) === String(projectId));
      const d = detail && typeof detail === "object" && !Array.isArray(detail) ? detail : {};
      const merged = { ...(row || {}), ...d, project_id: projectId };
      setEditing(merged);
      setOpenModal(true);
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setLoading("succeeded");
    }
  }

  function onDeleteProject(projectId) {
    const current = rows.find((r) => String(r.project_id) === String(projectId));
    setDeleteTarget(current || { project_id: projectId });
    setDeleteOpen(true);
  }

  async function confirmDelete() {
    const projectId = deleteTarget?.project_id ?? deleteTarget?.id ?? deleteTarget?.pk;
    if (!projectId) return;
    try {
      setDeleting(true);
      await deleteProject(projectId);
      setToast({ type: "success", msg: "Project deleted." });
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
      onAddProject();
    }
    window.addEventListener("admin:add-project", handler);
    return () => window.removeEventListener("admin:add-project", handler);
  }, []);

  const columns = [
    {
      headerName: "ID",
      field: "project_id",
      key: true,
      type: "number",
      width: "72px",
      alignment: "left",
      paddingLeft: "5px",
      sortable: true,
    },
    { headerName: "Name", field: "project_name", type: "string", sortable: true, width: "160px" },
    {
      headerName: "Project link",
      field: "project_link",
      type: "link",
      linkText: "ProjectLink",
      sortable: true,
      width: "160px",
      alignment: "left",
    },
    {
      headerName: "Details",
      field: "project_details",
      type: "board",
      sortable: true,
      width: "200px",
    },
    { headerName: "Image URL", field: "img_url", type: "board", sortable: true, hide: true, width: "150px" },
    { headerName: "Image file", field: "image_file", type: "board", sortable: true, hide: true, width: "150px" },
    {
      headerName: "Preview",
      field: "image_preview",
      type: "image",
      sortable: false,
      width: "112px",
      imageWidth: 72,
      imageHeight: 72,
      imageObjectFit: "contain",
    },
    { headerName: "Date", field: "date", type: "string", sortable: true, width: "110px" },
    {
      headerName: "Status",
      field: "status",
      type: "state",
      sortable: false,
      width: "130px",
    },
    {
      headerName: "Action",
      field: "",
      type: "action",
      icons: ["edit", "delete"],
      colors: ["update", "error"],
      descriptions: ["Edit", "Delete"],
      callBacks: [onEditProject, onDeleteProject],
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
          <DataGrid columns={columns} rows={rows} emptyMessage="No projects found." />
        </Flex>
      </Flex>

      <ProjectModal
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
          deleteTarget?.project_name
            ? `project "${deleteTarget.project_name}"`
            : deleteTarget?.name
              ? `project "${deleteTarget.name}"`
              : "project"
        }
        itemId={deleteTarget?.project_id}
        loading={deleting}
        onConfirm={confirmDelete}
      />
    </Suspense>
  );
};
