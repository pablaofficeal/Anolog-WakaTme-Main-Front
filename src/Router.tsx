import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import App from './App'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Registers'
import AuthCallback from './pages/AuthCallback'
import OAuthProviderCallback from './pages/OAuthProviderCallback'
import React from 'react'
import { resetDashboardEntryLoader } from './lib/dashboardEntryLoader'
import Profile from './pages/Profile'
import PluginAuth from './pages/PluginAuth'

const isDashboardRoute = (pathname: string) =>
    pathname === '/dashboard' || pathname.startsWith('/dashboard/')

function DashboardEntryLoaderRouteWatcher() {
    const location = useLocation()
    const previousPathnameRef = useRef(location.pathname)

    useEffect(() => {
        const previousPathname = previousPathnameRef.current

        if (isDashboardRoute(previousPathname) && !isDashboardRoute(location.pathname)) {
            resetDashboardEntryLoader()
        }

        previousPathnameRef.current = location.pathname
    }, [location.pathname])

    return null
}

function Router() {
    return (
        <>
            <DashboardEntryLoaderRouteWatcher />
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
                <Route path="/profile" element={<Profile />} />
                <Route path="/plugin-auth" element={<PluginAuth />} />
                <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
        </>
    )
}

export default Router
