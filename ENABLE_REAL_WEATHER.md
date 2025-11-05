# 🌤️ How to Enable Real-Time Weather Data

Currently, your weather module shows **mock data** for all cities. Follow these steps to get **real-time weather data**:

---

## 📝 Step 1: Get Free API Key from OpenWeatherMap

### 1.1 Go to OpenWeatherMap
Visit: **https://openweathermap.org/api**

### 1.2 Sign Up (Free)
1. Click **"Sign Up"** in the top right
2. Fill in:
   - Email address
   - Username
   - Password
3. Accept terms and click **"Create Account"**
4. **Verify your email** (check inbox/spam)

### 1.3 Get Your API Key
1. Log in to your account
2. Go to **"API keys"** tab (or visit: https://home.openweathermap.org/api_keys)
3. You'll see a default API key already created
4. **Copy the API key** (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

> ⏰ **Note:** New API keys take 10-15 minutes to activate. If it doesn't work immediately, wait a bit!

---

## ⚙️ Step 2: Add API Key to Your Project

### Option A: Manual Edit (Easiest)

1. Open this file in VS Code:
   ```
   c:\Users\gouth\OneDrive\Desktop\Heman\server\.env
   ```

2. Find this line:
   ```
   # OPENWEATHER_API_KEY=
   ```

3. Replace it with (remove the `#` and add your key):
   ```
   OPENWEATHER_API_KEY=your_actual_api_key_here
   ```

4. **Save the file** (Ctrl+S)

### Option B: Command Line

Run this command in PowerShell (replace with your actual key):
```powershell
cd c:\Users\gouth\OneDrive\Desktop\Heman\server
echo "PORT=3001" > .env
echo "OPENWEATHER_API_KEY=your_actual_api_key_here" >> .env
```

---

## 🔄 Step 3: Restart the Backend Server

1. **Stop the current server** (in the terminal where backend is running, press `Ctrl+C`)

2. **Start it again:**
   ```powershell
   cd server
   npm run dev
   ```

3. **Look for this message** (no warning!):
   ```
   🚀 InfoHub backend running on http://localhost:3001
   📡 API endpoints available
   ```

   ✅ If you DON'T see the warning about missing API key, you're good!

---

## ✅ Step 4: Test Real Weather Data

1. Open your browser: **http://localhost:3000**
2. Click **"🌤️ Weather"** tab
3. Try different cities:
   - Hyderabad
   - Mumbai
   - New York
   - London
   - Tokyo
   - Paris

4. You should now see **different weather data** for each city! 🎉

---

## 🧪 Quick Test

Test the API directly in your browser:
```
http://localhost:3001/api/weather?city=Mumbai
```

### What You'll See:

**With API Key (Real Data):**
```json
{
  "source": "openweathermap",
  "data": {
    "city": "Mumbai",
    "temp_c": 32.5,
    "feels_like_c": 35.2,
    "description": "clear sky",
    "humidity": 68,
    "wind_kph": 15.4
  }
}
```

**Without API Key (Mock Data):**
```json
{
  "source": "mock",
  "data": {
    "city": "Mumbai",
    "temp_c": 28.4,
    "feels_like_c": 29.1,
    "description": "partly cloudy",
    "humidity": 65,
    "wind_kph": 12
  }
}
```

Notice the `"source"` field - it tells you if it's real or mock data!

---

## 🎯 What You Get with Real Weather API

✅ **Actual current temperature** for any city
✅ **Real humidity levels**
✅ **Actual wind speed**
✅ **Current weather conditions** (clear, cloudy, rainy, etc.)
✅ **"Feels like" temperature**
✅ **Different data for different cities**

---

## 🆓 Free API Limits

OpenWeatherMap Free Plan:
- ✅ **60 calls per minute**
- ✅ **1,000,000 calls per month**
- ✅ **More than enough for testing and demos!**

---

## 🐛 Troubleshooting

### Problem 1: "Invalid API key"
**Solution:** 
- Wait 10-15 minutes after creating the key
- Double-check you copied the entire key
- Make sure there are no spaces before/after the key in `.env`

### Problem 2: Still seeing mock data
**Solution:**
- Make sure you saved the `.env` file
- Restart the backend server (Ctrl+C, then `npm run dev`)
- Check the terminal - it should NOT show the warning about missing API key

### Problem 3: "City not found"
**Solution:**
- Check spelling of city name
- Try full city names: "New York" instead of "NY"
- Some cities may not be in the database

---

## 📋 Example .env File (After Setup)

Your `server/.env` file should look like this:

```
PORT=3001
OPENWEATHER_API_KEY=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

*(Replace with your actual API key)*

---

## 🎬 For Your Demo Video

Once you have real weather:
1. Show weather for **Hyderabad** (your city)
2. Show weather for **different cities** (Mumbai, Delhi, London)
3. Point out how **each city shows different data**
4. Show the temperature, humidity, and conditions are **real and current**

This will demonstrate that your app is truly fetching live data!

---

## 🚀 Ready to Enable Real Weather?

1. ✅ Get API key from https://openweathermap.org/api
2. ✅ Add to `server/.env` file
3. ✅ Restart backend server
4. ✅ Test with different cities
5. ✅ Enjoy real-time weather! 🌤️

---

**Questions?** Check the main README.md or server/README.md for more details!
