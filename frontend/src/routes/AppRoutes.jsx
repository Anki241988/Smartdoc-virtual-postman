import { Routes, Route,Navigate } from "react-router-dom"

import LoginPage from "../pages/LoginPage.jsx"
import RegisterPage from "../pages/RegisterPage.jsx"
import DashboardPage from "../pages/DashboardPage.jsx"
import NotFoundPage from "../pages/NotFoundPage.jsx"
import ProtectedRoute from "./ProtectedRoute.jsx"

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          <Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <DashboardPage />
        </ProtectedRoute>
    }
/>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default AppRoutes