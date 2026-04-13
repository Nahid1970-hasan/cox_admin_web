import { api } from './client'

function unwrapList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  if (Array.isArray(data?.data)) return data.data
  return []
}

export async function listClientDashboard() {
  const { data } = await api.get('/api/clientdashboard/')
  return unwrapList(data)
}

function unwrapDetail(data) {
  if (data == null) return data
  if (typeof data === 'object' && !Array.isArray(data) && data.data != null && typeof data.data === 'object') {
    return data.data
  }
  return data
}

export async function getClient(clientId) {
  const { data } = await api.get(`/api/clientall/${clientId}/`)
  return unwrapDetail(data)
}

function toClientFormData(payload) {
  const fd = new FormData()
  const optionalText = ['date', 'client_details', 'client_link', 'img_url']
  if (payload.client_name != null) fd.append('client_name', String(payload.client_name))
  if (payload.status != null) fd.append('status', String(payload.status))
  for (const key of optionalText) {
    const v = payload[key]
    if (v !== undefined && v !== null) fd.append(key, String(v))
  }
  if (payload.image_file instanceof File) {
    fd.append('image_file', payload.image_file)
  }
  return fd
}

export async function createClient(payload) {
  const { data } = await api.post('/api/clientdashboard/', toClientFormData(payload))
  return unwrapDetail(data)
}

export async function patchClient(clientId, payload) {
  const { data } = await api.patch(`/api/update_client/${clientId}/`, toClientFormData(payload))
  return unwrapDetail(data)
}

export async function deleteClient(clientId) {
  const { data } = await api.delete(`/api/delete_client/${clientId}/`)
  return data
}
