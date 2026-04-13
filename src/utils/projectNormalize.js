const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export function absoluteMediaUrl(v) {
  if (v == null || v === "") return "";
  const s = String(v).trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.startsWith("//")) return `https:${s}`;
  const path = s.startsWith("/") ? s : `/${s.replace(/^\/+/, "")}`;
  const clean = path.replace(/^\/+/, "");
  if (clean.startsWith("project_images/")) {
    return `${API_BASE}/media/${clean}`;
  }
  return `${API_BASE}${path}`;
}

/** Normalize project dashboard / detail row for grid + modal. */
export function normalizeProjectRow(p) {
  if (p == null || typeof p !== "object") return null;
  const project_id = p?.project_id ?? p?.id ?? p?.pk;
  if (project_id === undefined || project_id === null || String(project_id).trim() === "") return null;

  let rawStatus = p?.status ?? p?.project_status ?? "";
  if (rawStatus != null && typeof rawStatus === "object" && rawStatus.label != null) {
    rawStatus = rawStatus.label;
  }
  const normalizedStatus = String(rawStatus || "")
    .trim()
    .toLowerCase();

  const imgUrlRaw = p?.img_url != null ? String(p.img_url) : "";
  let fileRaw = "";
  if (typeof p?.image_file === "string") fileRaw = p.image_file;
  else if (p?.image_file && typeof p.image_file === "object" && p.image_file.url) {
    fileRaw = String(p.image_file.url);
  }

  const previewFromUrl = imgUrlRaw ? absoluteMediaUrl(imgUrlRaw) : "";
  const previewFromFile = fileRaw ? absoluteMediaUrl(fileRaw) : "";
  const image_preview = previewFromUrl || previewFromFile;

  return {
    ...p,
    rowKey: project_id,
    project_id,
    project_name: p?.project_name ?? p?.name ?? p?.title ?? "",
    date: p?.date != null && p?.date !== "" ? String(p.date).slice(0, 10) : "",
    project_details: p?.project_details ?? p?.description ?? "",
    project_link: p?.project_link != null ? String(p.project_link) : "",
    img_url: imgUrlRaw,
    image_file: fileRaw,
    image_preview,
    status: {
      label: normalizedStatus
        ? normalizedStatus[0].toUpperCase() + normalizedStatus.slice(1)
        : "—",
      color: normalizedStatus === "active" ? "success" : "error",
    },
  };
}
