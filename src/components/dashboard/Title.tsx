type WelcomeTitleProps = {
  name: string
}

function WelcomeTitle({ name }: WelcomeTitleProps) {
  return (
    <header className="dashboard-card-header">
      <h1 className="dashboard-title">Welcome back, {name}</h1>
    </header>
  )
}

WelcomeTitle.displayName = 'WelcomeTitle'

export default WelcomeTitle
