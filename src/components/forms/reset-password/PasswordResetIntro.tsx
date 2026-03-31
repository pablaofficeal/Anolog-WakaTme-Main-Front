type Props = {
  description: string
  title: string
}

function PasswordResetIntro({ description, title }: Props) {
  return (
    <div className="form-copy">
      <p className="form-kicker">Account recovery</p>
      <h2 className="form-title">{title}</h2>
      <p className="form-subtitle">{description}</p>
    </div>
  )
}

export default PasswordResetIntro
