type WelcomeCardProps = {
  name: string
}

function WelcomeCard({ name }: WelcomeCardProps) {
  return (
    <section className="dashboard-card">
      <p className="dashboard-kicker">Dashboard</p>
      <h1 className="dashboard-title">Welcome back, {name}</h1>
    </section>
  )
}

export default WelcomeCard
