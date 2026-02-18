import { useState } from 'react'
import { getCurrentWeather, getHistoricalWeather, getMarineWeather } from './api/weatherstack'
import CurrentWeather from './components/CurrentWeather'
import HistoricalWeather from './components/HistoricalWeather'
import MarineWeather from './components/MarineWeather'

const TABS = [
  { id: 'current', label: 'Current weather' },
  { id: 'historical', label: 'Historical weather' },
  { id: 'marine', label: 'Marine weather' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('current')
  const [location, setLocation] = useState('London')
  const [historicalDate, setHistoricalDate] = useState(
    () => new Date(Date.now() - 86400000 * 7).toISOString().slice(0, 10)
  )
  const [marineCoords, setMarineCoords] = useState('40.7128,-74.0060')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchCurrent() {
    setError(null)
    setLoading(true)
    try {
      const res = await getCurrentWeather(location)
      setData(res)
    } catch (e) {
      setError(e.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  async function fetchHistorical() {
    setError(null)
    setLoading(true)
    try {
      const res = await getHistoricalWeather(location, historicalDate)
      setData(res)
    } catch (e) {
      setError(e.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  async function fetchMarine() {
    setError(null)
    setLoading(true)
    try {
      const res = await getMarineWeather(marineCoords)
      setData(res)
    } catch (e) {
      setError(e.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (activeTab === 'current') fetchCurrent()
    else if (activeTab === 'historical') fetchHistorical()
    else fetchMarine()
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Weather Glass</h1>
        <p className="app-subtitle">Current, historical & marine weather — Glassmorphism UI</p>
      </header>

      <div className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="filters glass card">
        {activeTab === 'current' && (
          <>
            <div className="filter-group">
              <label>Location (city or coordinates)</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. New York or 40.71,-74.00"
              />
            </div>
            <button type="submit" className="btn-fetch" disabled={loading}>
              {loading ? 'Loading…' : 'Get current weather'}
            </button>
          </>
        )}
        {activeTab === 'historical' && (
          <>
            <div className="filter-group">
              <label>Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. London"
              />
            </div>
            <div className="filter-group">
              <label>Date</label>
              <input
                type="date"
                value={historicalDate}
                onChange={(e) => setHistoricalDate(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-fetch" disabled={loading}>
              {loading ? 'Loading…' : 'Get historical weather'}
            </button>
          </>
        )}
        {activeTab === 'marine' && (
          <>
            <div className="filter-group">
              <label>Coordinates (lat,lon)</label>
              <input
                type="text"
                value={marineCoords}
                onChange={(e) => setMarineCoords(e.target.value)}
                placeholder="e.g. 40.7128,-74.0060"
              />
            </div>
            <button type="submit" className="btn-fetch" disabled={loading}>
              {loading ? 'Loading…' : 'Get marine weather'}
            </button>
          </>
        )}
      </form>

      {error && <div className="error-msg glass card">{error}</div>}

      {loading && !data && <div className="loading glass card">Loading weather data…</div>}

      {data && !loading && (
        <>
          {activeTab === 'current' && <CurrentWeather data={data} />}
          {activeTab === 'historical' && <HistoricalWeather data={data} />}
          {activeTab === 'marine' && <MarineWeather data={data} />}
        </>
      )}
    </div>
  )
}
