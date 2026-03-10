type WelcomeCardProps = {
  name: string
}

function Title({ name }: WelcomeCardProps) {
  return (
      <h1 className="dashboard-title">Welcome back, {name}</h1>
  )
}
export default Title
