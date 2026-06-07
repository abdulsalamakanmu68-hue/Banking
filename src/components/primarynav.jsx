const navItems = [
  { label: 'Accounts', page: 'accounts' },
  {
    label: 'Pay & Transfer',
    page: 'transfer',
    featured: true,
    activePages: ['transfer', 'transfer-form', 'zelle', 'wire', 'pay-bills'],
  },
  { label: 'Deposit Checks', page: 'deposit-checks' },
  { label: 'Research', page: 'research' },
  { label: 'Trade', page: 'trade' },
]

function BottomItem({ label, active = false, featured = false, onClick }) {
  return (
    <button
      className={`bottom-item ${active ? 'active' : ''} ${
        featured ? 'featured' : ''
      }`}
      type="button"
      onClick={onClick}
    >
      <span className="nav-icon"></span>
      <small>{label}</small>
    </button>
  )
}

function PrimaryNav({ className, currentPage, onNavigate }) {
  return (
    <nav className={className} aria-label="Primary actions">
      {navItems.map(({ label, page, featured, activePages }) => (
        <BottomItem
          key={page}
          label={label}
          active={(activePages || [page]).includes(currentPage)}
          featured={featured}
          onClick={() => onNavigate(page)}
        />
      ))}
    </nav>
  )
}

export default PrimaryNav
