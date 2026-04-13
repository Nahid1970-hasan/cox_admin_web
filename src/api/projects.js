import { api } from './client'

function unwrapList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  if (Array.isArray(data?.data)) return data.data
  return []
}

export async function listProjectDashboard() {
  const { data } = await api.get('/api/projectdashboard/')
  return unwrapList(data)
}

function unwrapDetail(data) {
  if (data == null) return data
  if (typeof data === 'object' && !Array.isArray(data) && data.data != null && typeof data.data === 'object') {
    return data.data
  }
  return data
}

export async function getProject(projectId) {
  const { data } = await api.get(`/api/projectall/${projectId}/`)
  return unwrapDetail(data)
}

function toProjectFormData(payload) {
  const fd = new FormData()
  const optionalText = ['date', 'project_details', 'project_link', 'img_url']
  if (payload.project_name != null) fd.append('project_name', String(payload.project_name))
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

export async function createProject(payload) {
  const { data } = await api.post('/api/projectdashboard/', toProjectFormData(payload))
  return unwrapDetail(data)
}

export async function patchProject(projectId, payload) {
  const { data } = await api.patch(`/api/update_project/${projectId}/`, toProjectFormData(payload))
  return unwrapDetail(data)
}

export async function deleteProject(projectId) {
  const { data } = await api.delete(`/api/delete_project/${projectId}/`)
  return data
}

