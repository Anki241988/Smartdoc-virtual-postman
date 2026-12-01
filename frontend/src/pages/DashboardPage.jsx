import { useContext, useState, useEffect } from "react"
import {
    getDocuments,
    getDocumentFile,
    deleteDocument
} from "../services/document.service.js"
import AuthContext from "../context/AuthContext.js"
import "../styles/dashboard.css"
import UploadDocumentForm from "../components/UploadDocumentForm.jsx"

function DashboardPage() {
    const { user, logout } = useContext(AuthContext)

    const [error, setError] = useState("")
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const [showUploadForm, setShowUploadForm] = useState(false)
    const [documents, setDocuments] = useState([])
const [isLoadingDocuments, setIsLoadingDocuments] = useState(true)
const [search, setSearch] = useState("")
const [activeSearch, setActiveSearch] = useState("")
const [viewingDocumentId, setViewingDocumentId] = useState(null)
const [deletingDocumentId, setDeletingDocumentId] = useState(null)

async function loadDocuments(searchTerm = "") {
    setIsLoadingDocuments(true)
    setError("")

    try {
        const data = await getDocuments(searchTerm)
        setDocuments(data.documents)
    } catch {
        setError("Failed to load documents. Please try again.")
    } finally {
        setIsLoadingDocuments(false)
    }
}

useEffect(() => {
    loadDocuments()
}, [])

function handleSearch(event) {
    event.preventDefault()

    if (isLoadingDocuments) return

    const searchTerm = search.trim()

    setActiveSearch(searchTerm)
    loadDocuments(searchTerm)
}
async function handleViewDocument(documentId) {
    if (viewingDocumentId) return

    setError("")
    setViewingDocumentId(documentId)

    const fileTab = window.open("about:blank", "_blank")

    if (!fileTab) {
        setError("Please allow pop-ups to view documents.")
        setViewingDocumentId(null)
        return
    }

    fileTab.opener = null

    try {
        const data = await getDocumentFile(documentId)

        fileTab.location.replace(data.viewUrl)
    } catch {
        fileTab.close()
        setError("Failed to open document. Please try again.")
    } finally {
        setViewingDocumentId(null)
    }
}
async function handleDeleteDocument(documentId) {
    if (deletingDocumentId || viewingDocumentId) return

    const confirmed = window.confirm(
        "Are you sure you want to delete this document? This action cannot be undone."
    )

    if (!confirmed) return

    setError("")
    setDeletingDocumentId(documentId)

    try {
        await deleteDocument(documentId)

        setDocuments((previousDocuments) =>
            previousDocuments.filter(
                (document) => document._id !== documentId
            )
        )
    } catch {
        setError("Failed to delete document. Please try again.")
    } finally {
        setDeletingDocumentId(null)
    }
}
    async function handleLogout() {
        if (isLoggingOut) return

        setError("")
        setIsLoggingOut(true)

        try {
            await logout()
        } catch {
            setError("Logout failed. Please try again.")
        } finally {
            setIsLoggingOut(false)
        }
    }

    return (
        <div className="dashboard-page">

            <header className="dashboard-header">
                <div className="header-content">
                    <h1>SmartDoc</h1>

                    <div className="user-actions">
                        <span>Welcome, {user.name}</span>

                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                        >
                            {isLoggingOut ? "Logging out..." : "Logout"}
                        </button>
                    </div>
                </div>
            </header>

            <main className="dashboard-content">

                {error && (
                    <p className="dashboard-error" role="alert">
                        {error}
                    </p>
                )}

                <section className="dashboard-heading">
                    <h2>My Documents</h2>
                    <p>Manage all your documents in one place.</p>
                </section>

                <div className="dashboard-toolbar">
                    <form className="search-form" onSubmit={handleSearch}>
    <input
        type="search"
        placeholder="Search documents..."
        aria-label="Search documents"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
    />

    <button
        type="submit"
        className="search-button"
        disabled={isLoadingDocuments}
    >
        Search
    </button>
</form>

                <button
    type="button"
    className="upload-button"
    onClick={() => setShowUploadForm((prev) => !prev)}
>
    {showUploadForm ? "Cancel" : "+ Upload Document"}
</button>
                </div>

{showUploadForm && (
   <UploadDocumentForm
    onUploadSuccess={() => loadDocuments(activeSearch)}
/>
)}
                <section className="document-list">

    {isLoadingDocuments && <p>Loading documents...</p>}

    {!isLoadingDocuments && !error && documents.length === 0 && (
        <p>No documents found.</p>
    )}

    {documents.map((document) => (
        <article className="document-card" key={document._id}>
    <h3>{document.title}</h3>
    <p>Person: {document.personName}</p>
    <p>Year: {document.year}</p>
    <p>File: {document.file?.originalName}</p>

    <button
        type="button"
        className="view-button"
        onClick={() => handleViewDocument(document._id)}
        disabled={viewingDocumentId !== null}
    >
        {viewingDocumentId === document._id
            ? "Opening..."
            : "View Document"}
    </button>
     <button
        type="button"
        className="delete-button"
        onClick={() => handleDeleteDocument(document._id)}
        disabled={
            deletingDocumentId !== null ||
            viewingDocumentId !== null ||
            isLoadingDocuments
        }
    >
        {deletingDocumentId === document._id
            ? "Deleting..."
            : "Delete Document"}
    </button>
</article>
    ))}

</section>

            </main>
        </div>
    )
}

export default DashboardPage