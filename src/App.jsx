import { useState } from 'react'
import Footer from './components/Footer/Footer.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import maria from './assets/maria.jpg'
import michal from './assets/michal.jpg'

const screenStyle = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '50dvh',
  maxWidth: 'var(--size-app-max-width)',
  marginInline: 'auto',
  marginBlockEnd: 'var(--space-lg)',
}

// Temporary preview of the shared components. Replace it when the first page is built.
function App() {
  const [familyTab, setFamilyTab] = useState('home')
  const [caregiverTab, setCaregiverTab] = useState('report')
  const noop = () => {}

  return (
    <>
      <div lang="he" dir="rtl" style={screenStyle}>
        <Navbar
          title="שלום, מיכל"
          subtitle="יום רביעי, 16 בדצמבר"
          avatar={{ src: michal, alt: 'תמונת הפרופיל של מיכל' }}
        />
        <Footer activeItem={familyTab} hasUnreadMessages onNavigate={setFamilyTab} />
      </div>

      <div lang="en" dir="ltr" style={screenStyle}>
        <Navbar
          audience="caregiver"
          title="Hello, Maria"
          subtitle="Report for Moshe · Wed, Dec 16"
          language="English"
        />
        <Footer
          audience="caregiver"
          activeItem={caregiverTab}
          hasUnreadMessages
          onNavigate={setCaregiverTab}
        />
      </div>

      <div lang="he" dir="rtl" style={screenStyle}>
        <Navbar
          variant="bar"
          title="מריה (המטפלת)"
          subtitle="ההודעות שלך יתורגמו לאנגלית"
          subtitleIcon="translate"
          avatar={{ src: maria, alt: 'תמונת הפרופיל של מריה' }}
          onBack={noop}
          backLabel="חזרה ללוח הבקרה"
        />
      </div>

      <div lang="he" dir="rtl" style={screenStyle}>
        <Navbar
          title="יום רביעי, 16.12"
          subtitle="דיווח של מריה, התקבל ב-19:40"
          onBack={noop}
          backLabel="חזרה ללוח הבקרה"
        />
      </div>
    </>
  )
}

export default App
