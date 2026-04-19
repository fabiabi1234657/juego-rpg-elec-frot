import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'

export function HomePage() {
  const [name, setName] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedName = name.trim()
    if (!trimmedName) return

    useGameStore.setState({
      playerName: trimmedName,
      currentLocationId: 'entrada',
    })

    navigate('/game')
  }

  return (
    <section className="reveal mx-auto w-full max-w-2xl">
      <div className="rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-6 shadow-[0_20px_60px_-30px_var(--shadow-color)] md:p-10">
        <p className="font-title text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Prologo
        </p>
        <h1 className="mt-3 font-title text-4xl leading-tight text-[var(--text-strong)] md:text-5xl">
          Elige tu nombre, aventurero
        </h1>
        <p className="mt-4 text-[var(--text-main)]">
          Cruza la cueva ancestral y explora sus salas. Tu posicion se guarda en el estado global y se refleja al instante en todo el juego.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ej: Lys, Kael, Nira..."
            className="w-full rounded-2xl border border-[var(--surface-border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text-strong)] outline-none ring-[var(--accent)] transition placeholder:text-[var(--text-muted)] focus:ring-2"
          />
          <button
            type="submit"
            className="rounded-2xl bg-[var(--accent)] px-5 py-3 font-semibold text-[var(--accent-ink)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Comenzar Aventura
          </button>
        </form>
      </div>
    </section>
  )
}
