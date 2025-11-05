const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY || null;

// Motivational quotes store
const QUOTES = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "You learn more from failure than from success.", author: "Unknown" },
  { text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { text: "People who are crazy enough to think they can change the world, are the ones who do.", author: "Rob Siltanen" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" }
];

// Helper: return mock weather if no API key
function mockWeather(city) {
  return {
    city,
    temp_c: 28.4,
    feels_like_c: 29.1,
    description: 'partly cloudy',
    humidity: 65,
    wind_kph: 12
  };
}

// Weather API endpoint: /api/weather?city=Hyderabad
app.get('/api/weather', async (req, res) => {
  try {
    const city = (req.query.city || '').trim();
    if (!city) {
      return res.status(400).json({ error: 'city query parameter is required' });
    }

    if (!OPENWEATHER_KEY) {
      // Return mocked structured response
      console.log(`⚠️  No API key found. Returning mock weather data for ${city}`);
      return res.json({ source: 'mock', data: mockWeather(city) });
    }

    // Use OpenWeatherMap (current weather) - convert to metric
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_KEY}&units=metric`;
    const resp = await axios.get(url, { timeout: 5000 });
    const d = resp.data;
    const out = {
      city: d.name,
      temp_c: d.main.temp,
      feels_like_c: d.main.feels_like,
      description: d.weather && d.weather[0] && d.weather[0].description,
      humidity: d.main.humidity,
      wind_kph: d.wind.speed * 3.6 // m/s to km/h
    };
    console.log(`✓ Weather data fetched for ${city}`);
    return res.json({ source: 'openweathermap', data: out });
  } catch (err) {
    console.error('Weather error:', err.message || err);
    return res.status(500).json({ error: 'Could not fetch weather data.' });
  }
});

// Currency conversion endpoint: /api/currency?amount=100
app.get('/api/currency', async (req, res) => {
  try {
    const amount = parseFloat(req.query.amount || '');
    if (!amount || Number.isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: 'amount query parameter is required and must be positive' });
    }

    // Use exchangerate-api.com (free tier, no API key needed)
    const url = `https://api.exchangerate-api.com/v4/latest/INR`;
    const resp = await axios.get(url, { timeout: 5000 });
    const rates = resp.data.rates;
    
    const usd = (amount * rates.USD).toFixed(2);
    const eur = (amount * rates.EUR).toFixed(2);
    
    console.log(`✓ Currency converted: ${amount} INR → ${usd} USD / ${eur} EUR`);
    return res.json({
      from: 'INR',
      amount: amount,
      conversions: {
        usd: parseFloat(usd),
        eur: parseFloat(eur)
      }
    });
  } catch (err) {
    console.error('Currency conversion error:', err.message || err);
    return res.status(500).json({ error: 'Could not convert currency right now.' });
  }
});

// Random quote endpoint: /api/quote
app.get('/api/quote', (req, res) => {
  try {
    const idx = Math.floor(Math.random() * QUOTES.length);
    console.log(`✓ Quote generated: "${QUOTES[idx].text.substring(0, 30)}..."`);
    return res.json({ quote: QUOTES[idx] });
  } catch (err) {
    console.error('Quote error:', err.message || err);
    return res.status(500).json({ error: 'Could not fetch quote' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'InfoHub API is running' });
});

const server = app.listen(PORT, () => {
  console.log(`\n🚀 InfoHub backend running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available:`);
  console.log(`   - GET /api/weather?city=<city>`);
  console.log(`   - GET /api/currency?amount=<amount>`);
  console.log(`   - GET /api/quote`);
  console.log(`   - GET /api/health\n`);
  if (!OPENWEATHER_KEY) {
    console.log(`⚠️  WARNING: OPENWEATHER_API_KEY not found in .env`);
    console.log(`   Weather API will return mock data.`);
    console.log(`   Get a free key at: https://openweathermap.org/api\n`);
  }
});

// Error handling
server.on('error', (error) => {
  console.error('❌ Server error:', error);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});
