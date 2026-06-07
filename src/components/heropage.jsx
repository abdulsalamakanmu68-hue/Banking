import { useState } from 'react'
import PrimaryNav from './primarynav'

const cards = [{ name: 'Cash Rewards card', amount: '$2,543.21' }]

function formatMoney(amount) {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
}

function getBankingTotal(accounts) {
  return accounts.reduce((total, account) => total + account.amount, 0)
}

function AccountsPage({
  accounts,
  onLogout,
  onNavigate,
  currentPage = 'accounts',
}) {
  const [activeTab, setActiveTab] = useState('accounts')
  const [bankingOpen, setBankingOpen] = useState(true)
  const [cardsOpen, setCardsOpen] = useState(true)
  const bankingAccounts = accounts.map((account) => ({
    ...account,
    amount: formatMoney(account.amount),
  }))
  const bankingTotal = formatMoney(getBankingTotal(accounts))

  return (
    <div className="accounts-page">
      <div className="accounts-frame">
        <header className="account-header">
          <button className="menu-button" type="button" aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
            <small>Menu</small>
          </button>

          <div className="header-actions">
            <HeaderAction label="Inbox" icon="mail" />
            <HeaderAction label="Products" icon="cart" />
            <button className="header-action" type="button" onClick={onLogout}>
              <span className="logout-icon"></span>
              <small>Log Out</small>
            </button>
          </div>
        </header>

        <nav className="tabs" aria-label="Account views">
          <button
            className={activeTab === 'accounts' ? 'active' : ''}
            type="button"
            onClick={() => setActiveTab('accounts')}
          >
            Accounts
          </button>
          <button
            className={activeTab === 'dashboard' ? 'active' : ''}
            type="button"
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
        </nav>

        <section className="search-bar">
          <span className="search-icon"></span>
          <input type="search" placeholder="Hi, I'm Erica. How can I help?" />
          <button type="button" aria-label="Open assistant">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </section>

        <PrimaryNav
          className="desktop-nav"
          currentPage={currentPage}
          onNavigate={onNavigate}
        />

        {activeTab === 'accounts' ? (
          <>
            <section className="profile-card">
              <ProfileRow title="Hello, Nicole & Alix" />
              <ProfileRow
                title="Bank of America Life Plan"
                subtitle="Your next steps are ready. Let's go!"
              />
              <ProfileRow title="My Rewards" />
            </section>

            <div className="net-worth-link">
              <a href="#net-worth">Customize Net Worth</a>
              <span className="gear-icon"></span>
            </div>

            <section className="account-groups">
              <AccountGroup
                title="Banking"
                total={bankingTotal}
                items={bankingAccounts}
                open={bankingOpen}
                onToggle={() => setBankingOpen((current) => !current)}
              />
              <AccountGroup
                title="Credit Cards"
                total="$2,543.21"
                items={cards}
                open={cardsOpen}
                onToggle={() => setCardsOpen((current) => !current)}
              />
            </section>
          </>
        ) : (
          <section className="profile-card dashboard-card">
            <h1>Dashboard</h1>
            <p>Your total available balance is {bankingTotal}.</p>
          </section>
        )}

      </div>
    </div>
  )
}

function HeaderAction({ label, icon }) {
  return (
    <button className="header-action" type="button">
      <span className={`${icon}-icon`}></span>
      <small>{label}</small>
    </button>
  )
}

function ProfileRow({ title, subtitle }) {
  return (
    <a className="profile-row" href="#profile">
      <span>
        <strong>{title}</strong>
        {subtitle && <small>{subtitle}</small>}
      </span>
      <span className="chevron">&rsaquo;</span>
    </a>
  )
}

function AccountGroup({ title, total, items, open, onToggle }) {
  return (
    <article className="account-group">
      <button type="button" className="group-title" onClick={onToggle}>
        <span>{title}</span>
        <strong>{total}</strong>
        <span className="collapse-icon">{open ? '^' : 'v'}</span>
      </button>
      {open && (
        <div className="account-list">
          <div className="bank-name">
            Bank of America <span className="tiny-flag"></span>
          </div>
          {items.map((item) => (
            <AccountRow key={item.name} name={item.name} amount={item.amount} />
          ))}
        </div>
      )}
    </article>
  )
}

function AccountRow({ name, amount }) {
  return (
    <a className="account-row" href="#account">
      <span>{name}</span>
      <strong>{amount}</strong>
      <span className="chevron">&rsaquo;</span>
    </a>
  )
}

export default AccountsPage
