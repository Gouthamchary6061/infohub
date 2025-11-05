import React, { useState } from 'react';
import axios from 'axios';

function WeatherModule() {
  const [city, setCity] = useState('Hyderabad');
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (e) => {
    e.preventDefault();
    setError(null);
    setData(null);

    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.get(`/api/weather?city=${encodeURIComponent(city)}`);
      setData(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not fetch weather data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="card">
      <h2 className="card-title">🌤️ Real-time Weather</h2>
      <p className="card-description">Get current weather conditions for any city</p>

      <form onSubmit={fetchWeather} className="form">
        <div className="input-group">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="input"
          />
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Get Weather'}
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Fetching weather data...</p>
        </div>
      )}

      {error && (
        <div className="error-box">
          <strong>❌ Error:</strong> {error}
        </div>
      )}

      {data && !isLoading && (
        <div className="weather-result">
          <div className="weather-header">
            <h3>{data.city}</h3>
            <p className="weather-desc">{data.description}</p>
          </div>
          
          <div className="weather-grid">
            <div className="weather-item">
              <span className="weather-label">Temperature</span>
              <span className="weather-value">{data.temp_c.toFixed(1)}°C</span>
            </div>
            <div className="weather-item">
              <span className="weather-label">Feels Like</span>
              <span className="weather-value">{data.feels_like_c.toFixed(1)}°C</span>
            </div>
            <div className="weather-item">
              <span className="weather-label">Humidity</span>
              <span className="weather-value">{data.humidity}%</span>
            </div>
            <div className="weather-item">
              <span className="weather-label">Wind Speed</span>
              <span className="weather-value">{data.wind_kph.toFixed(1)} km/h</span>
            </div>
          </div>
        </div>
      )}

      <div className="note">
        💡 <strong>Tip:</strong> Without an OpenWeatherMap API key, the backend returns mock data.
      </div>
    </section>
  );
}

export default WeatherModule;
