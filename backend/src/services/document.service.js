import Category from "../models/category.model.js"
import Document from "../models/document.model.js"
import { fileTypeFromBuffer } from "file-type"


import {
    uploadFile,
    deleteFile,
    generateFileUrl
} from "./cloudinary.service.js"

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
async function validateFile(file) {

    const detectedType = await fileTypeFromBuffer(file.buffer)

    const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ]

    if (
        !detectedType ||
        !allowedTypes.includes(detectedType.mime) ||
        detectedType.mime !== file.mimetype
    ) {
        const error = new Error("Invalid or unsupported file type")
        error.code = "INVALID_FILE_TYPE"
        throw error
    }

    return detectedType
}
async function createDocument(title, categoryId, personName, year, userId,file) {

    await verifyCategoryOwnership(categoryId, userId)

      const detectedType = await validateFile(file)

 const uploadedFile = await uploadFile(file.buffer)
 try {
        const newDocument = await Document.create({
            title: title,
            categoryId: categoryId,
            personName: personName,
            year: year,
            userId: userId,

            file: {
                publicId: uploadedFile.public_id,
                resourceType: uploadedFile.resource_type,
                format: uploadedFile.format,
                originalName: file.originalname,
                size: uploadedFile.bytes,
                mimeType: detectedType.mime
            }
        })

        return newDocument

    } catch (error) {

     
        try {
            const cleanup = await deleteFile(
                uploadedFile.public_id,
                uploadedFile.resource_type
            )

            if (
                cleanup.result !== "ok" &&
                cleanup.result !== "not found"
            ) {
                console.error("Cloudinary cleanup unsuccessful")
            }

        } catch (cleanupError) {
            console.error("Cloudinary cleanup failed")
        }

        throw error
    }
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

async function getDocumentFile(documentId, userId) {

    const document = await getDocumentById(documentId, userId)

    if (!document.file?.publicId) {
        const error = new Error("Document file not found")
        error.code = "DOCUMENT_FILE_NOT_FOUND"
        throw error
    }

    return {
        viewUrl: generateFileUrl(document.file),
        downloadUrl: generateFileUrl(document.file, true)
    }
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

async function replaceDocumentFile(documentId, userId, file) {

    const document = await getDocumentById(documentId, userId)

    const oldFile = document.file

    const detectedType = await validateFile(file)

    const uploadedFile = await uploadFile(file.buffer)

    const newFile = {
        publicId: uploadedFile.public_id,
        resourceType: uploadedFile.resource_type,
        format: uploadedFile.format,
        originalName: file.originalname,
        size: uploadedFile.bytes,
        mimeType: detectedType.mime
    }

    let updatedDocument

    try {
        updatedDocument = await Document.findOneAndUpdate(
            {
                _id: documentId,
                userId: userId,
                "file.publicId": oldFile.publicId
            },
            {
                $set: { file: newFile }
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!updatedDocument) {
            const error = new Error("Document changed during replacement")
            error.code = "DOCUMENT_UPDATE_CONFLICT"
            throw error
        }

    } catch (error) {

        try {
            const cleanup = await deleteFile(
                newFile.publicId,
                newFile.resourceType
            )

            if (
                cleanup.result !== "ok" &&
                cleanup.result !== "not found"
            ) {
                console.error("New file cleanup unsuccessful")
            }

        } catch (cleanupError) {
            console.error("New file cleanup failed")
        }

        throw error
    }

    try {
        const cleanup = await deleteFile(
            oldFile.publicId,
            oldFile.resourceType
        )

        if (
            cleanup.result !== "ok" &&
            cleanup.result !== "not found"
        ) {
            console.error("Old file cleanup unsuccessful")
        }

    } catch (cleanupError) {
        console.error("Old file cleanup failed")
    }

    return updatedDocument
}

async function deleteDocument(documentId, userId) {
    const document = await getDocumentById(documentId, userId)

    if (document.file?.publicId) {
        const result = await deleteFile(
            document.file.publicId,
            document.file.resourceType
        )



        if (
            result.result !== "ok" &&
            result.result !== "not found"
        ) {
            throw new Error("Cloudinary deletion failed")
        }
    }

    const deletedDocument = await Document.findOneAndDelete({
        _id: documentId,
        userId: userId,
        "file.publicId": document.file?.publicId ?? null
    })

    if (!deletedDocument) {
        const error = new Error("Document changed during deletion")
        error.code = "DOCUMENT_DELETE_CONFLICT"
        throw error
    }

    return deletedDocument
}


export { deleteDocument }

export { updateDocument }

export { getDocumentById }

export { getDocuments }

export { createDocument }

export { getDocumentFile }

export { replaceDocumentFile }