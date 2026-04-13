import { api } from "./client";

function unwrapList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function unwrapDetail(data) {
  if (data == null) return data;
  if (typeof data === "object" && !Array.isArray(data) && data.data != null && typeof data.data === "object") {
    return data.data;
  }
  return data;
}

/** GET /api/contacts/ */
export async function listContacts() {
  const { data } = await api.get("/api/contacts/");
  return unwrapList(data);
}

/** POST /api/contacts/ — create */
export async function createContact(payload) {
  const { data } = await api.post("/api/contacts/", payload);
  return unwrapDetail(data);
}

/** POST /api/save_contacts/ — update / save existing */
export async function saveContact(payload) {
  const { data } = await api.post("/api/save_contacts/", payload);
  return unwrapDetail(data);
}

/** DELETE /api/delete_contacts/<id>/ */
export async function deleteContact(contactId) {
  const { data } = await api.delete(`/api/delete_contacts/${contactId}/`);
  return data;
}
