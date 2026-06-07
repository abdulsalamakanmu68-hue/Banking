import { useState } from 'react'

const trendingTickers = ['AAPL', 'MSFT', 'GOOG', 'TSLA', 'AMZN']

export default function Research({ onBack, onLogout, onNavigate }) {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)

  function handleSearch(e) {
    e.preventDefault()
    if (!query) return

    const price = (Math.random() * 300 + 20).toFixed(2)
    const change = (Math.random() * 6 - 3).toFixed(2)
    const changeValue = parseFloat(change)
    setResult({
      ticker: query.toUpperCase(),
      name: `${query.toUpperCase()} Corp.`,
      price,
      change: changeValue,
      marketCap: `${(Math.random() * 500 + 100).toFixed(1)}B`,
      peRatio: (Math.random() * 30 + 10).toFixed(1),
      volume: `${Math.floor(Math.random() * 8 + 1)}.2M`,
      rating: ['Buy', 'Hold', 'Sell'][Math.floor(Math.random() * 3)],
    })
  }

  function selectTicker(ticker) {
    setQuery(ticker)
    setResult(null)
  }

  return (
    <div className="research-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Accounts
        </button>
        <h1>Research</h1>
        <button type="button" onClick={onLogout}>
          Log out
        </button>
      </header>

      <nav className="transfer-nav" aria-label="App navigation">
        <button type="button" onClick={() => onNavigate('accounts')}>
          Accounts
        </button>
        <button type="button" onClick={() => onNavigate('transfer')}>
          Pay & Transfer
        </button>
        <button type="button" onClick={() => onNavigate('deposit-checks')}>
          Deposit Checks
        </button>
        <button type="button" className="active">
          Research
        </button>
        <button type="button" onClick={() => onNavigate('trade')}>
          Trade
        </button>
      </nav>

      <main className="research-shell">
        <section className="research-card">
          <header className="research-header">
            <div>
              <p className="eyebrow">Market insights</p>
              <h2>Search a stock ticker or company name</h2>
            </div>
          </header>

          <form className="research-form" onSubmit={handleSearch}>
            <label>
              Ticker or Company
              <input
                type="text"
                placeholder="e.g. AAPL"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button type="submit" className="primary-button">
              Search
            </button>
          </form>

          <div className="trending-row">
            <strong>Trending tickers</strong>
            <div className="trending-list">
              {trendingTickers.map((ticker) => (
                <button key={ticker} type="button" onClick={() => selectTicker(ticker)}>
                  {ticker}
                </button>
              ))}
            </div>
          </div>
        </section>

        {result && (
          <section className="stock-card">
            <div className="stock-header">
              <div>
                <h2>{result.ticker}</h2>
                <p>{result.name}</p>
              </div>
              <strong className={`stock-tag ${result.change >= 0 ? 'up' : 'down'}`}>
                {result.rating}
              </strong>
            </div>

            <div className="price-row">
              <strong>${result.price}</strong>
              <span className={`change ${result.change >= 0 ? 'up' : 'down'}`}>
                {result.change >= 0 ? '+' : ''}{result.change.toFixed(2)}%
              </span>
            </div>

            <div className="stock-stats">
              <div>
                <span>Market cap</span>
                <strong>{result.marketCap}</strong>
              </div>
              <div>
                <span>P/E ratio</span>
                <strong>{result.peRatio}</strong>
              </div>
              <div>
                <span>Volume</span>
                <strong>{result.volume}</strong>
              </div>
            </div>

            <div className="research-actions">
              <button type="button" className="secondary-button">
                Add to Watchlist
              </button>
              <button type="button" className="primary-button">
                View News
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
