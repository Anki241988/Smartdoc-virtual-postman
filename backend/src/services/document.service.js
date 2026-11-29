import Category from "../models/category.model.js"
import Document from "../models/document.model.js"

async function verifyCategoryOwnership(categoryId, userId) {

    const category = await Category.exists({
        _id: categoryId,
        userId: userId
    })

    if (!category) {
        const error = new Error("Category not found")
        error.code = "CATEGORY_NOT_FOUND"
        throw error
    }
}
async function createDocument(title, categoryId, personName, year, userId) {

    await verifyCategoryOwnership(categoryId, userId)

    const newDocument = await Document.create({
        title: title,
        categoryId: categoryId,
        personName: personName,
        year: year,
        userId: userId
    })

    return newDocument
}

function escapeRegex(value) {

    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

async function getDocuments(userId, search = "") {

    const filter = {
        userId: userId
    }

    if (search) {

        const searchRegex = new RegExp(
            escapeRegex(search),
            "i"
        )

        const matchingCategories = await Category.find({
            userId: userId,
            name: searchRegex
        }).select("_id")

        const categoryIds = matchingCategories.map(
            category => category._id
        )

        const searchConditions = [
            { title: searchRegex },
            { personName: searchRegex },
            { categoryId: { $in: categoryIds } }
        ]

        if (/^\d{4}$/.test(search)) {

            searchConditions.push({
                year: Number(search)
            })
        }

        filter.$or = searchConditions
    }

    const documents = await Document.find(filter)
        .sort({ createdAt: -1 })

    return documents
}


async function getDocumentById(documentId, userId) {

    const document = await Document.findOne({
        _id: documentId,
        userId: userId
    })

    if (!document) {
        const error = new Error("Document not found")
        error.code = "DOCUMENT_NOT_FOUND"
        throw error
    }

    return document
}
async function updateDocument(documentId, title, categoryId, personName, year, userId) {

    await verifyCategoryOwnership(categoryId, userId)

    const updatedDocument = await Document.findOneAndUpdate(
        {
            _id: documentId,
            userId: userId
        },
        {
            $set: {
                title: title,
                categoryId: categoryId,
                personName: personName,
                year: year
            }
        },
        {
            new: true,
            runValidators: true
        }
    )

    if (!updatedDocument) {
        const error = new Error("Document not found")
        error.code = "DOCUMENT_NOT_FOUND"
        throw error
    }

    return updatedDocument
}
async function deleteDocument(documentId, userId) {

    const deletedDocument = await Document.findOneAndDelete({
        _id: documentId,
        userId: userId
    })

    if (!deletedDocument) {
        const error = new Error("Document not found")
        error.code = "DOCUMENT_NOT_FOUND"
        throw error
    }

    return deletedDocument
}

export { deleteDocument }

export { updateDocument }

export { getDocumentById }

export { getDocuments }

export { createDocument }