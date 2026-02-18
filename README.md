# Weather Glass

A React frontend that fetches and displays **current**, **historical**, and **marine** weather from the [Weatherstack API](https://weatherstack.com/), with a **glassmorphism (glass)** UI.

## Features

- **Current weather** — Real-time conditions by city name or coordinates
- **Historical weather** — Past weather for a location and date (Standard plan+)
- **Marine weather** — Marine conditions by latitude,longitude (Standard plan+)
- **Location filters** — City name, ZIP, IP, or `lat,lon` for current/historical; coordinates for marine
- **Glassmorphism design** — Frosted glass cards, blur, and soft borders

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **API key**

   Your key is in `.env`. For a different key, set:

   ```
   VITE_WEATHERSTACK_ACCESS_KEY=your_key_here
   ```

   See [Weatherstack API docs](https://docs.apilayer.com/weatherstack/docs/api-documentation).

3. **Run**

   ```bash
   npm run dev
   ```

   Open the URL shown (e.g. http://localhost:5173).

## Plan notes

- **Current** weather works on the free plan.
- **Historical** and **Marine** require Standard (or higher) plans. If you see an error like "Historical queries not supported on plan", upgrade at [weatherstack.com](https://weatherstack.com/).

## Build

```bash
npm run build
npm run preview
```
