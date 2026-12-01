
import { useState, useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import AuthContext from "../context/AuthContext.js"
import "../styles/auth.css"

function LoginPage() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

        const { login, isLoading: isAuthLoading } = useContext(AuthContext)

    const navigate = useNavigate()

    function handleChange(event) {
        const { name, value } = event.target

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault()

       if (isLoading || isAuthLoading) return

        setError("")

        const { email, password } = formData

        if (!email.trim() || !password) {
            setError("Please complete all required fields.")
            return
        }

        setIsLoading(true)

        try {
            await login({
                email: email.trim(),
                password
            })

            navigate("/dashboard", { replace: true })

        } catch (error) {
            if (error.response?.status === 401) {
                setError("Invalid email or password.")
            } else {
                setError("Login failed. Please try again.")
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">

                <header className="auth-header">
                    <h1>Welcome back</h1>
                    <p>Log in to your SmartDoc account</p>
                </header>

                <form className="auth-form" onSubmit={handleSubmit}>

                    {error && (
                        <p className="form-error" role="alert">
                            {error}
                        </p>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                 <button
    type="submit"
    className="auth-button"
    disabled={isLoading || isAuthLoading}
>
    {isAuthLoading
        ? "Checking session..."
        : isLoading
            ? "Logging in..."
            : "Login"}
</button>

                </form>

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>

            </section>
        </main>
    )
}

export default LoginPage
