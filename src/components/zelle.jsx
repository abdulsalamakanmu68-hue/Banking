import { useState } from 'react'

function formatMoney(amount) {
  const value = Number(amount) || 0

  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
}

function ZellePage({
  accounts,
  onBack,
  onLogout,
  onNavigate,
  onTransfer,
  onWire,
  onPayBills,
}) {
  const [amount, setAmount] = useState('100.00')
  const [isReviewing, setIsReviewing] = useState(false)
  const fromAccount = accounts[0]
  const toAccount = accounts[1]

  const handleAmountChange = (event) => {
    const nextAmount = event.target.value
      .replace(/[^0-9.]/g, '')
      .replace(/(\..*)\./g, '$1')

    setAmount(nextAmount)
  }

  return (
    <div className="zelle-page">
      <header className="transfer-header">
        <button type="button" onClick={() => onNavigate('accounts')}>
          Accounts
        </button>
        <h1>Zelle</h1>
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

      <nav className="service-switcher zelle-switcher" aria-label="Pay and transfer services">
        <button type="button" onClick={onTransfer}>
          Transfer
        </button>
        <button type="button" className="active">
          Zelle
        </button>
        <button type="button" onClick={onPayBills}>
          Pay Bills
        </button>
        <button type="button" onClick={onWire}>
          Wire
        </button>
      </nav>

      <section className="zelle-phone zelle-card">
        {isReviewing ? (
          <ZelleReview
            amount={amount}
            fromAccount={fromAccount}
            toAccount={toAccount}
            onEdit={() => setIsReviewing(false)}
            onBack={onBack}
            onLogout={onLogout}
          />
        ) : (
          <ZelleAmount
            amount={amount}
            onAmountChange={handleAmountChange}
            onDone={() => setIsReviewing(true)}
            onBack={onBack}
            onLogout={onLogout}
          />
        )}
      </section>
    </div>
  )
}

function ZelleAmount({
  amount,
  onAmountChange,
  onDone,
  onBack,
  onLogout,
}) {
  return (
    <>
      <header className="zelle-header">
        <button type="button" onClick={onBack} aria-label="Close">
          x
        </button>
        <h1>Amount</h1>
        <button type="button" onClick={onLogout} aria-label="Log out">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="zelle-summary-band">
        <p>Zelle</p>
        <h2>Send money quickly</h2>
        <span>Enter the amount you want to send.</span>
      </section>

      <main className="zelle-content">
        <label className="zelle-amount-field">
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={onAmountChange}
            onFocus={(event) => event.target.select()}
            aria-label="Zelle amount"
          />
          {amount && (
            <button type="button" onClick={() => onAmountChange({ target: { value: '' } })}>
              x
            </button>
          )}
        </label>

        <DisclaimerText />
      </main>

      <footer className="zelle-actions">
        <button type="button" className="secondary-button" onClick={onBack}>
          Cancel
        </button>
        <button type="button" onClick={onDone}>
          Done
        </button>
      </footer>

      <NumberPad onNumber={(number) => onAmountChange({ target: { value: `${amount}${number}` } })} />
    </>
  )
}

function ZelleReview({
  amount,
  fromAccount,
  toAccount,
  onEdit,
  onBack,
  onLogout,
}) {
  return (
    <>
      <header className="zelle-header">
        <button type="button" onClick={onBack} aria-label="Close">
          x
        </button>
        <h1>Review Your Transfer</h1>
        <button type="button" onClick={onLogout} aria-label="Log out">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="zelle-summary-band">
        <p>Review</p>
        <h2>Confirm your transfer</h2>
        <span>Check the details before sending.</span>
      </section>

      <main className="zelle-content">
        <div className="review-list">
          <ReviewRow
            label="From"
            title={fromAccount.name}
            detail={`Available balance ${formatMoney(fromAccount.amount)}`}
          />
          <ReviewRow
            label="To"
            title={toAccount.name}
            detail={`Available balance ${formatMoney(toAccount.amount)}`}
          />
          <ReviewRow label="Amount" title={amount} />
          <ReviewRow label="Date" title="Aug 26" />
        </div>

        <button type="button" className="edit-button" onClick={onEdit}>
          Edit
        </button>

        <DisclaimerText />
      </main>

      <footer className="zelle-actions">
        <button type="button" className="secondary-button" onClick={onBack}>
          Cancel
        </button>
        <button type="button">Transfer</button>
      </footer>
    </>
  )
}

function ReviewRow({ label, title, detail }) {
  return (
    <div className="review-row">
      <strong>{label}</strong>
      <span>
        <b>{title}</b>
        {detail && <small>{detail}</small>}
      </span>
    </div>
  )
}

function DisclaimerText() {
  return (
    <div className="zelle-disclaimer">
      <p>
        Investing involves risk. There is always the potential of losing money
        when you invest in securities. Asset allocation, diversification, and
        rebalancing do not ensure a profit or protect against loss in declining
        markets.
      </p>
      <p>
        Bank of America, Merrill, their affiliates and advisors do not provide
        legal, tax, or accounting advice. Clients should consult their legal
        and/or tax advisors before making any financial decisions.
      </p>
      <p>
        Merrill offers a broad range of brokerage, investment advisory and other
        services. Additional information is available in our Client Relationship
        Summary.
      </p>
    </div>
  )
}

function NumberPad({ onNumber }) {
  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '<']

  return (
    <div className="number-pad">
      {numbers.map((number, index) => (
        <button
          key={`${number}-${index}`}
          type="button"
          disabled={!number || number === '<'}
          onClick={() => onNumber(number)}
        >
          {number}
        </button>
      ))}
    </div>
  )
}

export default ZellePage
