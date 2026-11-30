function errorMiddleware(err,req,res,next){
     if (err.code === "USER_ALREADY_EXISTS") {
        return res.status(409).json({
            message: "User already exists"
        })
    }

    if(err.code===11000){
        return res.status(409).json({
            message:"Resource already exists"
        })
    }

if (err.type === "entity.parse.failed") {
    return res.status(400).json({
        message: "Invalid JSON"
    })
}
  

   if (err.code === "INVALID_CREDENTIALS") {
    return res.status(401).json({
        message: "Invalid email or password"
    })
}
if (err.code === "USER_NOT_FOUND") {
    return res.status(401).json({
        message: "Authentication required"
    })
}
if (err.code === "CATEGORY_NOT_FOUND") {
    return res.status(404).json({
        message: "Category not found"
    })
}
    if (err.code === "DOCUMENT_NOT_FOUND") {
        return res.status(404).json({
            message: "Document not found"
        })
    }

    if (err.status === 415) {
    return res.status(415).json({
        message: "Only PDF, JPG and PNG files are allowed"
    })
}

if (err.code === "INVALID_FILE_TYPE") {
    return res.status(415).json({
        message: "Invalid or unsupported file type"
    })
}

if (err.code === "DOCUMENT_FILE_NOT_FOUND") {
    return res.status(404).json({
        message: "Document file not found"
    })
}

if (err.code === "DOCUMENT_UPDATE_CONFLICT") {
    return res.status(409).json({
        message: "Document changed during replacement"
    })
}

if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
        message: "File size must not exceed 5 MB"
    })
}

if (
    err.code === "LIMIT_UNEXPECTED_FILE" ||
    err.code === "LIMIT_FILE_COUNT"
) {
    return res.status(400).json({
        message: "Only one file with the field name 'file' is allowed"
    })
}
if (err.code === "DOCUMENT_DELETE_CONFLICT") {
    return res.status(409).json({
        message: "Document changed during deletion"
    })
}
    console.error("Unexpected server error",err.name)
        return res.status(500).json({
            message:"Internal server error"
        })
    
}
export default errorMiddleware