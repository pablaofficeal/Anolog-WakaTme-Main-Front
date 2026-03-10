type WelcomeCardProps = {
  name: string
}

function WelcomeCard({ name }: WelcomeCardProps) {
  return (
    <section className="dashboard-card">
      <p className="dashboard-kicker">Dashboard</p>
      <h1 className="dashboard-title">Welcome back, {name}</h1>
      <p className="dashboard-subtitle">
        Your session is active. You are logged in.
      </p>
    </section>
  )
}

export default WelcomeCard
