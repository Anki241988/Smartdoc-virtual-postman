import { useContext, useState } from "react"
import AuthContext from "../context/AuthContext.js"
import "../styles/dashboard.css"
import UploadDocumentForm from "../components/UploadDocumentForm.jsx"

function DashboardPage() {
    const { user, logout } = useContext(AuthContext)

    const [error, setError] = useState("")
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const [showUploadForm, setShowUploadForm] = useState(false)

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
                    <input
                        type="search"
                        placeholder="Search documents..."
                        aria-label="Search documents"
                        disabled
                    />

                <button
    type="button"
    className="upload-button"
    onClick={() => setShowUploadForm((prev) => !prev)}
>
    {showUploadForm ? "Cancel" : "+ Upload Document"}
</button>
                </div>

{showUploadForm && <UploadDocumentForm />}
                <section className="document-list">
                    <p>Document list coming soon.</p>
                </section>

            </main>
        </div>
    )
}

export default DashboardPage