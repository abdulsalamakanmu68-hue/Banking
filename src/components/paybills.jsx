function PayBillsPage({ onBack, onLogout, onNavigate, onTransfer, onZelle, onWire }) {
  return (
    <div className="paybills-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Pay & Transfer
        </button>
        <h1>Pay dick</h1>
        <button type="button" onClick={onLogout}>
          Log outtttt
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

      <main className="paybills-shell">
        <section className="paybills-preview">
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

          <section className="transfer-options paybills-options">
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
            <button type="button" className="transfer-option active-bill">
              <span className="option-icon bill-symbol">$</span>
              <strong>Pay Bills</strong>
              <small>pay now or schedule</small>
            </button>
            <button type="button" className="transfer-option" onClick={onWire}>
              <span className="option-icon wire-symbol">◎</span>
              <strong>Wire</strong>
              <small>U.S. or international</small>
            </button>
          </section>

          <section className="bill-activity">
            <h2>Activity</h2>
            <p>My Bills</p>
            <BillRow
              name="Energy Bill"
              detail="$128.24 due Aug 1"
              action="Pay"
              note="Mark as Paid"
            />
            <BillRow
              name="My Cash Rewards card"
              detail="$25.00 Total Min Payment Due Aug 15"
              action="Pay"
              note="Dismiss"
            />
            <button className="more-activity" type="button">
              More Activity
            </button>
          </section>
        </section>
      </main>

    </div>
  )
}

function BillRow({ name, detail, action, note }) {
  return (
    <div className="bill-row">
      <span className="bill-icon">$</span>
      <div>
        <strong>{name}</strong>
        <small>{detail}</small>
      </div>
      <div className="bill-actions">
        <button type="button">{action}</button>
        <small>{note}</small>
      </div>
    </div>
  )
}

export default PayBillsPage
