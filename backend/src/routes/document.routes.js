import express from "express"
import validateQuery from "../middleware/validateQuery.middleware.js"
import upload from "../middleware/upload.middleware.js"

import {
    create,
    getAll,
    getById,
    update,
    remove,
    getFile,
    replaceFile
} from "../controllers/document.controller.js"

import {
    documentSchema,
    documentSearchSchema
} from "../validators/document.validator.js"

import authMiddleware from "../middleware/auth.middleware.js"
import validateMiddleware from "../middleware/validate.middleware.js"
import validateObjectId from "../middleware/validateObjectId.middleware.js"


const router = express.Router()

router.use(authMiddleware)

router.post(
    "/",
    upload.single("file"),
    validateMiddleware(documentSchema),
    create
)

router.get(
    "/",
    validateQuery(documentSearchSchema),
    getAll
)

router.get(
    "/:documentId/file",
    validateObjectId("documentId"),
    getFile
)

router.get(
    "/:documentId",
    validateObjectId("documentId"),
    getById
)

router.put(
    "/:documentId",
    validateObjectId("documentId"),
    validateMiddleware(documentSchema),
    update
)

router.put(
    "/:documentId/file",
    validateObjectId("documentId"),
    upload.single("file"),
    replaceFile
)

router.delete(
    "/:documentId",
    validateObjectId("documentId"),
    remove
)

export default router