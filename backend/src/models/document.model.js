import mongoose from "mongoose"

const documentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        categoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },

        personName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        year: {
            type: Number,
            required: true,
            min: 1900,
            max: 2100,
            validate: {
                validator: Number.isInteger,
                message: "Year must be an integer"
            }
        },
          file: {
            publicId: {
                type: String,
                required: true
            },

            resourceType: {
                type: String,
                required: true
            },

            format: {
                type: String,
                required: true
            },

            originalName: {
                type: String,
                required: true
            },

            size: {
                type: Number,
                required: true
            },

            mimeType: {
                type: String,
                required: true
            }
        }
    },
    { timestamps: true }
)

documentSchema.index({ userId: 1, createdAt: -1 })

documentSchema.index({ userId: 1, categoryId: 1 })

const Document = mongoose.model("Document", documentSchema)

export default Document