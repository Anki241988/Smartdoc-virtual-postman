import { Link } from "react-router-dom"

function LoginPage() {
    return (
        <main>
            <h1>Login</h1>

            <p>
                Don't have an account?{" "}
                <Link to="/register">Register</Link>
            </p>
        </main>
    )
}

export default LoginPage