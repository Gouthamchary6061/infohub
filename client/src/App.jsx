import React, { useState } from 'react';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';

function App() {
  const [activeTab, setActiveTab] = useState('Weather');

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">InfoHub</h1>
        <p className="subtitle">Your Daily Information Dashboard</p>
        
        <nav className="nav">
          <button
            className={`nav-btn ${activeTab === 'Weather' ? 'active' : ''}`}
            onClick={() => setActiveTab('Weather')}
          >
            🌤️ Weather
          </button>
          <button
            className={`nav-btn ${activeTab === 'Currency' ? 'active' : ''}`}
            onClick={() => setActiveTab('Currency')}
          >
            💱 Currency
          </button>
          <button
            className={`nav-btn ${activeTab === 'Quotes' ? 'active' : ''}`}
            onClick={() => setActiveTab('Quotes')}
          >
            💡 Quotes
          </button>
        </nav>
      </header>

      <main className="main">
        {activeTab === 'Weather' && <WeatherModule />}
        {activeTab === 'Currency' && <CurrencyConverter />}
        {activeTab === 'Quotes' && <QuoteGenerator />}
      </main>

      <footer className="footer">
        <small>Built for ByteXL — InfoHub Challenge 2025</small>
      </footer>
    </div>
  );
}

export default App;
