import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-main)]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_15%,var(--aura)_0%,transparent_45%),radial-gradient(circle_at_80%_0%,var(--aura-2)_0%,transparent_35%)]" />
      <div className="relative">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
