import { useTheme } from '../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">{theme === 'dark' ? '◐' : '◑'}</span>
      </span>
      <span className="theme-toggle__label">{theme === 'dark' ? 'ESCURO' : 'CLARO'}</span>
    </button>
  )
}
