import WelcomeTitle from './Title'

type WelcomeCardProps = {
  name: string
}

function WelcomeCard({ name }: WelcomeCardProps) {
  return (
    <section className="dashboard-card">
      <WelcomeTitle name={name} />
    </section>
  )
}

export default WelcomeCard
