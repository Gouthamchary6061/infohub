# InfoHub - Full Stack Web Application

A modern, full-stack single-page application (SPA) that integrates three essential utilities: real-time weather display, currency conversion, and motivational quote generation.

**Built for ByteXL Coding Challenge 2025**

![Project Status](https://img.shields.io/badge/status-active-success)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)

## 🎯 Features

### 1. 🌤️ Real-time Weather Display
- Get current weather conditions for any city worldwide
- Displays temperature, humidity, wind speed, and weather description
- Powered by OpenWeatherMap API with mock data fallback

### 2. 💱 Currency Converter
- Convert Indian Rupees (INR) to USD and EUR
- Live exchange rates from ExchangeRate-API
- Clean, intuitive interface with instant results

### 3. 💡 Motivational Quote Generator
- Get inspiring quotes at the click of a button
- Curated collection of motivational quotes
- Beautiful card-based presentation

## 🏗️ Project Structure

```
InfoHub/
├── client/                      # React Frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── WeatherModule.jsx
│   │   │   ├── CurrencyConverter.jsx
│   │   │   └── QuoteGenerator.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                      # Node.js/Express Backend
    ├── server.js
    ├── .env.example
    ├── package.json
    └── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Code Editor** - VS Code recommended

### Installation

#### 1. Clone or Download the Project
```bash
cd InfoHub
```

#### 2. Set Up Backend

```bash
cd server
npm install
```

**Configure Environment (Optional):**
```bash
copy .env.example .env
```
Edit `.env` and add your OpenWeatherMap API key:
```
OPENWEATHER_API_KEY=your_api_key_here
```
> Get a free API key at [OpenWeatherMap](https://openweathermap.org/api)

**Start the backend server:**
```bash
npm run dev
```
Server runs at `http://localhost:3001`

#### 3. Set Up Frontend

Open a new terminal:
```bash
cd client
npm install
npm run dev
```
Frontend runs at `http://localhost:3000`

## 🎮 Usage

1. **Navigate Between Tabs**: Click on Weather, Currency, or Quotes buttons
2. **Weather**: Enter a city name and click "Get Weather"
3. **Currency**: Enter amount in INR and click "Convert"
4. **Quotes**: Click "Get New Quote" for inspiration

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Modern styling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Axios** - External API calls
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### External APIs
- **OpenWeatherMap** - Weather data (optional)
- **ExchangeRate-API** - Currency conversion
- **In-memory store** - Motivational quotes

## 📡 API Endpoints

### Backend API (Port 3001)

| Endpoint | Method | Query Parameters | Description |
|----------|--------|------------------|-------------|
| `/api/weather` | GET | `city` | Get weather data for a city |
| `/api/currency` | GET | `amount` | Convert INR to USD/EUR |
| `/api/quote` | GET | - | Get random motivational quote |
| `/api/health` | GET | - | Health check endpoint |

## 🎨 Key Features & Implementation

### State Management
- React hooks (`useState`, `useEffect`)
- Component-level state for each module
- Clean separation of concerns

### Error Handling
- Try-catch blocks for all API calls
- User-friendly error messages
- Loading states for better UX
- Input validation

### Responsive Design
- Mobile-first approach
- Flexbox and CSS Grid layouts
- Works on all screen sizes
- Dark mode support

### API Integration
- Proxy configuration in Vite
- Relative API paths
- Graceful error handling
- Mock data fallbacks

## 📝 Assignment Requirements Checklist

- ✅ Single-page application (SPA) with tab navigation
- ✅ Three distinct utilities integrated
- ✅ React frontend with state management
- ✅ Node.js/Express backend with API endpoints
- ✅ External API integration (weather, currency)
- ✅ Loading and error states
- ✅ Responsive design
- ✅ Clean, modern UI
- ✅ Proper project structure
- ✅ Environment variable configuration
- ✅ README documentation

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Render/Railway/Heroku)
- Deploy `server/` folder
- Set environment variables on platform
- Update frontend to point to deployed backend URL

## 📹 Demo Video Guidelines

Record a 2-3 minute video showing:
1. Navigation between three tabs
2. Weather module: Enter city, show loading, display results
3. Currency converter: Enter amount, show conversion
4. Quote generator: Click button multiple times
5. Error handling: Empty city name, invalid input
6. Brief code walkthrough

## 🤝 Contributing

This is a challenge project, but suggestions are welcome!

## 📄 License

MIT License - Feel free to use for learning purposes

## 👨‍💻 Author

Built for ByteXL Coding Challenge 2025

---

## 🐛 Troubleshooting

### Backend won't start
- Ensure port 3001 is not in use
- Check Node.js version (v16+)
- Run `npm install` in server folder

### Frontend won't start
- Ensure port 3000 is not in use
- Check backend is running on port 3001
- Run `npm install` in client folder

### API errors
- Check backend console for errors
- Verify API endpoints are accessible
- Check CORS configuration

### Weather returns mock data
- This is normal without an API key
- Add OPENWEATHER_API_KEY to `.env`
- Restart backend server

---

**Happy Coding! 🚀**
