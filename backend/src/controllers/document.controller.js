import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument
} from "../services/document.service.js"


async function create(req, res) {

    const { title, categoryId, personName, year } = req.body
    const userId = req.user.id
    const file = req.file

    if (!file) {
        return res.status(400).json({
            message: "Document file is required"
        })
    }

    const document = await createDocument(
        title,
        categoryId,
        personName,
        year,
        userId,
        file
    )

    res.status(201).json({
        message: "Document created successfully",
        document
    })
}


async function getAll(req, res) {

    const userId = req.user.id

    const { search } = req.validatedQuery

    const documents = await getDocuments(
        userId,
        search
    )

    res.status(200).json({
        documents
    })
}

async function getById(req, res) {

    const { documentId } = req.params
    const userId = req.user.id

    const document = await getDocumentById(documentId, userId)

    res.status(200).json({
        document
    })
}

async function update(req, res) {

    const { documentId } = req.params
    const { title, categoryId, personName, year } = req.body
    const userId = req.user.id

    const document = await updateDocument(
        documentId,
        title,
        categoryId,
        personName,
        year,
        userId
    )

    res.status(200).json({
        message: "Document updated successfully",
        document
    })
}

async function remove(req, res) {

    const { documentId } = req.params
    const userId = req.user.id

    const document = await deleteDocument(documentId, userId)

    res.status(200).json({
        message: "Document deleted successfully",
        document
    })
}

export { create }
export { getAll }
export { getById }
export { update }
export { remove }