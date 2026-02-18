export default function CurrentWeather({ data }) {
  const { location: loc, current } = data
  if (!current) return null

  const unit = data.request?.unit === 'f' ? '°F' : data.request?.unit === 'm' ? '°C' : 'K'
  const windUnit = data.request?.unit === 'f' ? 'mph' : 'km/h'

  return (
    <div className="glass card glass-strong">
      <div className="location-name">{loc?.name}</div>
      <div className="location-meta">
        {loc?.region && `${loc.region}, `}{loc?.country} · {loc?.localtime}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
        <span className="temp-hero">{current.temperature}{unit}</span>
        {current.weather_icons?.[0] && (
          <img src={current.weather_icons[0]} alt="" className="weather-icon" />
        )}
      </div>
      <p className="description">
        {current.weather_descriptions?.[0] ?? '—'} · Feels like {current.feelslike}{unit}
      </p>
      <div className="grid-2">
        <div className="metric">
          <span className="metric-label">Wind</span>
          <span className="metric-value">{current.wind_speed} {windUnit} {current.wind_dir}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">{current.humidity}%</span>
        </div>
        <div className="metric">
          <span className="metric-label">Pressure</span>
          <span className="metric-value">{current.pressure} mb</span>
        </div>
        <div className="metric">
          <span className="metric-label">UV index</span>
          <span className="metric-value">{current.uv_index}</span>
        </div>
        <div className="metric">
          <span className="metric-label">Visibility</span>
          <span className="metric-value">{current.visibility} km</span>
        </div>
        <div className="metric">
          <span className="metric-label">Cloud cover</span>
          <span className="metric-value">{current.cloudcover}%</span>
        </div>
      </div>
      {current.astro && (
        <div className="card glass" style={{ marginTop: '1rem' }}>
          <div className="card-title">Sun & moon</div>
          <div className="grid-2">
            <div className="metric">
              <span className="metric-label">Sunrise</span>
              <span className="metric-value">{current.astro.sunrise}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Sunset</span>
              <span className="metric-value">{current.astro.sunset}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Moon phase</span>
              <span className="metric-value">{current.astro.moon_phase}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Moon illumination</span>
              <span className="metric-value">{current.astro.moon_illumination}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
