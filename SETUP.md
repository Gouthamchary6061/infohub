# InfoHub - Quick Setup Guide

## 🚀 Quick Start (2 Steps)

### Step 1: Start Backend Server

Open a terminal and run:
```powershell
cd server
npm run dev
```

✅ You should see:
```
🚀 InfoHub backend running on http://localhost:3001
📡 API endpoints available:
   - GET /api/weather?city=<city>
   - GET /api/currency?amount=<amount>
   - GET /api/quote
   - GET /api/health
```

### Step 2: Start Frontend Application

Open a **NEW** terminal and run:
```powershell
cd client
npm run dev
```

✅ You should see:
```
  VITE v5.0.8  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 3: Open Your Browser

Visit: **http://localhost:3000**

🎉 Your InfoHub application is now running!

---

## 📋 What's Included

### Backend (`server/` folder)
- ✅ Express.js server
- ✅ 3 API endpoints (weather, currency, quotes)
- ✅ CORS enabled
- ✅ Environment variables configured
- ✅ Mock data fallback for weather
- ✅ All dependencies installed

### Frontend (`client/` folder)
- ✅ React 18 with Vite
- ✅ 3 feature modules (Weather, Currency, Quotes)
- ✅ Modern responsive design
- ✅ Loading & error states
- ✅ Dark mode support
- ✅ All dependencies installed

---

## 🧪 Testing the Application

### 1. Test Weather Module
1. Click "🌤️ Weather" tab
2. Enter city name (e.g., "Hyderabad", "London")
3. Click "Get Weather"
4. See temperature, humidity, wind speed

### 2. Test Currency Converter
1. Click "💱 Currency" tab
2. Enter amount in INR (e.g., 1000)
3. Click "Convert"
4. See conversion to USD and EUR

### 3. Test Quote Generator
1. Click "💡 Quotes" tab
2. Click "✨ Get New Quote"
3. See motivational quote
4. Click again for a different quote

---

## 🔧 Optional: Add Real Weather Data

Currently, weather uses mock data. To get real weather:

1. Get free API key from: https://openweathermap.org/api
2. Open `server/.env` file
3. Add your API key:
   ```
   OPENWEATHER_API_KEY=your_actual_api_key_here
   ```
4. Restart the backend server (Ctrl+C, then `npm run dev`)

---

## 📁 Project Structure

```
c:\Users\gouth\OneDrive\Desktop\Heman\
│
├── client/                       # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── WeatherModule.jsx      ⚡ Weather display
│   │   │   ├── CurrencyConverter.jsx   ⚡ Currency conversion
│   │   │   └── QuoteGenerator.jsx      ⚡ Quote display
│   │   ├── App.jsx                     📱 Main app & navigation
│   │   ├── main.jsx                    🚀 Entry point
│   │   └── index.css                   🎨 Styles
│   ├── package.json
│   └── vite.config.js
│
├── server/                       # Backend (Node.js + Express)
│   ├── server.js                 🔌 API server
│   ├── .env                      🔐 Environment variables
│   ├── .env.example              📝 Example env file
│   └── package.json
│
├── README.md                     📖 Main documentation
└── SETUP.md                      👈 You are here!
```

---

## ⚠️ Troubleshooting

### Backend won't start
**Problem:** Port 3001 already in use
**Solution:** 
- Close other applications using port 3001
- Or change PORT in `server/.env` file

### Frontend won't start
**Problem:** Port 3000 already in use
**Solution:**
- Close other applications using port 3000
- Or Vite will suggest an alternative port

### "Cannot GET /api/weather"
**Problem:** Backend not running
**Solution:** Start backend server first (`cd server && npm run dev`)

### No data showing
**Problem:** Check browser console (F12)
**Solution:** 
- Ensure backend is running on port 3001
- Check for CORS errors
- Verify API endpoints in browser: http://localhost:3001/api/health

---

## 🎬 Recording Demo Video

Show these features in your 2-3 minute video:

1. ✅ Navigate between all three tabs
2. ✅ Weather: Enter city, show loading state, display results
3. ✅ Currency: Enter amount, show conversion results
4. ✅ Quotes: Click button multiple times for different quotes
5. ✅ Error handling: Try empty city name, show error message
6. ✅ Brief code structure overview

---

## 📦 Technologies Used

**Frontend:**
- React 18.2.0
- Vite 5.0.8
- Axios 1.6.2

**Backend:**
- Node.js
- Express 4.18.2
- Axios 1.6.2
- CORS 2.8.5
- dotenv 16.3.1

**External APIs:**
- OpenWeatherMap (weather data)
- ExchangeRate-API (currency rates)

---

## ✅ Assignment Requirements Met

- ✅ Single-page application (SPA)
- ✅ Three integrated utilities
- ✅ React frontend with state management
- ✅ Node.js/Express backend
- ✅ External API integration
- ✅ Loading & error states
- ✅ Responsive design
- ✅ Clean UI
- ✅ Proper documentation

---

## 🚢 Next Steps for Deployment

### Deploy Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables
4. Deploy

### Deploy Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable for backend URL

---

## 📞 Support

For issues or questions:
1. Check troubleshooting section above
2. Review README.md files in client/ and server/ folders
3. Check browser console (F12) for errors
4. Check terminal output for server errors

---

**Built for ByteXL Coding Challenge 2025** 🎓

Happy Coding! 🚀
