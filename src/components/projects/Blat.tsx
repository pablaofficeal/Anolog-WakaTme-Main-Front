function Blat({ lastActivity }: { lastActivity: string }) {
    const parseTime = (dateString: string) => {
        const date = new Date(dateString)
        if (isNaN(date.getTime())) return '00:00'

        const hours = String(date.getHours()).padStart(2, '0')
        const minutes = String(date.getMinutes()).padStart(2, '0')
        return `${hours}:${minutes}`
    }
    return (
        <div className="project-session-stat-item">
            <div className="project-session-stat-label">PEAK ACTIVITY</div>
            <div className="project-session-stat-value">{parseTime(lastActivity)}</div>
        </div>
    )
}
export default Blat
