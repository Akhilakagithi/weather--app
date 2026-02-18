const BASE = 'https://api.weatherstack.com';
const KEY = import.meta.env.VITE_WEATHERSTACK_ACCESS_KEY || '';

function buildUrl(endpoint, params) {
  const search = new URLSearchParams({ access_key: KEY, ...params });
  return `${BASE}/${endpoint}?${search.toString()}`;
}

export async function getCurrentWeather(query, units = 'm') {
  const url = buildUrl('current', { query, units });
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) throw new Error(data.error.info || 'Current weather request failed');
  return data;
}

export async function getHistoricalWeather(query, historicalDate, units = 'm', hourly = 0) {
  const url = buildUrl('historical', {
    query,
    historical_date: historicalDate,
    units,
    hourly: String(hourly),
  });
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) throw new Error(data.error.info || 'Historical weather request failed');
  return data;
}

export async function getMarineWeather(query, units = 'm') {
  const url = buildUrl('marine', { query, units });
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) throw new Error(data.error.info || 'Marine weather request failed');
  return data;
}
