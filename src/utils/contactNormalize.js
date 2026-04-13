/** Normalize contact list/detail for grid + forms (varied API field names). */
export function normalizeContactRow(p) {
  if (p == null || typeof p !== "object") return null;
  const contact_id = p?.contact_id ?? p?.id ?? p?.pk;
  if (contact_id === undefined || contact_id === null || String(contact_id).trim() === "") return null;

  const rawDate = p?.date ?? p?.created_at ?? p?.created_on ?? p?.submitted_at ?? "";
  const dateStr = rawDate != null && rawDate !== "" ? String(rawDate).slice(0, 10) : "";

  return {
    ...p,
    rowKey: contact_id,
    contact_id,
    name: p?.name != null ? String(p.name) : String(p?.full_name ?? p?.sender_name ?? ""),
    email: p?.email != null ? String(p.email) : "",
    message: p?.message != null ? String(p.message) : String(p?.body ?? p?.content ?? ""),
    date: dateStr,
  };
}
