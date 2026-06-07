import { useState } from 'react'

const depositAccounts = [
  { id: 'checking', label: 'My Checking' },
  { id: 'savings', label: 'My Savings' },
]

export default function DepositChecks({ onBack, onLogout, onNavigate }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [amount, setAmount] = useState('')
  const [accountId, setAccountId] = useState('checking')
  const [confirmation, setConfirmation] = useState(null)

  function handleFile(e) {
    const checkFile = e.target.files && e.target.files[0]
    if (!checkFile) return
    setFile(checkFile)
    setPreview(URL.createObjectURL(checkFile))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!file || !amount) return

    const depositAmount = parseFloat(amount).toFixed(2)
    const postedDate = new Date()
    postedDate.setDate(postedDate.getDate() + 1)
    const mm = String(postedDate.getMonth() + 1).padStart(2, '0')
    const dd = String(postedDate.getDate()).padStart(2, '0')
    const yyyy = postedDate.getFullYear()

    setConfirmation({
      depositTo: depositAccounts.find((item) => item.id === accountId)?.label || 'My Checking',
      totalDeposit: `$${depositAmount}`,
      creditPending: `${mm}/${dd}/${yyyy}`,
      availableNow: '$0.00',
      confirmationNumber: Math.floor(100000000 + Math.random() * 900000000),
      image: preview,
    })
  }

  function resetDeposit() {
    setFile(null)
    setPreview(null)
    setAmount('')
    setConfirmation(null)
  }

  return (
    <div className="deposit-page">
      <header className="transfer-header">
        <button type="button" onClick={onBack}>
          Accounts
        </button>
        <h1>Deposit Checks</h1>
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
        <button type="button" className="active">
          Deposit Checks
        </button>
        <button type="button" onClick={() => onNavigate('research')}>
          Research
        </button>
        <button type="button" onClick={() => onNavigate('trade')}>
          Trade
        </button>
      </nav>

      <main className="deposit-shell">
        {confirmation ? (
          <section className="deposit-confirmation-card">
            <div className="confirmation-banner">
              <span className="alert-icon">✓</span>
              <div>
                <strong>Your deposit is processing.</strong>
                <p>
                  Funds deposited before 9 p.m. ET are generally available for
                  withdrawal by the next business day. Please write “Deposited” on
                  your check and keep it for one week.
                </p>
              </div>
            </div>

            <div className="confirmation-images">
              <div className="image-frame">
                {confirmation.image ? (
                  <img src={confirmation.image} alt="Check front" />
                ) : (
                  <div className="image-placeholder">Check image</div>
                )}
              </div>
              <div className="image-frame small">
                <span>ORIGINAL DOCUMENT</span>
              </div>
            </div>

            <div className="confirmation-details-card">
              <div>
                <span>Deposit to</span>
                <strong>{confirmation.depositTo}</strong>
              </div>
              <div>
                <span>Total deposit</span>
                <strong>{confirmation.totalDeposit}</strong>
              </div>
              <div>
                <span>Credit pending, posts on</span>
                <strong>{confirmation.creditPending}</strong>
              </div>
              <div>
                <span>Available now</span>
                <strong>{confirmation.availableNow}</strong>
              </div>
              <div>
                <span>Confirmation #</span>
                <strong>{confirmation.confirmationNumber}</strong>
              </div>
            </div>

            <button type="button" className="secondary-button" onClick={resetDeposit}>
              MAKE ANOTHER DEPOSIT
            </button>
            <button type="button" className="primary-button" onClick={onBack}>
              DONE
            </button>
          </section>
        ) : (
          <section className="deposit-card">
            <header className="deposit-card-header">
              <div>
                <p className="eyebrow">Mobile deposit</p>
                <h2>Deposit checks quickly and securely</h2>
              </div>
              <span className="limit-pill">Limit $5,000 / day</span>
            </header>

            <form className="deposit-form" onSubmit={handleSubmit}>
              <label>
                Deposit to
                <select value={accountId} onChange={(e) => setAccountId(e.target.value)}>
                  {depositAccounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Amount
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                />
              </label>

              <label className="file-upload-label">
                Front of check
                <input type="file" accept="image/*" onChange={handleFile} />
              </label>

              {preview && (
                <div className="preview-card">
                  <img src={preview} alt="Check preview" />
                </div>
              )}

              <div className="deposit-help-card">
                <p>
                  Endorse the back of your check with your signature and “For Mobile Deposit Only.”
                </p>
                <p>
                  Deposit windows are generally before 9 p.m. ET for next-business-day posting.
                </p>
              </div>

              <div className="deposit-actions">
                <button type="button" className="secondary-button" onClick={resetDeposit}>
                  Clear
                </button>
                <button type="submit" className="primary-button">
                  Continue
                </button>
              </div>
            </form>

            <section className="recent-deposits-card">
              <h3>Recent deposits</h3>
              <div className="deposit-row">
                <span>07/31</span>
                <span>My Checking</span>
                <strong>$120.00</strong>
              </div>
              <div className="deposit-row">
                <span>07/24</span>
                <span>My Savings</span>
                <strong>$280.50</strong>
              </div>
            </section>
          </section>
        )}
      </main>

    </div>
  )
}
