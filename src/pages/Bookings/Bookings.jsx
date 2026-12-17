import DashboardLayout from '../../components/DashboardLayout.jsx'
import Intro from './Intro.jsx'
import Calls from './Calls/Calls.jsx'
import { isBookingsSetUp } from './setup.js'

// /bookings — first-time creators see the intro; after saving their hours they see their calls.
export default function Bookings() {
  return <DashboardLayout>{isBookingsSetUp() ? <Calls /> : <Intro />}</DashboardLayout>
}
