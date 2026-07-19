import { Navigate, Route, Routes } from 'react-router-dom'
import { lazy } from 'react'

const App = lazy(() => import('./App'))
const Dashboard = lazy(() => import('./pages/Users/Dashboard'))
const Login = lazy(() => import('./pages/Auth/Login'))
const Register = lazy(() => import('./pages/Auth/Registers'))
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'))
const AuthCallback = lazy(() => import('./pages/Auth/AuthCallback'))
const OAuthProviderCallback = lazy(() => import('./pages/Auth/OAuthProviderCallback'))
const Profile = lazy(() => import('./pages/Settings/Profile'))
const PluginAuth = lazy(() => import('./pages/Auth/PluginAuth'))
const Settings = lazy(() => import('./pages/Settings/Settings'))
const PersonalsSettings = lazy(() => import('./pages/Settings/PersonalsSettings'))
const Blog = lazy(() => import('./pages/Blog/Blog'))
const BlogPost = lazy(() => import('./pages/Blog/BlogPost'))
const Projects = lazy(() => import('./pages/Users/Projects'))
const ProjectsList = lazy(() => import('./pages/Users/ProjectsList'))
const Notifications = lazy(() => import('./pages/Users/Notifications'))
const NotificationPage = lazy(() => import('./pages/Users/NotificationPage'))
const AgentAuth = lazy(() => import('./pages/Auth/AgentAuth'))
const TeamDashboard = lazy(() => import('./pages/team/Dashboard'))
const Prise = lazy(() => import('./pages/Users/Prise'))


{/* v6 */}
// const LoginV6 = lazy(() => import('./pages/Auth/v6/Login'))
// const RegisterV6 = lazy(() => import('./pages/Auth/v6/Registers'))


{/* Docs */}
const PrivacyPolicy = lazy(() => import('./pages/Docs/PrivacyPolicy'))
const TermsOfService = lazy(() => import('./pages/Docs/TermsOfService'))
const Faq = lazy(() => import('./pages/Docs/Faq'))
const CookiePolicy = lazy(() => import('./pages/Docs/CookiesPolicy'))
const DataPolicy = lazy(() => import('./pages/Docs/DataPolicy'))
const ExportDataPolicy = lazy(() => import('./pages/Docs/ExportDataPolicy'))

const isDashboardRoute = (pathname: string) =>
    pathname === '/dashboard' || pathname.startsWith('/dashboard/')

function Router() {
    return (
        <>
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
                <Route path="/projectss" element={<ProjectsList />} />
                <Route path="/projects/:ProjectName" element={<Projects />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/plugin-auth" element={<PluginAuth />} />
                <Route path="/agent-auth" element={<AgentAuth />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/notifications/:notificationId" element={<NotificationPage />} />

                {/* v6 */}
                {/* <Route path="/v6/login" element={<LoginV6 />} />
                <Route path="/v6/register" element={<RegisterV6 />} /> */}

                <Route path="/prise" element={<Prise />} />

                {/* Team Routes */}
                <Route path="/team/dashboard/:teamuuid" element={<TeamDashboard />} />

                {/* Docs Routes */}
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/data-policy" element={<DataPolicy />} />
                <Route path="/export-data-policy" element={<ExportDataPolicy />} />

                <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
        </>
    )
}

export default Router