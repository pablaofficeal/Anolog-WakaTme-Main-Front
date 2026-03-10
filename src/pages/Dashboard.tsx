import { Navigate } from 'react-router-dom'
import Menu from '../components/Menu'
import LanguageDonutCard from '../components/dashboard/LanguageDonutCard'
import WelcomeCard from '../components/dashboard/WelcomeCard'
import { type AuthUser, useAuth } from '../lib/useAuth'
import Loader from '../components/Test'

const getUserName = (user: AuthUser | null) => {
  if (!user) {
    return 'User'
  }

  const name = user.name

  return typeof name === 'string' && name.trim() ? name : 'User'
}

function Dashboard() {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      <Menu />
      <main className="dashboard-page">
        <WelcomeCard name={getUserName(user)} />
        <Loader />
        <LanguageDonutCard />
      </main>
    </>
  )
}

export default Dashboard
