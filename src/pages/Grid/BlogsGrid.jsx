import { Suspense, useEffect, useState } from "react";
import { Loader } from "../../components/style/Loader_styled";
import { Toast } from "../../components/Toast";
import DeleteModal from "../../layouts/DeleteModal";
import { Flex } from "../../components/style/Flex_styled";
import DataGrid from "../../components/DataGrid";
import { BlogsModal } from "../Modal/BlogsModal";
import { deleteBlog, getBlog, listBlogDashboard } from "../../api/blogs";
import { extractBlogImagePaths, normalizeBlog } from "../../utils/blogMedia";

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

export const BlogsGrid = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState("idle"); // idle | loading | succeeded | failed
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
      const list = await listBlogDashboard();
      const raw = list || [];

      const enriched = await Promise.all(
        raw.map(async (rawItem) => {
          const summary = normalizeBlog(rawItem);
          if (summary.blog_id == null) return null;
          try {
            const detail = await getBlog(summary.blog_id);
            const detailObj =
              detail && typeof detail === "object" && !Array.isArray(detail) ? detail : {};
            const mergedRaw = {
              // Prefer detail values for media fields (dashboard row can omit them).
              ...rawItem,
              ...detailObj,
            };
            const fromDetail = extractBlogImagePaths(detailObj);
            const fromSummary = extractBlogImagePaths(summary);
            if (!fromDetail.imgUrlRaw && fromSummary.imgUrlRaw) {
              mergedRaw.img_url = fromSummary.imgUrlRaw;
            }
            if (!fromDetail.fileRaw && fromSummary.fileRaw) {
              mergedRaw.image_file = summary.image_file ?? fromSummary.fileRaw;
            }
            const merged = normalizeBlog(mergedRaw);
            return stringifyNestedForGrid(merged);
          } catch {
            return stringifyNestedForGrid(summary);
          }
        })
      );

      setRows(enriched.filter(Boolean));
      setLoading("succeeded");
    } catch (err) {
      setLoading("failed");
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  }

  async function onAddBlog() {
    setIsAdd(true);
    setEditing({});
    setOpenModal(true);
  }

  async function onEditBlog(blogId) {
    try {
      setIsAdd(false);
      setLoading("loading");
      const detail = await getBlog(blogId);
      const row = rows.find((r) => String(r.blog_id) === String(blogId));
      const d = detail && typeof detail === "object" && !Array.isArray(detail) ? detail : {};
      const id = blogId ?? row?.blog_id ?? d?.blog_id ?? d?.id ?? d?.pk;
      const merged = {
        ...(row || {}),
        ...d,
        blog_id: id,
      };
      const fromDetail = extractBlogImagePaths(d);
      if (row && (!fromDetail.imgUrlRaw || !fromDetail.fileRaw)) {
        const fromRow = extractBlogImagePaths(row);
        if (!fromDetail.imgUrlRaw && fromRow.imgUrlRaw) merged.img_url = fromRow.imgUrlRaw;
        if (!fromDetail.fileRaw && fromRow.fileRaw) merged.image_file = row.image_file ?? fromRow.fileRaw;
      }
      setEditing(normalizeBlog(merged));
      setOpenModal(true);
    } catch (err) {
      setToast({ type: "error", msg: getErrorMessage(err) });
    } finally {
      setLoading("succeeded");
    }
  }

  async function onDeleteBlog(blogId) {
    const current = rows.find((r) => String(r.blog_id) === String(blogId));
    setDeleteTarget(current || { blog_id: blogId });
    setDeleteOpen(true);
  }

  async function confirmDelete() {
    const blogId = deleteTarget?.blog_id ?? deleteTarget?.id ?? deleteTarget?.pk;
    if (!blogId) return;
    try {
      setDeleting(true);
      await deleteBlog(blogId);
      setToast({ type: "success", msg: "Blog deleted successfully." });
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
    onAddBlog();
    }
    window.addEventListener("admin:add-blog", handler);
    return () => window.removeEventListener("admin:add-blog", handler);
  }, []);


  const columns = [
    { headerName: "ID", field: "blog_id", key: true, type: "number", width: "70px" ,alignment: "left",paddingLeft: "5px"},
    { headerName: "Title", field: "blog_title", type: "string", sortable: true, width: "150px" },
    {
      headerName: "Link",
      field: "blog_link",
      type: "link",
      linkText: "BlogLink",
      sortable: true,
      width: "160px",
      alignment: "left",
    },
    {
      headerName: "Blog Content",
      field: "blog_content",
      type: "board",
      sortable: true,
      width: "180px",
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
      descriptions: ["edit", "delete"],
      callBacks: [onEditBlog, onDeleteBlog],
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

      <Flex row >
        <Flex md={12} padding="0 !important">
          <DataGrid columns={columns} rows={rows} emptyMessage="No blogs found." />
        </Flex>
      </Flex>

      <BlogsModal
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
          deleteTarget?.blog_title
            ? `blog "${deleteTarget.blog_title}"`
            : deleteTarget?.name
              ? `blog "${deleteTarget.name}"`
              : "blog"
        }
        itemId={deleteTarget?.blog_id}
        loading={deleting}
        onConfirm={confirmDelete}
      />
    </Suspense>
  );
};