import { useState } from 'react'
import './App.css'
import AccountsPage from './components/heropage'
import LoginPage from './components/loginpage'
import PayBillsPage from './components/paybills'
import TransferMenu from './components/transfer'
import TransferPage from './components/transferpage'
import WirePage from './components/wire'
import ZellePage from './components/zelle'
import DepositChecksPage from './components/depositchecks'
import ResearchPage from './components/research'
import TradePage from './components/trade'
import PrimaryNav from './components/primarynav'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('accounts')
  const [accounts] = useState([
    { id: 'checking', name: 'My Checking', amount: 550.4 },
    { id: 'saving', name: 'My Saving', amount: 999450.6 },
  ])

  const handleLogin = () => {
    setIsLoggedIn(true)
    setCurrentPage('accounts')
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage('accounts')
  }

  const payTransferNavigation = {
    onTransfer: () => setCurrentPage('transfer-form'),
    onZelle: () => setCurrentPage('zelle'),
    onWire: () => setCurrentPage('wire'),
    onPayBills: () => setCurrentPage('pay-bills'),
  }

  return (
    <main className="app">
      {!isLoggedIn ? (
        <LoginPage onLogin={handleLogin} />
      ) : currentPage === 'transfer' ? (
        <TransferMenu
          onBack={() => setCurrentPage('accounts')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
          {...payTransferNavigation}
        />
      ) : currentPage === 'transfer-form' ? (
        <TransferPage
          accounts={accounts}
          onBack={() => setCurrentPage('transfer')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
          {...payTransferNavigation}
        />
      ) : currentPage === 'zelle' ? (
        <ZellePage
          accounts={accounts}
          onBack={() => setCurrentPage('transfer')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
          {...payTransferNavigation}
        />
      ) : currentPage === 'wire' ? (
        <WirePage
          onBack={() => setCurrentPage('transfer')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
          {...payTransferNavigation}
        />
      ) : currentPage === 'pay-bills' ? (
        <PayBillsPage
          onBack={() => setCurrentPage('transfer')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
          {...payTransferNavigation}
        />
      ) : currentPage === 'deposit-checks' ? (
        <DepositChecksPage
          onBack={() => setCurrentPage('accounts')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
        />
      ) : currentPage === 'research' ? (
        <ResearchPage
          onBack={() => setCurrentPage('accounts')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
        />
      ) : currentPage === 'trade' ? (
        <TradePage
          onBack={() => setCurrentPage('accounts')}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
        />
      ) : (
        <AccountsPage
          accounts={accounts}
          onLogout={handleLogout}
          onNavigate={setCurrentPage}
          currentPage={currentPage}
        />
      )}
      {isLoggedIn && (
        <PrimaryNav
          className="bottom-nav"
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />
      )}
    </main>
  )
}

export default App
