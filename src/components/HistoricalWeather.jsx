export default function HistoricalWeather({ data }) {
  const { location: loc, historical } = data
  if (!historical || typeof historical !== 'object') return null

  const dates = Object.entries(historical).filter(([k]) => k.match(/^\d{4}-\d{2}-\d{2}$/))
  const unit = data.request?.unit === 'f' ? '°F' : '°C'

  return (
    <div className="glass card glass-strong">
      <div className="location-name">{loc?.name}</div>
      <div className="location-meta">
        {loc?.region && `${loc.region}, `}{loc?.country}
      </div>
      <div className="card-title">Historical data by date</div>
      <div className="historical-dates">
        {dates.map(([dateStr, day]) => (
          <div key={dateStr} className="historical-day glass">
            <div className="date">{dateStr}</div>
            <div className="metric">
              <span className="metric-label">Min / Max</span>
              <span className="metric-value">
                {day.mintemp ?? '—'} / {day.maxtemp ?? '—'} {unit}
              </span>
            </div>
            {day.avgtemp != null && (
              <div className="metric">
                <span className="metric-label">Avg</span>
                <span className="metric-value">{day.avgtemp}{unit}</span>
              </div>
            )}
            {day.uv_index != null && (
              <div className="metric">
                <span className="metric-label">UV index</span>
                <span className="metric-value">{day.uv_index}</span>
              </div>
            )}
            {day.sunhour != null && (
              <div className="metric">
                <span className="metric-label">Sun hours</span>
                <span className="metric-value">{day.sunhour}h</span>
              </div>
            )}
            {day.totalsnow != null && day.totalsnow > 0 && (
              <div className="metric">
                <span className="metric-label">Snow</span>
                <span className="metric-value">{day.totalsnow} cm</span>
              </div>
            )}
            {day.astro && (
              <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                ☀️ {day.astro.sunrise} – {day.astro.sunset}
              </div>
            )}
          </div>
        ))}
      </div>
      {data.current && (
        <div className="card glass" style={{ marginTop: '1rem' }}>
          <div className="card-title">Current weather at this location (for reference)</div>
          <div className="grid-2">
            <div className="metric">
              <span className="metric-label">Temperature</span>
              <span className="metric-value">{data.current.temperature}{unit}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Condition</span>
              <span className="metric-value">{data.current.weather_descriptions?.[0] ?? '—'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
