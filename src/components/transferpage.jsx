function formatMoney(amount) {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
}

function TransferPage({
  accounts,
  onBack,
  onLogout,
  onNavigate,
  onZelle,
  onWire,
  onPayBills,
}) {
  return (
    <div className="transfer-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Accounts
        </button>
        <h1>Pay & Transfer</h1>
        <button type="button" onClick={onLogout}>
          Log out
        </button>
      </header>

      <nav className="transfer-nav" aria-label="App navigation">
        <button type="button" onClick={() => onNavigate('accounts')}>
          Accounts
        </button>
        <button type="button" className="active">
          Pay & Transfer
        </button>
        <button type="button" onClick={() => onNavigate('deposit-checks')}>
          Deposit Checks
        </button>
        <button type="button" onClick={() => onNavigate('research')}>
          Research
        </button>
        <button type="button" onClick={() => onNavigate('trade')}>
          Trade
        </button>
      </nav>

      <nav className="service-switcher" aria-label="Pay and transfer services">
        <button type="button" className="active">
          Transfer
        </button>
        <button type="button" onClick={onZelle}>
          Zelle
        </button>
        <button type="button" onClick={onPayBills}>
          Pay Bills
        </button>
        <button type="button" onClick={onWire}>
          Wire
        </button>
      </nav>

      <section className="transfer-panel">
        <div className="transfer-title">
          <p className="eyebrow">Move money</p>
          <h2>Transfer between accounts</h2>
          <p>Choose where the money comes from, where it goes, and the amount.</p>
        </div>

        <form className="transfer-form">
          <label>
            From
            <select defaultValue={accounts[0]?.id}>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} - {formatMoney(account.amount)} available
                </option>
              ))}
            </select>
          </label>

          <label>
            To
            <select defaultValue="">
              <option value="" disabled>
                Choose account
              </option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
              <option value="card">Cash Rewards card</option>
            </select>
          </label>

          <div className="transfer-grid">
            <label>
              Amount
              <input type="number" min="0" step="0.01" placeholder="0.00" />
            </label>

            <label>
              Date
              <input type="date" />
            </label>
          </div>

          <label>
            Memo
            <input type="text" placeholder="Optional" />
          </label>

          <div className="transfer-actions">
            <button type="button" className="secondary-button" onClick={onBack}>
              Cancel
            </button>
            <button type="submit">Continue</button>
          </div>
        </form>
      </section>

    </div>
  )
}

export default TransferPage
