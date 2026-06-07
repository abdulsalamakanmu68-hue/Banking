function TransferMenu({
  onBack,
  onLogout,
  onNavigate,
  onTransfer,
  onZelle,
  onWire,
  onPayBills,
}) {
  return (
    <div className="transfer-menu-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Accounts
        </button>
        <h1>Pay & Transfer</h1>
        <button type="button" onClick={onLogout}>
          Log out
        </button>
      </header>

      <nav className="transfer-nav" aria-label="Transfer actions">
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

      <main className="transfer-menu-shell">
        <section className="transfer-phone-preview">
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
            <input type="search" placeholder="Hi, I'm Erica. How can I help?" />
            <button type="button" aria-label="Open assistant">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </section>

          <section className="transfer-options">
            <button type="button" className="transfer-option" onClick={onTransfer}>
              <span className="option-icon transfer-symbol">↔</span>
              <strong>Transfer</strong>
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
            <button type="button" className="transfer-option" onClick={onWire}>
              <span className="option-icon">◎</span>
              <strong>Wire</strong>
              <small>U.S. or international</small>
            </button>
          </section>

          <section className="activity-panel">
            <h2>Activity</h2>
            <div className="activity-card">
              <span className="activity-icon"></span>
              <div>
                <strong>Energy Co.</strong>
                <small>Energy</small>
                <small>$128.24 on Aug 21</small>
              </div>
              <button type="button">EDIT</button>
            </div>
            <div className="activity-card">
              <span className="activity-icon card"></span>
              <div>
                <strong>My Cash Rewards credit card</strong>
                <small>Aug 15</small>
              </div>
              <span className="activity-amount">$100.00</span>
            </div>
          </section>
        </section>
      </main>

    </div>
  )
}

export default TransferMenu
