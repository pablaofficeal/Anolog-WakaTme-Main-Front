import { formatLanguageMetric, type NormalizedLanguageStats } from '../../lib/languageStats'

type LanguagesCardProps = {
  error: string
  isLoading: boolean
  stats: NormalizedLanguageStats | null
}

function LanguagesCard({ error, isLoading, stats }: LanguagesCardProps) {
  const maxValue = stats?.items[0]?.value || 0

  return (
    <section className="dashboard-card dashboard-language-card">
      <div className="dashboard-language-header">
        <h2 className="dashboard-language-title">Languages</h2>
      </div>

      {error ? (
        <div className="dashboard-chart-empty">
          <p>{error}</p>
        </div>
      ) : isLoading ? (
        <div className="dashboard-chart-empty">
          <p>Loading languages...</p>
        </div>
      ) : stats && stats.items.length > 0 ? (
        <div className="dashboard-language-list">
          {stats.items.map((item, index) => (
            <div className="dashboard-language-row" key={`${item.label}-${index}`}>
              <div className="dashboard-language-row-top">
                <span className="dashboard-language-name">{item.label}</span>
                <span className="dashboard-language-value">
                  {formatLanguageMetric(item.value)}
                </span>
              </div>
              <div className="dashboard-language-bar">
                <span
                  className="dashboard-language-bar-fill"
                  style={{
                    backgroundColor: item.color,
                    width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="dashboard-chart-empty">
          <p>No valid language data returned by the API.</p>
        </div>
      )}
    </section>
  )
}

export default LanguagesCard
