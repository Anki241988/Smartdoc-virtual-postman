import { useState, useEffect } from "react"
import AuthContext from "./AuthContext.js"

import {
    getCurrentUser,
    loginUser,
    logoutUser
} from "../services/auth.service.js"

function AuthProvider({ children }) {

    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {

        async function checkAuth() {
            try {
                const data = await getCurrentUser()
                setUser(data.user)
            } catch {
                setUser(null)
            } finally {
                setIsLoading(false)
            }
        }

        checkAuth()

    }, [])

    async function login(credentials) {
        const data = await loginUser(credentials)
        setUser(data.user)
    }

    async function logout() {
        await logoutUser()
        setUser(null)
    }

    return (
        <AuthContext.Provider
            value={{ user, isLoading, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider