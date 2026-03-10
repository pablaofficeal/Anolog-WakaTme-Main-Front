import { Navigate } from 'react-router-dom'
import LanguagesCard from '../components/dashboard/LanguagesCard'
import Menu from '../components/Menu'
import LanguageDonutCard from '../components/dashboard/LanguageDonutCard'
import WelcomeCard from '../components/dashboard/WelcomeCard'
import { type AuthUser, useAuth } from '../lib/useAuth'
import { useLanguageStatsData } from '../lib/useLanguageStatsData'

const getUserName = (user: AuthUser | null) => {
  if (!user) {
    return 'User'
  }

  const name = user.name

  return typeof name === 'string' && name.trim() ? name : 'User'
}

function Dashboard() {
  const { isAuthenticated, user } = useAuth()
  const { error, isLoading, stats } = useLanguageStatsData(isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      <Menu />
      <main className="dashboard-page">
        <section className="dashboard-top-grid">
          <WelcomeCard name={getUserName(user)} />
          <LanguageDonutCard error={error} isLoading={isLoading} stats={stats} />
        </section>
        <section className="dashboard-secondary-grid">
          <LanguagesCard error={error} isLoading={isLoading} stats={stats} />
        </section>
      </main>
    </>
  )
}

export default Dashboard
