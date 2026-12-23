import { Link } from 'react-router'
import Icon from '../Icon/Icon.jsx'
import styles from './DayCard.module.css'

function DayCard({ day, date, summary, to }) {
  return (
    <Link className={styles.card} to={to}>
      <div className={styles.text}>
        <div className={styles.heading}>
          <h3 className={styles.day}>{day}</h3>
          <span className={styles.date}>{date}</span>
        </div>
        <p className={styles.summary}>{summary}</p>
      </div>
      <Icon name="chevron_left" size="md" className={styles.chevron} />
    </Link>
  )
}

export default DayCard
