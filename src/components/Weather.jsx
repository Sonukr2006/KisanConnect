import React, { useState } from 'react';

const Weather = () => {
  const [city, setCity] = useState('Delhi');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    setWeather(null);
    try {
      // Demo: Use Open-Meteo free API (no key required)
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&current_weather=true`);
      const data = await res.json();
      setWeather(data.current_weather);
    } catch {
      setWeather({ error: 'Unable to fetch weather.' });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-green-700">Weather Info</h2>
      <div className="mb-4">
        <input value={city} onChange={e => setCity(e.target.value)} className="p-2 border rounded w-2/3" placeholder="Enter city (demo: Delhi)" />
        <button onClick={fetchWeather} className="ml-2 bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800">Get Weather</button>
      </div>
      {loading && <p>Loading...</p>}
      {weather && !weather.error && (
        <div className="text-lg">
          <p><b>Temperature:</b> {weather.temperature}°C</p>
          <p><b>Wind:</b> {weather.windspeed} km/h</p>
        </div>
      )}
      {weather && weather.error && <p className="text-red-600">{weather.error}</p>}
    </div>
  );
};

export default Weather;
