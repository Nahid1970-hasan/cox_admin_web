/** Normalize client dashboard row / detail to grid + form fields. */
export function normalizeClientSetupRow(p) {
  if (p == null || typeof p !== "object") return null;
  const client_id = p?.client_id ?? p?.id ?? p?.pk;
  if (client_id === undefined || client_id === null || String(client_id).trim() === "") return null;

  return {
    ...p,
    rowKey: client_id,
    client_id,
    client_name: p?.client_name != null ? String(p.client_name) : "",
    email: p?.email != null ? String(p.email) : "",
    phone_number: p?.phone_number != null ? String(p.phone_number) : "",
    client_company_name: p?.client_company_name != null ? String(p.client_company_name) : "",
    address: p?.address != null ? String(p.address) : "",
    date: p?.date != null && p?.date !== "" ? String(p.date).slice(0, 10) : "",
  };
}
