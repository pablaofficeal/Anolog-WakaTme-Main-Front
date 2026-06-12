import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { resetDashboardEntryLoader } from './lib/dashboardEntryLoader'

import App from './App'
import Dashboard from './pages/Users/Dashboard'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Registers'
import ResetPassword from './pages/Auth/ResetPassword'
import AuthCallback from './pages/Auth/AuthCallback'
import OAuthProviderCallback from './pages/Auth/OAuthProviderCallback'
import Profile from './pages/Settings/Profile'
import PluginAuth from './pages/Auth/PluginAuth'
import PrivacyPolicy from './pages/Docs/PrivacyPolicy'
import TermsOfService from './pages/Docs/TermsOfService'
import Faq from './pages/Docs/Faq'
import Settings from './pages/Settings/Settings'
import PersonalsSettings from './pages/Settings/PersonalsSettings'
import Blog from './pages/Blog/Blog'
import BlogPost from './pages/Blog/BlogPost'
import Projects from './pages/Users/Projects'
import ProjectsList from './pages/Users/ProjectsList'
import Notifications from './pages/Users/Notifications'
import NotificationPage from './pages/Users/NotificationPage'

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
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/api/auth/:provider/callback" element={<OAuthProviderCallback />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/settings/personal" element={<PersonalsSettings />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/projectss" element={<ProjectsList />} />
            <Route path="/projects/:ProjectName" element={<Projects />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/plugin-auth" element={<PluginAuth />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/notifications/:notificationId" element={<NotificationPage />} />
            <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
    )
}

export default Router