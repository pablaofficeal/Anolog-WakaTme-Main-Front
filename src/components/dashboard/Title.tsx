type TitleProps = {
  name: string
}

function Title({ name }: TitleProps) {
  return (
      <h1 className="dashboard-title">Welcome back, {name}</h1>
  )
}
export default Title
