import { api } from './client'

function unwrapList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  if (Array.isArray(data?.data)) return data.data
  return []
}

function unwrapDetail(data) {
  if (data == null) return data
  if (typeof data === 'object' && !Array.isArray(data) && data.data != null && typeof data.data === 'object') {
    return data.data
  }
  return data
}

/** List invoices */
export async function listInvoices() {
  const { data } = await api.get('/api/invoices/')
  return unwrapList(data)
}

/** Single invoice (detail for edit) */
export async function getInvoice(invoiceId) {
  const { data } = await api.get(`/api/invoices/${invoiceId}/`)
  return unwrapDetail(data)
}

/** Create invoice */
export async function createInvoice(payload) {
  const { data } = await api.post('/api/add_invoice/', payload)
  return unwrapDetail(data)
}

/** Update invoice */
export async function patchInvoice(invoiceId, payload) {
  const { data } = await api.patch(`/api/update_invoice/${invoiceId}/`, payload)
  return unwrapDetail(data)
}

/** Delete invoice */
export async function deleteInvoice(invoiceId) {
  const { data } = await api.delete(`/api/delete_invoice/${invoiceId}/`)
  return data
}

/**
 * Generate PDF for one invoice. Tries GET with blob (file download); adjust method if your API uses POST.
 */
export async function generateInvoicePdfRequest(invoiceId) {
  return api.get(`/api/invoice_generate/${invoiceId}/`, {
    responseType: 'blob',
  })
}

/** Bulk / generic generate (backend-defined). */
export async function generateInvoicesBulkRequest() {
  return api.post('/api/invoice_generate/')
}
