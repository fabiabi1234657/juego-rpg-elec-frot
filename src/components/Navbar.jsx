import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../context/useTheme'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/game', label: 'Explorar' },
  { to: '/map', label: 'Mapa' },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--surface-border)] bg-[var(--surface-bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="font-title text-lg tracking-wide text-[var(--text-strong)]">
          Cronicas de la Cueva
        </Link>

        <nav className="flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--chip-bg)] p-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm transition md:px-4 ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border border-[var(--surface-border)] bg-[var(--chip-bg)] px-3 py-2 text-sm text-[var(--text-strong)] transition hover:scale-[1.02]"
          aria-label="Cambiar tema"
        >
          {theme === 'light' ? '🌙 Calabozo' : '☀ Pergamino'}
        </button>
      </div>
    </header>
  )
}
