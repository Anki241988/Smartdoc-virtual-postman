
import api from "./api.js"

export async function getDocuments(search = "") {
    const response = await api.get("/documents", {
        params: { search }
    })

    return response.data
}

export async function createDocument(formData) {
    const response = await api.post("/documents", formData)

    return response.data
}

export async function getDocumentFile(documentId) {
    const response = await api.get(`/documents/${documentId}/file`)

    return response.data
}

export async function updateDocument(documentId, documentData) {
    const response = await api.put(`/documents/${documentId}`, documentData)

    return response.data
}

export async function deleteDocument(documentId) {
    const response = await api.delete(`/documents/${documentId}`)

    return response.data
}
