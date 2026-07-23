import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import LoadingSpinner from '../common/LoadingSpinner'

export default function ProtectedRoute({ children }) {
  const { user, authLoading } = useAuth()

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream dark:bg-oven">
        <LoadingSpinner size="lg" label="Checking credentials…" />
      </div>
    )
  }

  if (!user) return <Navigate to="/admin/login" replace />

  return children
}
