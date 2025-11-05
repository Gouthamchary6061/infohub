# InfoHub Backend

Backend API server for the InfoHub application.

## Setup

1. **Copy environment file:**
   ```bash
   copy .env.example .env
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure API Key (Optional):**
   - Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
   - Add it to `.env`: `OPENWEATHER_API_KEY=your_key_here`
   - Without a key, the weather API returns mock data

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server runs on `http://localhost:3001`

## API Endpoints

### 1. Weather
```
GET /api/weather?city=<city_name>
```
**Example:** `/api/weather?city=Hyderabad`

**Response:**
```json
{
  "source": "openweathermap",
  "data": {
    "city": "Hyderabad",
    "temp_c": 28.4,
    "feels_like_c": 29.1,
    "description": "partly cloudy",
    "humidity": 65,
    "wind_kph": 12
  }
}
```

### 2. Currency Converter
```
GET /api/currency?amount=<amount_in_inr>
```
**Example:** `/api/currency?amount=1000`

**Response:**
```json
{
  "from": "INR",
  "amount": 1000,
  "conversions": {
    "usd": 12.05,
    "eur": 11.23
  }
}
```

### 3. Quote Generator
```
GET /api/quote
```

**Response:**
```json
{
  "quote": {
    "text": "The best way to get started is to quit talking and begin doing.",
    "author": "Walt Disney"
  }
}
```

### 4. Health Check
```
GET /api/health
```

## Technologies Used

- **Express.js** - Web framework
- **Axios** - HTTP client for external API calls
- **CORS** - Enable cross-origin requests
- **dotenv** - Environment variable management

## External APIs

- **Weather:** OpenWeatherMap API (optional, falls back to mock data)
- **Currency:** ExchangeRate-API (free, no key required)
- **Quotes:** In-memory array (no external API)
