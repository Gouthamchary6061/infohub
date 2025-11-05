# 🚀 InfoHub - Quick Reference Card

## ⚡ Start Commands

### Backend (Terminal 1)
```powershell
cd server
npm run dev
```
✅ Running on: http://localhost:3001

### Frontend (Terminal 2)
```powershell
cd client
npm run dev
```
✅ Running on: http://localhost:3000

---

## 📡 API Endpoints

| Endpoint | Example |
|----------|---------|
| Weather | `GET /api/weather?city=Mumbai` |
| Currency | `GET /api/currency?amount=1000` |
| Quote | `GET /api/quote` |
| Health | `GET /api/health` |

---

## 📂 Key Files

| File | Purpose |
|------|---------|
| `server/server.js` | Backend API logic |
| `server/.env` | Environment variables |
| `client/src/App.jsx` | Main React app |
| `client/src/components/WeatherModule.jsx` | Weather feature |
| `client/src/components/CurrencyConverter.jsx` | Currency feature |
| `client/src/components/QuoteGenerator.jsx` | Quote feature |
| `client/src/index.css` | Styling |

---

## 🎯 Testing Checklist

- [ ] Backend starts successfully (Terminal 1)
- [ ] Frontend starts successfully (Terminal 2)
- [ ] Weather: Search for "Hyderabad" works
- [ ] Currency: Convert 1000 INR works
- [ ] Quotes: Get new quote works
- [ ] Error: Empty city name shows error
- [ ] Responsive: Works on mobile view (F12 → Toggle Device)

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3001 in use | Stop other apps or change PORT in `.env` |
| Port 3000 in use | Vite will suggest alternative port |
| API not working | Check backend is running first |
| CORS error | Backend has CORS enabled, restart both |

---

## 📦 Dependencies Installed

**Backend:** Express, Axios, CORS, dotenv, nodemon
**Frontend:** React, Vite, Axios

---

## ✨ Features

✅ Real-time Weather Display
✅ INR to USD/EUR Converter  
✅ Motivational Quote Generator
✅ Loading States
✅ Error Handling
✅ Responsive Design
✅ Dark Mode Support

---

## 📹 Demo Video Points

1. Show all three tabs
2. Test weather for a city
3. Convert currency amount
4. Generate multiple quotes
5. Show error handling
6. Quick code tour

---

## 🎓 ByteXL Requirements Met

✅ SPA with React
✅ 3 utilities integrated
✅ Node.js backend
✅ External APIs
✅ State management
✅ Error handling
✅ Responsive UI

---

**🎉 Everything is ready to go!**

**Read:** `SETUP.md` for detailed instructions
**Check:** `PROJECT_SUMMARY.md` for complete overview
