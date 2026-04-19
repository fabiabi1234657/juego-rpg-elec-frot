import { Navigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'

export function ProtectedRoute({ children }) {
  const playerName = useGameStore((state) => state.playerName)

  if (!playerName.trim()) {
    return <Navigate to="/" replace />
  }

  return children
}
