import { api } from './client'

function unwrapList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  if (Array.isArray(data?.data)) return data.data
  return []
}

export async function listDashboardUsers() {
  const { data } = await api.get('/api/dashboarduser/')
  return unwrapList(data)
}

export async function listAllUsers() {
  const { data } = await api.get('/api/alluser/')
  return unwrapList(data)
}

export async function getUser(pk) {
  const { data } = await api.get(`/api/alluser/${pk}/`)
  return data
}

export async function createUser(payload) {
  const { data } = await api.post('/api/addusers/', payload)
  return data
}

export async function patchUser(pk, payload) {
  const { data } = await api.patch(`/api/updateusers/${pk}/`, payload)
  return data
}

export async function updateUserRole(pk, role) {
  const { data } = await api.patch(`/api/updateusers/${pk}/role/`, { role })
  return data
}

export async function deleteUser(pk) {
  const { data } = await api.delete(`/api/deleteusers/${pk}/`)
  return data
}

