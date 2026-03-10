import { Navigate, Route, Routes } from 'react-router-dom'
import App from './App'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Registers'
import AuthCallback from './pages/AuthCallback'
import OAuthProviderCallback from './pages/OAuthProviderCallback'
import React from 'react'

function Router() {
    return (
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/api/auth/:provider/callback" element={<OAuthProviderCallback />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route
                path="/register"
                element={
                    <Register />
                }
            />
            <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
    )
}

export default Router
