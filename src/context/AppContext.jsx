import { createContext, useState, useCallback, useEffect } from 'react'

export const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentMode, setCurrentMode] = useState('local') // 'local', 'tourist', or 'store'
  const [isMapOpen, setIsMapOpen] = useState(true)
  const [selectedStoryId, setSelectedStoryId] = useState(null)
  const [theme, setThemeState] = useState(() => {
    // Initialize theme from localStorage or system preference
    const saved = localStorage.getItem('travel_theme')
    if (saved) return saved
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  })

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement
    document.body.className = `${theme}-theme`
    localStorage.setItem('travel_theme', theme)
  }, [theme])

  const switchMode = useCallback((mode) => {
    if (['local', 'tourist', 'store'].includes(mode)) {
      setCurrentMode(mode)
    }
  }, [])

  const setTheme = useCallback((newTheme) => {
    if (['light', 'dark'].includes(newTheme)) {
      setThemeState(newTheme)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  const value = {
    currentMode,
    switchMode,
    isMapOpen,
    setMapOpen: setIsMapOpen,
    selectedStoryId,
    setSelectedStoryId,
    theme,
    setTheme,
    toggleTheme,
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
