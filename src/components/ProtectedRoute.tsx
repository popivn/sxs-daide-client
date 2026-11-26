import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoute() {
  const authData = localStorage.getItem('bo_auth')
  let isAuthenticated = false

  if (authData) {
    try {
      const parsed = JSON.parse(authData)
      if (parsed && (parsed.accessToken || parsed.loggedIn)) {
        isAuthenticated = true
      }
    } catch {
      isAuthenticated = false
    }
  }

  if (!isAuthenticated) {
    return <Navigate to="/bo/login" replace />
  }

  return <Outlet />
}
