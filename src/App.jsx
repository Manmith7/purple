import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing/Landing.jsx'
import Login from './pages/Login/Login.jsx'
import Bookings from './pages/Bookings/Bookings.jsx'
import Availability from './pages/Availability/Availability.jsx'
import Website from './pages/Website/Website.jsx'

// One route per page. Login also contains the profile-completion step.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/website" element={<Website />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/bookings/availability" element={<Availability />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
