import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login/Login.jsx'
import Booking from './pages/Booking/Booking.jsx'

// All screens live here. Add a new <Route> for each screen from the design.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
