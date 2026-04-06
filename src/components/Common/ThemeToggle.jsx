import { useApp } from '../../hooks/useApp'
import './ThemeToggle.css'

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp()

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '⏾' : '☀︎'}
    </button>
  )
}
