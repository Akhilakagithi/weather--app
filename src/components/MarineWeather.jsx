export default function MarineWeather({ data }) {
  const { location: loc, marine } = data
  const marineData = marine ?? data.current
  if (!marineData) return null

  const unit = data.request?.unit === 'f' ? '°F' : '°C'
  const windUnit = data.request?.unit === 'f' ? 'mph' : 'km/h'

  const items = Array.isArray(marineData) ? marineData : [marineData]

  return (
    <div className="glass card glass-strong">
      <div className="location-name">{loc?.name || 'Marine location'}</div>
      <div className="location-meta">
        {loc?.lat != null && loc?.lon != null && `Coordinates: ${loc.lat}, ${loc.lon}`}
        {loc?.localtime && ` · ${loc.localtime}`}
      </div>
      {items.map((entry, i) => (
        <div key={i} className="marine-section">
          {entry.observation_time && (
            <h4>Observation: {entry.observation_time}</h4>
          )}
          <div className="grid-2">
            {entry.water_temperature != null && (
              <div className="metric">
                <span className="metric-label">Water temperature</span>
                <span className="metric-value">{entry.water_temperature}{unit}</span>
              </div>
            )}
            {entry.wave_height != null && (
              <div className="metric">
                <span className="metric-label">Wave height</span>
                <span className="metric-value">{entry.wave_height} m</span>
              </div>
            )}
            {entry.wave_direction != null && (
              <div className="metric">
                <span className="metric-label">Wave direction</span>
                <span className="metric-value">{entry.wave_direction}</span>
              </div>
            )}
            {entry.wave_period != null && (
              <div className="metric">
                <span className="metric-label">Wave period</span>
                <span className="metric-value">{entry.wave_period} s</span>
              </div>
            )}
            {entry.wind_speed != null && (
              <div className="metric">
                <span className="metric-label">Wind speed</span>
                <span className="metric-value">{entry.wind_speed} {windUnit}</span>
              </div>
            )}
            {entry.wind_degree != null && (
              <div className="metric">
                <span className="metric-label">Wind direction</span>
                <span className="metric-value">{entry.wind_degree}° {entry.wind_dir ?? ''}</span>
              </div>
            )}
            {entry.visibility != null && (
              <div className="metric">
                <span className="metric-label">Visibility</span>
                <span className="metric-value">{entry.visibility} km</span>
              </div>
            )}
            {entry.pressure != null && (
              <div className="metric">
                <span className="metric-label">Pressure</span>
                <span className="metric-value">{entry.pressure} mb</span>
              </div>
            )}
            {entry.temperature != null && (
              <div className="metric">
                <span className="metric-label">Air temperature</span>
                <span className="metric-value">{entry.temperature}{unit}</span>
              </div>
            )}
          </div>
        </div>
      ))}
      {items.length === 0 && (
        <p className="description">No marine data returned for this location. Try coordinates (lat,lon) for a coastal or sea point.</p>
      )}
    </div>
  )
}
