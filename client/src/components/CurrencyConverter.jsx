import React, { useState } from 'react';
import axios from 'axios';

function CurrencyConverter() {
  const [amount, setAmount] = useState('1000');
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const convertCurrency = async (e) => {
    e.preventDefault();
    setError(null);
    setData(null);

    const parsedAmount = parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid positive amount');
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.get(`/api/currency?amount=${encodeURIComponent(parsedAmount)}`);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not convert currency. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="card">
      <h2 className="card-title">💱 Currency Converter</h2>
      <p className="card-description">Convert INR to USD and EUR with live exchange rates</p>

      <form onSubmit={convertCurrency} className="form">
        <div className="input-group">
          <div className="input-with-label">
            <label htmlFor="amount" className="input-label">Amount in INR</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="input"
              step="0.01"
              min="0"
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Converting...' : 'Convert'}
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Converting currency...</p>
        </div>
      )}

      {error && (
        <div className="error-box">
          <strong>❌ Error:</strong> {error}
        </div>
      )}

      {data && !isLoading && (
        <div className="conversion-result">
          <div className="conversion-header">
            <h3>Conversion Result</h3>
            <p className="conversion-from">₹{data.amount.toLocaleString('en-IN')} INR</p>
          </div>

          <div className="conversion-grid">
            <div className="conversion-card">
              <div className="currency-flag">🇺🇸</div>
              <div className="currency-info">
                <span className="currency-label">US Dollar</span>
                <span className="currency-value">${data.conversions.usd.toFixed(2)}</span>
                <span className="currency-code">USD</span>
              </div>
            </div>

            <div className="conversion-card">
              <div className="currency-flag">🇪🇺</div>
              <div className="currency-info">
                <span className="currency-label">Euro</span>
                <span className="currency-value">€{data.conversions.eur.toFixed(2)}</span>
                <span className="currency-code">EUR</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="note">
        💡 <strong>Note:</strong> Exchange rates are fetched from a live API (exchangerate-api.com).
      </div>
    </section>
  );
}

export default CurrencyConverter;
