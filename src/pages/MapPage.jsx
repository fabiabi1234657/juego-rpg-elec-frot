import { worldMap } from '../data/worldMap'
import { useGameStore } from '../store/gameStore'

export function MapPage() {
  const currentLocationId = useGameStore((state) => state.currentLocationId)

  return (
    <section className="rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-6 shadow-[0_20px_60px_-30px_var(--shadow-color)] md:p-8">
      <h2 className="font-title text-3xl text-[var(--text-strong)]">Mapa del Reino Subterraneo</h2>
      <p className="mt-2 text-[var(--text-main)]">
        Cada sala esta conectada por rutas. La posicion actual se marca en tiempo real.
      </p>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {worldMap.map((room) => {
          const isCurrent = room.id === currentLocationId

          return (
            <li
              key={room.id}
              className={`rounded-2xl border p-4 transition ${
                isCurrent
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--surface-border)] bg-[var(--chip-bg)]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-title text-xl text-[var(--text-strong)]">{room.nombre}</h3>
                {isCurrent ? (
                  <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-ink)]">
                    🚩 ESTAS AQUI
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-[var(--text-main)]">{room.descripcion}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
