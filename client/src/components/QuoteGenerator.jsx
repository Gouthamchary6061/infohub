import React, { useState } from 'react';
import axios from 'axios';

function QuoteGenerator() {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setError(null);
    setQuote(null);
    setIsLoading(true);

    try {
      const response = await axios.get('/api/quote');
      setQuote(response.data.quote);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not fetch quote. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="card">
      <h2 className="card-title">💡 Motivational Quotes</h2>
      <p className="card-description">Get inspired with daily motivational quotes</p>

      <div className="quote-actions">
        <button onClick={fetchQuote} className="btn btn-primary btn-large" disabled={isLoading}>
          {isLoading ? 'Fetching...' : '✨ Get New Quote'}
        </button>
      </div>

      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Fetching inspiration...</p>
        </div>
      )}

      {error && (
        <div className="error-box">
          <strong>❌ Error:</strong> {error}
        </div>
      )}

      {quote && !isLoading && (
        <div className="quote-result">
          <div className="quote-icon">💬</div>
          <blockquote className="quote-text">
            "{quote.text}"
          </blockquote>
          <div className="quote-author">
            — {quote.author || 'Unknown'}
          </div>
        </div>
      )}

      {!quote && !isLoading && !error && (
        <div className="quote-placeholder">
          <p>Click the button above to get an inspiring quote!</p>
        </div>
      )}

      <div className="note">
        💡 <strong>Note:</strong> Quotes are served from a curated collection on the backend.
      </div>
    </section>
  );
}

export default QuoteGenerator;
