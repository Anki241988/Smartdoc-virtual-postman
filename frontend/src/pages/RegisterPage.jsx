import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { registerUser } from "../services/auth.service.js"
import "../styles/auth.css"

function RegisterPage() {

     const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const [error, setError] = useState("")
const [isLoading, setIsLoading] = useState(false)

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

    if (isLoading) return

    setError("")

    const { name, email, password, confirmPassword } = formData

    if (!name.trim() || !email.trim() || !password) {
        setError("Please complete all required fields.")
        return
    }

    if (password !== confirmPassword) {
        setError("Passwords do not match.")
        return
    }

    setIsLoading(true)

    try {
        await registerUser({
            name: name.trim(),
            email: email.trim(),
            password
        })

        navigate("/login", { replace: true })

    } catch (error) {
        if (error.response?.status === 409) {
            setError("An account with this email already exists.")
        } else if (error.response?.status === 400) {
            setError("Please check your registration details.")
        } else {
            setError("Registration failed. Please try again.")
        }
    } finally {
        setIsLoading(false)
    }
}
    return (
         <main className="auth-page">
            <section className="auth-card">
                <header className="auth-header">
                    <h1>Create your account</h1>
                    <p>Get started with SmartDoc</p>
                </header>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Full name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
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
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">
                            Confirm password
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                   <button
    type="submit"
    className="auth-button"
    disabled={isLoading}
>
    {isLoading ? "Creating account..." : "Create account"}
</button>

{error && (
    <p className="form-error" role="alert">
        {error}
    </p>
)}
                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </section>
        </main>
    )
}

export default RegisterPage