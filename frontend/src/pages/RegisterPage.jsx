import { Link } from "react-router-dom"

function RegisterPage() {
    return (
        <main>
            <h1>Register</h1>

            <p>
                Already have an account?{" "}
                <Link to="/login">Login</Link>
            </p>
        </main>
    )
}

export default RegisterPage