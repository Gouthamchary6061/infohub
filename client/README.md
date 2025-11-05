# InfoHub Frontend

React-based frontend for the InfoHub application built with Vite.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:3000`

## Features

### 1. Weather Module 🌤️
- Real-time weather display
- Search by city name
- Shows temperature, humidity, wind speed
- Loading and error states
- Graceful fallback to mock data

### 2. Currency Converter 💱
- Convert INR to USD and EUR
- Live exchange rates
- Clean, intuitive interface
- Real-time conversion results

### 3. Quote Generator 💡
- Motivational quotes on demand
- Beautiful card-based display
- Curated collection of inspiring quotes

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── WeatherModule.jsx      # Weather display component
│   │   ├── CurrencyConverter.jsx  # Currency conversion component
│   │   └── QuoteGenerator.jsx     # Quote display component
│   ├── App.jsx                    # Main app with tab navigation
│   ├── main.jsx                   # App entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
└── package.json                   # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Integration

The frontend connects to the backend API at `http://localhost:3001` via Vite's proxy configuration. All API calls are made to relative paths (`/api/weather`, `/api/currency`, `/api/quote`).

## State Management

Each component manages its own state using React hooks:
- `useState` - For data, loading, and error states
- State structure: `{ data, isLoading, error }`

## Error Handling

All API calls include:
- Loading indicators
- User-friendly error messages
- Graceful fallbacks
- Input validation

## Responsive Design

The application is fully responsive and works on:
- Desktop (900px+ optimal)
- Tablet (640px - 900px)
- Mobile (< 640px)

## Dark Mode Support

Includes automatic dark mode based on system preferences.
