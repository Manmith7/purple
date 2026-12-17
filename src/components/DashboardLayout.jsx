import Sidebar from './Sidebar.jsx'
import CallNotification from './CallNotification.jsx'
import './DashboardLayout.css'

/*
  Page frame for everything after login: sidebar on the left, page content on the right.
  `onNavigate(to)` lets a page stop navigation (e.g. when there are unsaved changes).
*/
export default function DashboardLayout({ children, onNavigate }) {
  return (
    <div className="dash">
      <Sidebar onNavigate={onNavigate} />
      <main className="dash__main">{children}</main>
      <CallNotification />
    </div>
  )
}
