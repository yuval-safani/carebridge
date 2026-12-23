import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router'
import DemoSwitch from './components/DemoSwitch/DemoSwitch.jsx'
import CaregiverPage from './pages/CaregiverPage.jsx'
import DaySummaryPage from './pages/DaySummaryPage.jsx'
import FamilyDashboardPage from './pages/FamilyDashboardPage.jsx'
import MessagesPage from './pages/MessagesPage.jsx'
import styles from './App.module.css'

// New pages open at the top. The browser's back button keeps its own scroll position.
function ScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return null
}

function App() {
  return (
    <div className={styles.app}>
      {/* Must come before Routes, so MessagesPage can then scroll to its newest message. */}
      <ScrollToTop />
      <DemoSwitch />
      <Routes>
        <Route path="/dashboard" element={<FamilyDashboardPage />} />
        <Route path="/day" element={<DaySummaryPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/caregiver" element={<CaregiverPage />} />
        {/* "/" and unknown addresses open the dashboard for now. */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  )
}

export default App
