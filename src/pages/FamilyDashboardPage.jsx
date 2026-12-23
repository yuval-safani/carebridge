import Button from '../components/Button/Button.jsx'
import DayCard from '../components/DayCard/DayCard.jsx'
import Footer from '../components/Footer/Footer.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import ParentCard from '../components/ParentCard/ParentCard.jsx'
import TodayReportCard from '../components/TodayReportCard/TodayReportCard.jsx'
import { familyDashboard } from '../data/familyDashboard.js'
import styles from './FamilyDashboardPage.module.css'

function FamilyDashboardPage() {
  const { user, today, parent, todayReport, previousDays } = familyDashboard

  return (
    <div className={styles.page} lang="he" dir="rtl">
      <Navbar title={user.greeting} subtitle={today} avatar={user.avatar} />

      <main className={styles.main}>
        <ParentCard {...parent} />
        <TodayReportCard {...todayReport} />

        <section className={styles.previousDays} aria-labelledby="previous-days-title">
          <h2 id="previous-days-title" className={styles.sectionTitle}>
            ימים קודמים
          </h2>
          <ul className={styles.dayList}>
            {previousDays.map((day) => (
              <li key={day.date}>
                <DayCard {...day} />
              </li>
            ))}
          </ul>
        </section>

        {/* Demo only: a quick way to see the caregiver's side. */}
        <Button variant="secondary" icon="swap_horiz" to="/caregiver">
          מעבר למסך המטפלת
        </Button>
      </main>

      <Footer activeItem="home" hasUnreadMessages />
    </div>
  )
}

export default FamilyDashboardPage
