import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { resetDashboardEntryLoader } from './lib/dashboardEntryLoader'
import ScreenLoader from './components/ScreenLoader'

const App = lazy(() => import('./App'))
const Dashboard = lazy(() => import('./pages/Users/Dashboard'))
const Login = lazy(() => import('./pages/Auth/Login'))
const Register = lazy(() => import('./pages/Auth/Registers'))
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'))
const AuthCallback = lazy(() => import('./pages/Auth/AuthCallback'))
const OAuthProviderCallback = lazy(() => import('./pages/Auth/OAuthProviderCallback'))
const Profile = lazy(() => import('./pages/Settings/Profile'))
const PluginAuth = lazy(() => import('./pages/Auth/PluginAuth'))
const PrivacyPolicy = lazy(() => import('./pages/Docs/PrivacyPolicy'))
const TermsOfService = lazy(() => import('./pages/Docs/TermsOfService'))
const Faq = lazy(() => import('./pages/Docs/Faq'))
const Settings = lazy(() => import('./pages/Settings/Settings'))
const PersonalsSettings = lazy(() => import('./pages/Settings/PersonalsSettings'))
const Blog = lazy(() => import('./pages/Blog/Blog'))
const BlogPost = lazy(() => import('./pages/Blog/BlogPost'))
const Projects = lazy(() => import('./pages/Users/Projects'))
const ProjectsList = lazy(() => import('./pages/Users/ProjectsList'))
const Notifications = lazy(() => import('./pages/Users/Notifications'))
const NotificationPage = lazy(() => import('./pages/Users/NotificationPage'))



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
            <Suspense fallback={<ScreenLoader />}>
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
            </Suspense>
        </>
    )
}

export default Router