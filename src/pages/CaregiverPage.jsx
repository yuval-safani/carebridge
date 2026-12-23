import { useState } from 'react'
import AudioPlayer from '../components/AudioPlayer/AudioPlayer.jsx'
import Button from '../components/Button/Button.jsx'
import FamilyMessageCard from '../components/FamilyMessageCard/FamilyMessageCard.jsx'
import Footer from '../components/Footer/Footer.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import RecordButton from '../components/RecordButton/RecordButton.jsx'
import { caregiver } from '../data/caregiver.js'
import styles from './CaregiverPage.module.css'

function CaregiverPage() {
  // Visual state only: nothing is actually recorded.
  const [isRecording, setIsRecording] = useState(false)
  const { greeting, subtitle, language, recording, familyMessage } = caregiver

  return (
    <div className={styles.page} lang="en" dir="ltr">
      <Navbar audience="caregiver" title={greeting} subtitle={subtitle} language={language} />

      <main className={styles.main}>
        <RecordButton isRecording={isRecording} onClick={() => setIsRecording(!isRecording)} />
        <AudioPlayer {...recording}>
          <Button variant="secondary" icon="refresh">
            Record again
          </Button>
          <Button icon="send">Send</Button>
        </AudioPlayer>
        <FamilyMessageCard {...familyMessage} />
      </main>

      <Footer audience="caregiver" activeItem="report" hasUnreadMessages />
    </div>
  )
}

export default CaregiverPage
