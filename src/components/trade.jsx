import { useState } from 'react'

const quickSymbols = ['AAPL', 'TSLA', 'MSFT', 'NVDA', 'AMZN']

export default function Trade({ onBack, onLogout, onNavigate }) {
  const [ticker, setTicker] = useState('')
  const [side, setSide] = useState('Buy')
  const [quantity, setQuantity] = useState(1)
  const [orderType, setOrderType] = useState('Market')
  const [limitPrice, setLimitPrice] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const estimatedPrice = orderType === 'Limit' && limitPrice ? parseFloat(limitPrice) : 175.23
  const estimatedCost = quantity > 0 ? `$${(estimatedPrice * quantity).toFixed(2)}` : '$0.00'

  function handleTickerSelect(symbol) {
    setTicker(symbol)
    setConfirmation(null)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!ticker || quantity <= 0 || (orderType === 'Limit' && !limitPrice)) {
      return
    }

    setConfirmation({
      ticker: ticker.toUpperCase(),
      side,
      quantity,
      orderType,
      limitPrice: orderType === 'Limit' ? `$${parseFloat(limitPrice).toFixed(2)}` : 'Market',
      estimatedCost,
      status: `${side} order submitted`,
    })
  }

  function resetForm() {
    setTicker('')
    setSide('Buy')
    setQuantity(1)
    setOrderType('Market')
    setLimitPrice('')
    setConfirmation(null)
  }

  return (
    <div className="trade-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Accounts
        </button>
        <h1>Trade</h1>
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
        <button type="button" onClick={() => onNavigate('research')}>
          Researchhhh
        </button>
        <button type="button" className="active">
          Tradeeeee
        </button>
      </nav>

      <main className="trade-shell">
        <section className="trade-card">
          <header className="trade-card-header">
            <div>
              <p className="eyebrow">Equity trading</p>
              <h2>Place your order</h2>
            </div>
            <span className="limit-pill">Trading hours 9:30–4:00 ET</span>
          </header>

          {confirmation ? (
            <div className="trade-confirmation-card">
              <p className="confirmation-note">Your trade has been submitted successfully.</p>
              <div className="order-summary">
                <div>
                  <span>Order</span>
                  <strong>{confirmation.side} {confirmation.quantity} {confirmation.ticker}</strong>
                </div>
                <div>
                  <span>Order type</span>
                  <strong>{confirmation.orderType}</strong>
                </div>
                <div>
                  <span>Limit price</span>
                  <strong>{confirmation.limitPrice}</strong>
                </div>
                <div>
                  <span>Estimated cost</span>
                  <strong>{confirmation.estimatedCost}</strong>
                </div>
              </div>

              <div className="trade-actions">
                <button type="button" className="secondary-button" onClick={resetForm}>
                  New Order
                </button>
                <button type="button" className="primary-button" onClick={onBack}>
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form className="trade-form" onSubmit={handleSubmit}>
              <label>
                Ticker
                <input
                  type="text"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  placeholder="e.g. TSLA"
                />
              </label>

              <div className="quick-symbols">
                {quickSymbols.map((symbol) => (
                  <button type="button" key={symbol} onClick={() => handleTickerSelect(symbol)}>
                    {symbol}
                  </button>
                ))}
              </div>

              <label>
                Side
                <select value={side} onChange={(e) => setSide(e.target.value)}>
                  <option>Buy</option>
                  <option>Sell</option>
                </select>
              </label>

              <div className="trade-grid">
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                  />
                </label>

                <label>
                  Order Type
                  <select value={orderType} onChange={(e) => setOrderType(e.target.value)}>
                    <option>Market</option>
                    <option>Limit</option>
                  </select>
                </label>
              </div>

              {orderType === 'Limit' && (
                <label>
                  Limit Price
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                  />
                </label>
              )}

              <div className="order-estimate">
                <span>Estimated cost</span>
                <strong>{estimatedCost}</strong>
              </div>

              <div className="trade-actions">
                <button type="button" className="secondary-button" onClick={resetForm}>
                  Clear
                </button>
                <button type="submit" className="primary-button">
                  Place Order
                </button>
              </div>
            </form>
          )}
        </section>

        <section className="trade-insights-card">
          <header>
            <p className="eyebrow">Trade ideas</p>
            <h3>What investors are watching</h3>
          </header>
          <div className="insight-row">
            <span>Growth stock</span>
            <strong>NVDA</strong>
            <small>Strong buy</small>
          </div>
          <div className="insight-row">
            <span>Tech pick</span>
            <strong>MSFT</strong>
            <small>Buy</small>
          </div>
        </section>
      </main>
    </div>
  )
}
