const defaultApiBase = () =>
  (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

/**
 * Build a browser-usable absolute URL for uploaded media or API-relative paths.
 */
export function absoluteMediaUrl(v, apiBase = defaultApiBase()) {
  if (v == null || v === "") return "";
  const s = String(v).trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.startsWith("//")) return `https:${s}`;
  const path = s.startsWith("/") ? s : `/${s.replace(/^\/+/, "")}`;
  const clean = path.replace(/^\/+/, "");

  if (clean.startsWith("media/")) {
    return `${apiBase}/${clean}`;
  }
  if (clean.startsWith("project_images/") || clean.startsWith("blog_images/")) {
    return `${apiBase}/media/${clean}`;
  }
  return `${apiBase}${path}`;
}

/** String path/URL from API fields that may be a plain string or nested `{ url }` (DRF). */
function mediaPathString(v) {
  if (v == null || v === "") return "";
  if (typeof v === "string") return v.trim();
  if (typeof v === "object") {
    const u = v.url ?? v.file ?? v.path;
    if (u != null && u !== "") return String(u).trim();
  }
  return "";
}

/**
 * Normalize image-related fields from various Django / DRF response shapes.
 */
export function extractBlogImagePaths(p) {
  let imgUrlRaw = mediaPathString(p?.img_url);
  if (!imgUrlRaw) imgUrlRaw = mediaPathString(p?.image_url);

  const imgf = p?.image_file ?? p?.blog_image ?? p?.image;
  const fileRaw = mediaPathString(imgf);

  return { imgUrlRaw, fileRaw };
}

function statusChipColor(normalizedStatus) {
  if (normalizedStatus === "completed") return "success";
  if (normalizedStatus === "ongoing") return "warning";
  if (normalizedStatus === "incoming") return "info";
  if (normalizedStatus === "active") return "success";
  return "default";
}

export function normalizeBlog(p) {
  const blog_id = p?.blog_id ?? p?.id ?? p?.pk;
  let rawStatus = p?.status ?? "";
  if (rawStatus != null && typeof rawStatus === "object" && rawStatus.label != null) {
    rawStatus = rawStatus.label;
  }
  const normalizedStatus = String(rawStatus || "")
    .trim()
    .toLowerCase();

  const { imgUrlRaw, fileRaw } = extractBlogImagePaths(p);

  const previewFromUrl = imgUrlRaw ? absoluteMediaUrl(imgUrlRaw) : "";
  const previewFromFile = fileRaw ? absoluteMediaUrl(fileRaw) : "";
  const previewFromApiField =
    typeof p?.image_preview === "string" && p.image_preview.trim() !== ""
      ? absoluteMediaUrl(p.image_preview.trim())
      : "";
  // Prefer uploaded file path for grid preview; fall back to URL fields.
  const image_preview = previewFromFile || previewFromUrl || previewFromApiField;

  return {
    ...p,
    rowKey: blog_id,
    blog_id,
    blog_title: p?.blog_title ?? p?.name ?? p?.title ?? "",
    date: p?.date != null && p?.date !== "" ? String(p.date).slice(0, 10) : "",
    blog_content: p?.blog_content ?? p?.description ?? "",
    blog_link: p?.blog_link != null ? String(p.blog_link) : "",
    img_url: imgUrlRaw,
    image_file: fileRaw,
    image_preview,
    status: {
      label: normalizedStatus
        ? normalizedStatus[0].toUpperCase() + normalizedStatus.slice(1)
        : "—",
      color: statusChipColor(normalizedStatus),
    },
  };
}
