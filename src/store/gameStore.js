import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mapById } from '../data/worldMap'

export const useGameStore = create(
  persist(
    (set, get) => ({
      playerName: '',
      currentLocationId: 'entrada',
      move: (direction) => {
        const { currentLocationId } = get()
        const currentRoom = mapById[currentLocationId]
        const destinationId = currentRoom?.direcciones?.[direction] ?? null

        if (destinationId) {
          set({ currentLocationId: destinationId })
        }
      },
    }),
    {
      name: 'rpg-save-data',
      partialize: (state) => ({
        playerName: state.playerName,
        currentLocationId: state.currentLocationId,
      }),
    },
  ),
)
