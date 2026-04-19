import { useEffect } from 'react'
import { mapById } from '../data/worldMap'
import { useGameStore } from '../store/gameStore'

const directionLabels = {
  norte: 'Norte',
  sur: 'Sur',
  este: 'Este',
  oeste: 'Oeste',
}

const directionStyles = {
  norte: 'sm:col-span-2',
  sur: 'sm:col-span-2',
  este: '',
  oeste: '',
}

const initialRoomId = 'entrada'

export function GamePage() {
  const playerName = useGameStore((state) => state.playerName)
  const currentLocationId = useGameStore((state) => state.currentLocationId)
  const move = useGameStore((state) => state.move)

  const currentRoom = mapById[currentLocationId] ?? mapById[initialRoomId]

  useEffect(() => {
    if (!mapById[currentLocationId]) {
      useGameStore.setState({ currentLocationId: initialRoomId })
    }
  }, [currentLocationId])

  return (
    <section className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
      <article className="rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-6 shadow-[0_20px_60px_-30px_var(--shadow-color)] md:p-8">
        <p className="text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Explorando como {playerName}
        </p>
        <h2 className="mt-3 font-title text-3xl text-[var(--text-strong)]">{currentRoom.nombre}</h2>
        <p className="mt-4 text-lg text-[var(--text-main)]">{currentRoom.descripcion}</p>
      </article>

      <aside className="rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-6 md:p-8">
        <h3 className="font-title text-2xl text-[var(--text-strong)]">Movimientos</h3>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Solo puedes avanzar por rutas disponibles.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {Object.keys(directionLabels).map((direction) => {
            const destination = currentRoom.direcciones[direction]

            return (
              <button
                key={direction}
                type="button"
                onClick={() => move(direction)}
                disabled={!destination}
                className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${directionStyles[direction]} ${
                  destination
                    ? 'border-[var(--surface-border)] bg-[var(--chip-bg)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--text-strong)]'
                    : 'cursor-not-allowed border-[var(--surface-border)]/60 bg-transparent text-[var(--text-muted)] opacity-60'
                }`}
              >
                {directionLabels[direction]}
              </button>
            )
          })}
        </div>
      </aside>
    </section>
  )
}
