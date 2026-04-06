import { useEffect, useState } from 'react'
import './App.css'
import { AuthProvider } from './context/AuthContext'
import { StoriesProvider } from './context/StoriesContext'
import { AppProvider } from './context/AppContext'
import { useAuth } from './hooks/useAuth'
import { useApp } from './hooks/useApp'
import { AuthModal } from './components/Auth/AuthModal'
import { ThemeToggle } from './components/Common/ThemeToggle'
import { LocalModeDashboard } from './components/LocalMode/LocalModeDashboard'
import { TouristModeDashboard } from './components/LocalMode/TouristModeDashboard'
import { StoreDashboard } from './components/LocalMode/StoreDashboard'
import HeatMapView from './components/HeatMap/HeatMapView'
import { initializeMockData } from './utils/mockData'
import toast, { Toaster } from 'react-hot-toast'
import './AppContainer.css'

function AppContent() {
  const { user, checkAuth, logout } = useAuth()
  const { currentMode, switchMode } = useApp()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showHeatMap, setShowHeatMap] = useState(false)

  useEffect(() => {
    // Initialize mock data on app load
    initializeMockData()

    // Check if user is already logged in
    const isLoggedIn = checkAuth()
    if (!isLoggedIn) {
      setShowAuthModal(true)
    }
  }, [checkAuth])

  const handleLogout = () => {
    logout()
    setShowAuthModal(true)
    toast.success('Logged out successfully')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">STOURNEY</h1>
          <p className="app-subtitle">Share and discover hidden gems</p>
        </div>

        <div className="header-right">
          <ThemeToggle />

          <div className="mode-toggle">
            <button
              className={`mode-btn ${currentMode === 'local' ? 'active' : ''}`}
              onClick={() => { switchMode('local'); setShowHeatMap(false) }}
            >
              Local Mode
            </button>
            <button
              className={`mode-btn ${currentMode === 'tourist' ? 'active' : ''}`}
              onClick={() => { switchMode('tourist'); setShowHeatMap(false) }}
              title="Explore local stories as a tourist"
            >
              Tourist Mode (Beta)
            </button>
            <button
              className={`mode-btn ${currentMode === 'store' ? 'active' : ''}`}
              onClick={() => { switchMode('store'); setShowHeatMap(false) }}
              title="Browse and buy travel souvenirs"
            >
              Store
            </button>
            <button
              id="btn-heatmap-mode"
              className={`mode-btn heatmap-mode-btn ${showHeatMap ? 'active' : ''}`}
              onClick={() => setShowHeatMap(v => !v)}
              title="View population density heat map"
            >
              Heat Map
            </button>
          </div>

          <div className="user-menu">
            {user && (
              <div className="user-info">
                <img src={user.avatar} alt={user.name} className="user-avatar" />
                <div className="user-details">
                  <p className="user-name">{user.name}</p>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>
            )}
            {user && (
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>
        </div>
      </header>

      <main className={`app-main${showHeatMap ? ' heatmap-fullscreen' : ''}`}>
        {showHeatMap ? (
          <HeatMapView onClose={() => setShowHeatMap(false)} />
        ) : !user ? (
          <div className="auth-required">
            <div className="auth-message">
              <h2>Sign in to get started</h2>
              <p>Join our community of travelers and local storytellers</p>
              <button
                className="btn-primary-large"
                onClick={() => setShowAuthModal(true)}
              >
                Sign In Now
              </button>
            </div>
          </div>
        ) : currentMode === 'local' ? (
          <LocalModeDashboard />
        ) : currentMode === 'tourist' ? (
          <TouristModeDashboard />
        ) : (
          <StoreDashboard />
        )}
      </main>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <Toaster position="bottom-right" />
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <StoriesProvider>
          <AppContent />
        </StoriesProvider>
      </AuthProvider>
    </AppProvider>
  )
}

export default App
