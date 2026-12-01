
import { useState, useEffect } from "react"
import { getCategories, createCategory } from "../services/category.service.js"
import { createDocument } from "../services/document.service.js"

function UploadDocumentForm({ onUploadSuccess }) {
    const [categories, setCategories] = useState([])
    const [categoryId, setCategoryId] = useState("")
    const [isLoadingCategories, setIsLoadingCategories] = useState(true)
    const [error, setError] = useState("")
const [newCategoryName, setNewCategoryName] = useState("")
const [isCreatingCategory, setIsCreatingCategory] = useState(false)
 const [title, setTitle] = useState("")
    const [personName, setPersonName] = useState("")
    const [year, setYear] = useState("")
    const [file, setFile] = useState(null)
    const [isUploading, setIsUploading] = useState(false)
    const [success, setSuccess] = useState("")
    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await getCategories()
                setCategories(data.categories)
            } catch {
                setError("Failed to load categories. Please try again.")
            } finally {
                setIsLoadingCategories(false)
            }
        }

        loadCategories()
    }, [])

    async function handleCreateCategory() {
    const name = newCategoryName.trim()

    if (!name || isCreatingCategory || isLoadingCategories) return

    setError("")
    setIsCreatingCategory(true)

    try {
        const data = await createCategory({ name })

        setCategories((previousCategories) => [
            ...previousCategories,
            data.category
        ])

        setCategoryId(data.category._id)
        setNewCategoryName("")
    } catch {
        setError("Failed to create category. Please try again.")
    } finally {
        setIsCreatingCategory(false)
    }
}

async function handleSubmit(event) {
    event.preventDefault()

    if (isUploading || isCreatingCategory || isLoadingCategories) return

    setError("")
    setSuccess("")

    if (!title.trim() || !categoryId || !personName.trim() || !year || !file) {
        setError("Please complete all required fields.")
        return
    }

    setIsUploading(true)

    const formData = new FormData()

    formData.append("title", title.trim())
    formData.append("categoryId", categoryId)
    formData.append("personName", personName.trim())
    formData.append("year", year)
    formData.append("file", file)
try {
    await createDocument(formData)

    setTitle("")
    setPersonName("")
    setYear("")
    setFile(null)

    event.target.reset()

    setSuccess("Document uploaded successfully.")
    onUploadSuccess()
} catch {
        setError("Failed to upload document. Please try again.")
    } finally {
        setIsUploading(false)
    }
}
    return (
        <section className="upload-form">
            <h2>Upload Document</h2>

            {error && <p role="alert">{error}</p>}

            {success && <p role="status">{success}</p>}

            <form onSubmit={handleSubmit}>

            <div className="form-group">
                <label htmlFor="category">Category</label>

                <select
                    id="category"
                    value={categoryId}
                    onChange={(event) => setCategoryId(event.target.value)}
                    disabled={isLoadingCategories}
                >
                    <option value="">
                        {isLoadingCategories
                            ? "Loading categories..."
                            : "Select a category"}
                    </option>

                    {categories.map((category) => (
                        <option
                            key={category._id}
                            value={category._id}
                        >
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>
 <div className="form-group">
                <label htmlFor="newCategory">Create new category</label>

                <div className="category-create">
                    <input
                        id="newCategory"
                        type="text"
                        placeholder="e.g. Banking"
                        value={newCategoryName}
                        onChange={(event) =>
                            setNewCategoryName(event.target.value)
                        }
                        disabled={isCreatingCategory}
                    />

                    <button
                        type="button"
                        onClick={handleCreateCategory}
                        disabled={
                            isLoadingCategories ||
                            isCreatingCategory ||
                            !newCategoryName.trim()
                        }
                    >
                        {isCreatingCategory ? "Adding..." : "Add"}
                    </button>
                </div>
            </div>

            {!isLoadingCategories && !error && categories.length === 0 && (
                <p>No categories available. Create a category first.</p>
            )}

            <div className="form-group">
    <label htmlFor="title">Document title</label>

    <input
        id="title"
        type="text"
        placeholder="e.g. Health Insurance"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={200}
        required
    />
</div>

<div className="form-group">
    <label htmlFor="personName">Person name</label>

    <input
        id="personName"
        type="text"
        placeholder="Enter person name"
        value={personName}
        onChange={(event) => setPersonName(event.target.value)}
        maxLength={100}
        required
    />
</div>
<div className="form-group">
    <label htmlFor="year">Year</label>

    <input
        id="year"
        type="number"
        placeholder="2026"
        value={year}
        onChange={(event) => setYear(event.target.value)}
        min={1900}
        max={2100}
        step={1}
        required
    />
</div>
<div className="form-group">
    <label htmlFor="file">Select file</label>

    <input
        id="file"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={(event) =>
            setFile(event.target.files[0] || null)
        }
        required
    />

    <small>PDF, JPG, PNG — Maximum 5 MB</small>
</div>

<button
    type="submit"
    className="upload-button"
    disabled={
        isUploading ||
        isCreatingCategory ||
        isLoadingCategories ||
        !categoryId
    }
>
    {isUploading ? "Uploading..." : "Upload Document"}
</button>
            </form>
        </section>
    )
}

export default UploadDocumentForm