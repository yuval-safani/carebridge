import { Link } from 'react-router'
import Icon from '../Icon/Icon.jsx'
import Tag from '../Tag/Tag.jsx'
import styles from './TodayReportCard.module.css'

function TodayReportCard({ time, summary, tags, to }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <span className={styles.dot} aria-hidden="true" />
        <h2 className={styles.title}>הדיווח של היום</h2>
        <time className={styles.time}>{time}</time>
      </header>

      <p className={styles.summary}>{summary}</p>

      <ul className={styles.tags} aria-label="תגיות מצב יומי">
        {tags.map((tag) => (
          <li key={tag.label}>
            <Tag {...tag} />
          </li>
        ))}
      </ul>

      <Link className={styles.link} to={to}>
        <span>לסיכום המלא</span>
        <Icon name="chevron_left" size="md" />
      </Link>
    </article>
  )
}

export default TodayReportCard
