import { api } from './client'

function unwrapList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  if (Array.isArray(data?.data)) return data.data
  return []
}

export async function listBlogDashboard() {
  const { data } = await api.get('api/blogdashboard/')
  return unwrapList(data)
}

function unwrapDetail(data) {
  if (data == null) return data
  if (typeof data === 'object' && !Array.isArray(data) && data.data != null && typeof data.data === 'object') {
    return data.data
  }
  return data
}

export async function getBlog(blogId) {
  const { data } = await api.get(`/api/blogall/${blogId}/`)
  return unwrapDetail(data)
}

function toBlogFormData(payload) {
  const fd = new FormData()
  const optionalText = ['date', 'blog_content', 'blog_link', 'img_url']
  if (payload.blog_title != null) fd.append('blog_title', String(payload.blog_title))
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

export async function createBlog(payload) {
  const { data } = await api.post('/api/blogdashboard/', toBlogFormData(payload))
  return unwrapDetail(data)
}

export async function patchBlog(blogId, payload) {
  const { data } = await api.patch(`/api/update_blog/${blogId}/`, toBlogFormData(payload))
  return unwrapDetail(data)
}

export async function deleteBlog(blogId) {
  const { data } = await api.delete(`/api/delete_blog/${blogId}/`)
  return data
}

