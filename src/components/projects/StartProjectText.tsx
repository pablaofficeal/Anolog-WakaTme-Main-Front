type Props = {
  count: number
}

function StartProjectText({ count }: Props) {
  return (
    <div className="StartProjectText">
      <h2 className="StartProjectText-title">Projects</h2>
      <p className="StartProjectText-subtitle">
        {count > 0 ? `${count} projects from core API` : 'No projects yet for this period'}
      </p>
    </div>
  )
}
export default StartProjectText
