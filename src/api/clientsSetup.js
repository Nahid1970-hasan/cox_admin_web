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

/** GET /api/clientdashboard/ */
export async function listClientsDashboard() {
  const { data } = await api.get("/api/clientdashboard/");
  return unwrapList(data);
}

/** GET /api/clientall/<id>/ */
export async function getClientDetail(clientId) {
  const { data } = await api.get(`/api/clientall/${clientId}/`);
  return unwrapDetail(data);
}

/** POST /api/add_client/ — JSON body */
export async function createClientSetup(payload) {
  const { data } = await api.post("/api/add_client/", payload);
  return unwrapDetail(data);
}

/** PATCH /api/update_client/<id>/ */
export async function updateClientSetup(clientId, payload) {
  const { data } = await api.patch(`/api/update_client/${clientId}/`, payload);
  return unwrapDetail(data);
}

/** DELETE /api/delete_client/<id>/ */
export async function deleteClientSetup(clientId) {
  const { data } = await api.delete(`/api/delete_client/${clientId}/`);
  return data;
}
