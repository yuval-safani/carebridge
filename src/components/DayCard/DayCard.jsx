import Icon from '../Icon/Icon.jsx'
import styles from './DayCard.module.css'

function DayCard({ day, date, summary, href }) {
  return (
    <a className={styles.card} href={href}>
      <div className={styles.text}>
        <div className={styles.heading}>
          <h3 className={styles.day}>{day}</h3>
          <span className={styles.date}>{date}</span>
        </div>
        <p className={styles.summary}>{summary}</p>
      </div>
      <Icon name="chevron_left" size="md" className={styles.chevron} />
    </a>
  )
}

export default DayCard
