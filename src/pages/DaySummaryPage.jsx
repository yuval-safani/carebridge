import { useNavigate } from 'react-router'
import AudioPlayer from '../components/AudioPlayer/AudioPlayer.jsx'
import Button from '../components/Button/Button.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import PhotoGallery from '../components/PhotoGallery/PhotoGallery.jsx'
import SummaryCard from '../components/SummaryCard/SummaryCard.jsx'
import Tag from '../components/Tag/Tag.jsx'
import { daySummary } from '../data/daySummary.js'
import styles from './DaySummaryPage.module.css'

function DaySummaryPage() {
  const navigate = useNavigate()
  const { date, received, tags, summary, photos, recording } = daySummary

  return (
    <div className={styles.page} lang="he" dir="rtl">
      <Navbar
        title={date}
        subtitle={received}
        onBack={() => navigate('/dashboard')}
        backLabel="חזרה ללוח הבקרה"
      />

      <main className={styles.main}>
        <ul className={styles.tags} aria-label="תגיות מצב יומי">
          {tags.map((tag) => (
            <li key={tag.label}>
              <Tag {...tag} />
            </li>
          ))}
        </ul>
        <SummaryCard title="סיכום היום" text={summary} />
        <PhotoGallery label="תמונות מהיום" photos={photos} />
        <AudioPlayer
          {...recording}
          title="ההקלטה המקורית"
          playLabel="השמעת ההקלטה המקורית"
          progressLabel="התקדמות השמעה"
          transcriptLabel="הצג תמלול"
        />
        <Button variant="secondary" icon="chat_bubble" to="/messages">
          שליחת הודעה למריה על היום הזה
        </Button>
      </main>
    </div>
  )
}

export default DaySummaryPage
