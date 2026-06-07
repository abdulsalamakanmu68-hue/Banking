function WirePage({ onBack, onLogout, onNavigate, onTransfer, onZelle, onPayBills }) {
  return (
    <div className="wire-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Pay & Transfer
        </button>
        <h1>Wire</h1>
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

      <main className="wire-shell">
        <section className="wire-preview">
          <header className="account-header">
            <button className="menu-button" type="button" aria-label="Open menu">
              <span></span>
              <span></span>
              <span></span>
              <small>Menu</small>
            </button>

            <div className="header-actions">
              <button className="header-action" type="button">
                <span className="mail-icon"></span>
                <small>Inbox</small>
              </button>
              <button className="header-action" type="button">
                <span className="cart-icon"></span>
                <small>Products</small>
              </button>
              <button className="header-action" type="button" onClick={onLogout}>
                <span className="logout-icon"></span>
                <small>Log Out</small>
              </button>
            </div>
          </header>

          <section className="search-bar">
            <span className="search-icon"></span>
            <input type="search" placeholder="How can we help?" />
            <button type="button" aria-label="Open assistant">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </section>

          <section className="transfer-options wire-options">
            <button type="button" className="transfer-option" onClick={onTransfer}>
              <span className="option-icon transfer-symbol">↔</span>
              <strong>Transfer</strong>
              <small>between my accounts</small>
            </button>
            <button type="button" className="transfer-option" onClick={onZelle}>
              <span className="option-icon zelle-symbol">Z</span>
              <strong>Zelle</strong>
              <small>send or receive</small>
            </button>
            <button type="button" className="transfer-option" onClick={onPayBills}>
              <span className="option-icon">$</span>
              <strong>Pay Bills</strong>
              <small>pay now or schedule</small>
            </button>
            <button type="button" className="transfer-option active-wire">
              <span className="option-icon wire-symbol">◎</span>
              <strong>Wire</strong>
              <small>U.S. or international</small>
            </button>
          </section>

          <section className="wire-activity">
            <h2>Activity</h2>
            <WireActivity name="My Cash Rewards Card" detail="Due now" amount="$25.00" />
            <WireActivity name="Phone Bill" detail="Due now" amount="$146.42" />
            <WireActivity name="My Savings" detail="Nov 1, 2023" amount="$100.00" />
            <button className="more-activity" type="button">
              More Activity
            </button>
          </section>
        </section>
      </main>

    </div>
  )
}

function WireActivity({ name, detail, amount }) {
  return (
    <div className="wire-activity-row">
      <span className="activity-icon card"></span>
      <div>
        <strong>{name}</strong>
        <small>{detail}</small>
      </div>
      <b>{amount}</b>
    </div>
  )
}

export default WirePage
