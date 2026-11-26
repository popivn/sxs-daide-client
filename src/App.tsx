import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import BoLayout from './pages/bo/BoLayout'
import BoDashboard from './pages/bo/BoDashboard'
import BoMembers from './pages/bo/BoMembers'
import BoLogin from './pages/bo/BoLogin'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Website Route */}
        <Route path="/" element={<Home />} />

        {/* Back Office (BO) Protected Route Group */}
        <Route element={<ProtectedRoute />}>
          <Route path="/bo" element={<BoLayout />}>
            <Route index element={<BoDashboard />} />
            <Route path="members" element={<BoMembers />} />
            <Route path="dashboard" element={<Navigate to="/bo" replace />} />
          </Route>
        </Route>

        {/* Back Office Login Route */}
        <Route path="/bo/login" element={<BoLogin />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
